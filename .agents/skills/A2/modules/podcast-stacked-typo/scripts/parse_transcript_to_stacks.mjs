#!/usr/bin/env node
/**
 * parse_transcript_to_stacks.mjs
 * Zero-dependency SRT-to-Stacked-Typography scaffolder and storyboard validator
 * for the `podcast-stacked-typo` Remotion skill.
 *
 * Usage:
 *   node parse_transcript_to_stacks.mjs --validate <storyboard.json>
 *   node parse_transcript_to_stacks.mjs --from-srt <subtitles.srt> --out <draft.json> [--title "..."]
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const FILLER_TOKENS = new Set([
  'thì',
  'là',
  'cái',
  'ấy',
  'ừm',
  'ờ',
  'nhưng mà',
  'tức là',
  'nó',
]);

function parseArgs(argv) {
  const args = {
    validate: '',
    fromSrt: '',
    out: '',
    title: 'Podcast Stacked Reflection',
  };
  for (let i = 2; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === '--validate' && argv[i + 1]) {
      args.validate = argv[++i];
    } else if (flag === '--from-srt' && argv[i + 1]) {
      args.fromSrt = argv[++i];
    } else if (flag === '--out' && argv[i + 1]) {
      args.out = argv[++i];
    } else if (flag === '--title' && argv[i + 1]) {
      args.title = argv[++i];
    } else if (flag === '--help' || flag === '-h') {
      console.log(
        'Usage:\n' +
          '  node parse_transcript_to_stacks.mjs --validate <storyboard.json>\n' +
          '  node parse_transcript_to_stacks.mjs --from-srt <file.srt> --out <draft.json> [--title "..."]',
      );
      process.exit(0);
    }
  }
  return args;
}

function srtTimestampToSec(ts) {
  const m = ts.trim().match(/^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})$/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
}

function parseSrt(raw) {
  const blocks = raw
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n{2,}/);
  const items = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const timeLineIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeLineIdx === -1) continue;
    const [startStr, endStr] = lines[timeLineIdx].split('-->').map((s) => s.trim());
    const startSec = Number(srtTimestampToSec(startStr).toFixed(2));
    const endSec = Number(srtTimestampToSec(endStr).toFixed(2));
    const rawText = lines
      .slice(timeLineIdx + 1)
      .join(' ')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (rawText && endSec > startSec) {
      items.push({ startSec, endSec, text: rawText });
    }
  }
  return items;
}

function distillWords(rawText) {
  const cleaned = rawText
    .toLowerCase()
    .replace(/[.,!?;:"“”()—–-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return [];
  const words = cleaned.split(' ').filter(Boolean);
  const trimmed = words.filter((w, idx) => !(idx < 2 && FILLER_TOKENS.has(w)));
  return (trimmed.length >= 2 ? trimmed : words).slice(0, 7);
}

function buildRowsFromWords(words, startSec, endSec) {
  const span = Math.max(0.6, endSec - startSec);
  const t = (frac) => Number((startSec + span * Math.min(0.85, frac)).toFixed(2));

  if (words.length <= 2) {
    return [
      {
        segments: [{ text: words.join(' '), tier: 'hero', appearSec: t(0.05) }],
      },
    ];
  }

  if (words.length <= 5) {
    const splitAt = Math.max(1, words.length - 2);
    const microWords = words.slice(0, splitAt).join(' ');
    const heroWords = words.slice(splitAt).join(' ');
    return [
      {
        segments: [{ text: microWords, tier: 'micro', appearSec: t(0.05) }],
      },
      {
        marginTopPx: -6,
        segments: [{ text: heroWords, tier: 'hero', appearSec: t(0.32) }],
      },
    ];
  }

  // Sandwich 3-tier for 6-7 distilled words
  const topHero = words.slice(0, 2).join(' ');
  const midMicroLeft = words.slice(2, 3).join(' ');
  const midMicroRight = words.slice(3, 5).join(' ');
  const botHero = words.slice(5).join(' ');
  return [
    {
      segments: [{ text: topHero, tier: 'hero', appearSec: t(0.04) }],
    },
    {
      marginTopPx: -6,
      segments: [
        { text: midMicroLeft, tier: 'micro', appearSec: t(0.24) },
        { text: midMicroRight, tier: 'micro', appearSec: t(0.42), gapLeftPx: 10 },
      ],
    },
    {
      marginTopPx: -8,
      segments: [{ text: botHero, tier: 'hero', appearSec: t(0.60) }],
    },
  ];
}

function scaffoldStoryboardFromSrt(srtItems, title) {
  const durationSec =
    srtItems.length > 0
      ? Number((srtItems[srtItems.length - 1].endSec + 1.0).toFixed(2))
      : 30;

  // Group into alternating visual shots (~5-8s each) using solid fallbacks until footage is wired
  const shots = [];
  const roles = ['cam_a', 'cam_b', 'broll'];
  let shotStart = 0;
  let shotIdx = 0;
  while (shotStart < durationSec - 0.5) {
    const role = roles[shotIdx % roles.length];
    const shotEnd = Number(Math.min(durationSec, shotStart + 6.5).toFixed(2));
    const isBroll = role === 'broll';
    shots.push({
      id: `shot-${shotIdx + 1}-${role}`,
      role,
      mediaType: 'solid',
      solidFallbackColor: isBroll ? '#25313D' : '#1E1B18',
      startSec: Number(shotStart.toFixed(2)),
      endSec: shotEnd,
      transitionIn: isBroll ? 'cross_dissolve' : 'hard_cut',
      transitionDurationSec: isBroll ? 1.0 : 0,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.03,
    });
    shotStart = shotEnd;
    shotIdx += 1;
  }

  const textStacks = [];
  let prevEnd = 0;
  for (let i = 0; i < srtItems.length; i += 1) {
    const item = srtItems[i];
    const startSec = Number(Math.max(prevEnd + 0.05, item.startSec).toFixed(2));
    const nextStart = i + 1 < srtItems.length ? srtItems[i + 1].startSec : durationSec;
    const rawEnd = Math.min(item.endSec, nextStart - 0.06);
    const endSec = Number(Math.max(startSec + 0.9, rawEnd).toFixed(2));
    if (endSec > durationSec) continue;

    const words = distillWords(item.text);
    if (words.length === 0) continue;

    // Pick zone aligned with matching shot
    const matchingShot = shots.find((s) => startSec >= s.startSec && startSec < s.endSec);
    const zone = matchingShot?.role === 'broll' ? 'upper_sky' : 'lower_chest';

    textStacks.push({
      id: `stack-${i + 1}`,
      startSec,
      endSec,
      zone,
      polarity: 'auto',
      align: 'center',
      fadeOutSec: 0.25,
      rows: buildRowsFromWords(words, startSec, endSec),
    });
    prevEnd = endSec;
  }

  const audioCues = shots
    .filter((s) => s.transitionIn === 'cross_dissolve')
    .map((s) => ({
      timeSec: s.startSec,
      sfxId: 'warm_swell',
      volumeDb: -19,
    }));

  return {
    meta: {
      title,
      width: 1080,
      height: 1920,
      fps: 30,
      durationSec,
      sfxBasePath: 'podcast-sfx',
      bgmPath: 'podcast-sfx/felt_piano_bed.wav',
      bgmVolumeDb: -20,
    },
    shots,
    textStacks,
    audioCues,
  };
}

function validateStoryboard(storyboard) {
  const errors = [];
  const warnings = [];

  const meta = storyboard.meta ?? {};
  const durationSec = Number(meta.durationSec ?? 0);
  if (!(durationSec > 0)) {
    errors.push('meta.durationSec must be > 0.');
  }

  const shots = [...(storyboard.shots ?? [])].sort((a, b) => a.startSec - b.startSec);
  if (shots.length === 0) {
    errors.push('shots array cannot be empty.');
  }

  for (let i = 0; i < shots.length; i += 1) {
    const s = shots[i];
    if (typeof s.startSec !== 'number' || typeof s.endSec !== 'number' || s.startSec >= s.endSec) {
      errors.push(`Shot "${s.id}" has invalid startSec/endSec (${s.startSec}..${s.endSec}).`);
    }
    if (s.bgLuminance !== 'dark' && s.bgLuminance !== 'light') {
      errors.push(`Shot "${s.id}" missing valid bgLuminance ("dark" | "light").`);
    }
    if (s.transitionIn === 'cross_dissolve' && !(s.transitionDurationSec > 0)) {
      warnings.push(`Shot "${s.id}" uses cross_dissolve without positive transitionDurationSec.`);
    }
  }

  const stacks = [...(storyboard.textStacks ?? [])].sort((a, b) => a.startSec - b.startSec);
  let totalWords = 0;

  for (let i = 0; i < stacks.length; i += 1) {
    const st = stacks[i];
    if (typeof st.startSec !== 'number' || typeof st.endSec !== 'number' || st.startSec >= st.endSec) {
      errors.push(`textStack "${st.id}" has invalid window (${st.startSec}..${st.endSec}).`);
    }
    if (st.endSec > durationSec + 0.05) {
      errors.push(`textStack "${st.id}" ends (${st.endSec}s) after meta.durationSec (${durationSec}s).`);
    }
    if (i > 0 && st.startSec < stacks[i - 1].endSec - 0.001) {
      errors.push(
        `textStack "${st.id}" (${st.startSec}s) overlaps previous "${stacks[i - 1].id}" (${stacks[i - 1].endSec}s).`,
      );
    }

    let lastAppear = -1;
    let stackWords = 0;
    for (const row of st.rows ?? []) {
      for (const seg of row.segments ?? []) {
        const wCount = String(seg.text ?? '').trim().split(/\s+/).filter(Boolean).length;
        stackWords += wCount;
        totalWords += wCount;

        if (seg.text !== seg.text.toLowerCase()) {
          warnings.push(`Segment "${seg.text}" in "${st.id}" contains uppercase chars (style prefers lowercase).`);
        }
        if (seg.appearSec < st.startSec - 0.001 || seg.appearSec > st.endSec + 0.001) {
          errors.push(
            `Segment "${seg.text}" in "${st.id}" appearSec=${seg.appearSec} outside [${st.startSec}, ${st.endSec}].`,
          );
        }
        if (seg.appearSec < lastAppear - 0.001) {
          errors.push(
            `Segment "${seg.text}" in "${st.id}" appearSec=${seg.appearSec} is earlier than previous segment (${lastAppear}).`,
          );
        }
        lastAppear = seg.appearSec;
      }
    }

    if (stackWords > 8) {
      warnings.push(`textStack "${st.id}" has ${stackWords} words (>8 may look like auto-captions; distill tighter).`);
    }
  }

  return {
    valid: errors.length === 0,
    title: meta.title ?? '',
    durationSec,
    shotCount: shots.length,
    stackCount: stacks.length,
    totalWords,
    avgWordsPerStack: stacks.length > 0 ? Number((totalWords / stacks.length).toFixed(2)) : 0,
    errors,
    warnings,
  };
}

function main() {
  const args = parseArgs(process.argv);

  if (args.validate) {
    const filePath = path.resolve(args.validate);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const report = validateStoryboard(data);
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.valid ? 0 : 1);
  }

  if (args.fromSrt) {
    if (!args.out) {
      console.error('Error: --out is required with --from-srt.');
      process.exit(1);
    }
    const rawSrt = fs.readFileSync(path.resolve(args.fromSrt), 'utf8');
    const srtItems = parseSrt(rawSrt);
    const draft = scaffoldStoryboardFromSrt(srtItems, args.title);
    const outPath = path.resolve(args.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(draft, null, 2), 'utf8');
    const report = validateStoryboard(draft);
    console.log(
      `Scaffolded ${draft.textStacks.length} stacks & ${draft.shots.length} shots -> ${outPath}`,
    );
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.valid ? 0 : 1);
  }

  console.error('Error: provide either --validate <json> or --from-srt <srt> --out <json>.');
  process.exit(1);
}

main();
