#!/usr/bin/env node
/**
 * parse_debate_beats.mjs
 * Zero-dependency SRT-to-Obsidian-Debate scaffolder and strict storyboard validator
 * for the `obsidian-editorial-debate` Remotion skill.
 *
 * Usage:
 *   node parse_debate_beats.mjs --validate <storyboard.json>
 *   node parse_debate_beats.mjs --from-srt <subtitles.srt> --out <draft.json> [--title "..."]
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const VALID_TEMPLATES = new Set([
  'photo_stat_split',
  'vertical_scale_bars',
  'icon_pills_focus',
  'editorial_statement_pills',
  'process_flow_nodes',
  'horizontal_year_timeline',
  'dark_quote_card',
  'revolving_door_cycle',
  'hero_metric_pills',
]);

const VALID_STAGE_MODES = new Set(['full_dark', 'split_speaker']);
const VALID_CAPTION_STYLES = new Set(['caps_sans', 'italic_serif']);
const VALID_SFX = new Set(['silky_whoosh', 'glass_tick', 'node_ping', 'deep_pulse']);

function parseArgs(argv) {
  const args = {
    validate: '',
    fromSrt: '',
    out: '',
    title: 'Obsidian Editorial Debate',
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
          '  node parse_debate_beats.mjs --validate <storyboard.json>\n' +
          '  node parse_debate_beats.mjs --from-srt <file.srt> --out <draft.json> [--title "..."]',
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
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const timeIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeIdx === -1) continue;
    const [sStr, eStr] = lines[timeIdx].split('-->').map((s) => s.trim());
    const startSec = Number(srtTimestampToSec(sStr).toFixed(2));
    const endSec = Number(srtTimestampToSec(eStr).toFixed(2));
    const text = lines
      .slice(timeIdx + 1)
      .join(' ')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (text && endSec > startSec) {
      items.push({ startSec, endSec, text });
    }
  }
  return items;
}

function buildMixedCaptionTokens(rawText) {
  const cleaned = rawText
    .replace(/[.,!?;:"“”()—–-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = cleaned.split(' ').filter(Boolean).slice(0, 5);
  if (words.length === 0) {
    return [{ text: '...', style: 'italic_serif' }];
  }
  if (words.length === 1) {
    return [{ text: words[0], style: 'italic_serif' }];
  }

  // Emphasize numeric value or trailing 1-2 words in italic gold Serif
  const numIdx = words.findIndex((w) => /[\d$%]+/.test(w));
  if (numIdx > 0) {
    return [
      { text: words.slice(0, numIdx).join(' ').toUpperCase(), style: 'caps_sans' },
      { text: words.slice(numIdx).join(' '), style: 'italic_serif' },
    ];
  }

  const splitAt = Math.max(1, words.length - 2);
  return [
    { text: words.slice(0, splitAt).join(' ').toUpperCase(), style: 'caps_sans' },
    { text: words.slice(splitAt).join(' ').toLowerCase(), style: 'italic_serif' },
  ];
}

function scaffoldFromSrt(srtItems, title) {
  const durationSec =
    srtItems.length > 0
      ? Number((srtItems[srtItems.length - 1].endSec + 0.8).toFixed(2))
      : 30;

  const captions = [];
  let prevCapEnd = 0;
  for (let i = 0; i < srtItems.length; i += 1) {
    const c = srtItems[i];
    const startSec = Number(Math.max(prevCapEnd + 0.04, c.startSec).toFixed(2));
    const nextStart = i + 1 < srtItems.length ? srtItems[i + 1].startSec : durationSec;
    const endSec = Number(Math.min(nextStart - 0.04, Math.max(startSec + 0.6, c.endSec)).toFixed(2));
    if (endSec <= durationSec) {
      captions.push({
        id: `cap-${String(i + 1).padStart(2, '0')}`,
        startSec,
        endSec,
        tokens: buildMixedCaptionTokens(c.text),
      });
      prevCapEnd = endSec;
    }
  }

  // Group into alternating split_speaker / full_dark beats (~1-2 captions per beat)
  const beats = [];
  const speakerClips = [];
  const sfxCues = [];

  for (let i = 0; i < srtItems.length; i += 1) {
    const startSec = i === 0 ? 0.0 : beats[beats.length - 1].endSec;
    const isLast = i === srtItems.length - 1;
    const endSec = isLast
      ? durationSec
      : Number(srtItems[i + 1].startSec.toFixed(2));
    if (endSec <= startSec) continue;

    const beatNum = String(beats.length + 1).padStart(2, '0');
    const isSplit = beats.length % 2 === 0;
    const stageMode = isSplit ? 'split_speaker' : 'full_dark';

    const tokens = buildMixedCaptionTokens(srtItems[i].text);
    const serifPiece = tokens.find((t) => t.style === 'italic_serif')?.text ?? tokens[0].text;

    if (isSplit) {
      speakerClips.push({
        id: `speaker-${beatNum}`,
        mediaType: 'solid',
        solidFallbackColor: '#242933',
        startSec,
        endSec,
      });
      beats.push({
        id: `beat-${beatNum}`,
        beatNumber: beatNum,
        kickerLabel: 'DEBATE POINT',
        stageMode,
        template: 'editorial_statement_pills',
        startSec,
        endSec,
        headlineTokens: tokens,
        pills: [{ label: serifPiece, active: true }],
      });
    } else {
      beats.push({
        id: `beat-${beatNum}`,
        beatNumber: beatNum,
        kickerLabel: 'KEY INSIGHT',
        stageMode,
        template: 'icon_pills_focus',
        startSec,
        endSec,
        icon: 'scales',
        pills: [{ label: serifPiece, active: true }],
      });
    }

    sfxCues.push({
      timeSec: Number(startSec.toFixed(2)),
      sfxId: isSplit ? 'silky_whoosh' : 'node_ping',
      volumeDb: -16,
    });
  }

  return {
    meta: {
      title,
      width: 1080,
      height: 1920,
      fps: 30,
      durationSec,
      sfxBasePath: 'obsidian-sfx',
      bgmPath: 'obsidian-sfx/obsidian_bed.wav',
      bgmVolumeDb: -28,
    },
    speakerClips,
    beats,
    captions,
    sfxCues,
  };
}

function validateStoryboard(sb) {
  const errors = [];
  const warnings = [];

  const meta = sb.meta ?? {};
  const durationSec = Number(meta.durationSec ?? 0);
  if (!(durationSec > 0)) {
    errors.push('meta.durationSec must be > 0.');
  }

  const clips = [...(sb.speakerClips ?? [])].sort((a, b) => a.startSec - b.startSec);
  for (let i = 0; i < clips.length; i += 1) {
    const cl = clips[i];
    if (typeof cl.startSec !== 'number' || typeof cl.endSec !== 'number' || cl.startSec >= cl.endSec) {
      errors.push(`speakerClip "${cl.id}" has invalid window (${cl.startSec}..${cl.endSec}).`);
    }
    if (i > 0 && cl.startSec < clips[i - 1].endSec - 0.001) {
      errors.push(
        `speakerClip "${cl.id}" (${cl.startSec}s) overlaps previous "${clips[i - 1].id}" (${clips[i - 1].endSec}s).`,
      );
    }
  }

  const beats = [...(sb.beats ?? [])].sort((a, b) => a.startSec - b.startSec);
  if (beats.length === 0) {
    errors.push('beats array cannot be empty.');
  }

  const templateCounts = {};
  const modeCounts = { full_dark: 0, split_speaker: 0 };

  for (let i = 0; i < beats.length; i += 1) {
    const b = beats[i];
    if (typeof b.startSec !== 'number' || typeof b.endSec !== 'number' || b.startSec >= b.endSec) {
      errors.push(`Beat "${b.id}" has invalid window (${b.startSec}..${b.endSec}).`);
    }
    if (b.endSec > durationSec + 0.05) {
      errors.push(`Beat "${b.id}" endSec=${b.endSec} exceeds meta.durationSec=${durationSec}.`);
    }
    if (i > 0 && b.startSec < beats[i - 1].endSec - 0.001) {
      errors.push(
        `Beat "${b.id}" (${b.startSec}s) overlaps previous "${beats[i - 1].id}" (${beats[i - 1].endSec}s).`,
      );
    }
    if (!b.beatNumber || !b.kickerLabel) {
      errors.push(`Beat "${b.id}" requires beatNumber and kickerLabel.`);
    }
    if (!VALID_STAGE_MODES.has(b.stageMode)) {
      errors.push(`Beat "${b.id}" has invalid stageMode "${b.stageMode}".`);
    } else {
      modeCounts[b.stageMode] += 1;
    }

    if (b.stageMode === 'split_speaker') {
      const mid = (b.startSec + b.endSec) / 2;
      const hasClip = clips.some((c) => mid >= c.startSec && mid <= c.endSec);
      if (!hasClip) {
        warnings.push(`Split beat "${b.id}" has no active speakerClip covering ${mid.toFixed(2)}s.`);
      }
    }

    if (!VALID_TEMPLATES.has(b.template)) {
      errors.push(`Beat "${b.id}" has unknown template "${b.template}".`);
    } else {
      templateCounts[b.template] = (templateCounts[b.template] ?? 0) + 1;
    }

    if (b.template === 'photo_stat_split' && !b.heroText) {
      errors.push(`photo_stat_split "${b.id}" missing heroText.`);
    } else if (
      b.template === 'vertical_scale_bars' &&
      (!Array.isArray(b.bars) || b.bars.length < 2)
    ) {
      errors.push(`vertical_scale_bars "${b.id}" requires >= 2 bars.`);
    } else if (b.template === 'icon_pills_focus' && !b.icon) {
      errors.push(`icon_pills_focus "${b.id}" missing icon.`);
    } else if (
      b.template === 'editorial_statement_pills' &&
      (!Array.isArray(b.headlineTokens) || b.headlineTokens.length < 1)
    ) {
      errors.push(`editorial_statement_pills "${b.id}" requires headlineTokens.`);
    } else if (
      b.template === 'process_flow_nodes' &&
      (!Array.isArray(b.nodes) || b.nodes.length < 2)
    ) {
      errors.push(`process_flow_nodes "${b.id}" requires >= 2 nodes.`);
    } else if (b.template === 'horizontal_year_timeline' && (!b.startYear || !b.endYear)) {
      errors.push(`horizontal_year_timeline "${b.id}" requires startYear and endYear.`);
    } else if (b.template === 'dark_quote_card' && !b.quoteText) {
      errors.push(`dark_quote_card "${b.id}" requires quoteText.`);
    } else if (b.template === 'revolving_door_cycle' && (!b.leftNode || !b.rightNode)) {
      errors.push(`revolving_door_cycle "${b.id}" requires leftNode and rightNode.`);
    } else if (b.template === 'hero_metric_pills' && !b.metricText) {
      errors.push(`hero_metric_pills "${b.id}" requires metricText.`);
    }
  }

  const caps = [...(sb.captions ?? [])].sort((a, b) => a.startSec - b.startSec);
  for (let i = 0; i < caps.length; i += 1) {
    const cap = caps[i];
    if (cap.startSec >= cap.endSec) {
      errors.push(`Caption "${cap.id}" has invalid window (${cap.startSec}..${cap.endSec}).`);
    }
    if (i > 0 && cap.startSec < caps[i - 1].endSec - 0.001) {
      errors.push(`Caption "${cap.id}" overlaps previous "${caps[i - 1].id}".`);
    }
    if (!Array.isArray(cap.tokens) || cap.tokens.length < 1) {
      errors.push(`Caption "${cap.id}" requires >= 1 token.`);
    } else {
      for (const tok of cap.tokens) {
        if (!VALID_CAPTION_STYLES.has(tok.style)) {
          errors.push(`Caption "${cap.id}" token "${tok.text}" has invalid style "${tok.style}".`);
        }
      }
    }
  }

  for (const cue of sb.sfxCues ?? []) {
    if (!VALID_SFX.has(cue.sfxId)) {
      errors.push(`Invalid sfxId "${cue.sfxId}" at ${cue.timeSec}s.`);
    }
    if (cue.timeSec < 0 || cue.timeSec > durationSec) {
      errors.push(`SFX cue "${cue.sfxId}" timeSec=${cue.timeSec} outside [0, ${durationSec}].`);
    }
  }

  return {
    valid: errors.length === 0,
    title: meta.title ?? '',
    durationSec,
    beatCount: beats.length,
    captionCount: caps.length,
    speakerClipCount: clips.length,
    sfxCount: (sb.sfxCues ?? []).length,
    modeCounts,
    templateCounts,
    errors,
    warnings,
  };
}

function main() {
  const args = parseArgs(process.argv);

  if (args.validate) {
    const data = JSON.parse(fs.readFileSync(path.resolve(args.validate), 'utf8'));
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
    const items = parseSrt(rawSrt);
    const draft = scaffoldFromSrt(items, args.title);
    const outPath = path.resolve(args.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(draft, null, 2), 'utf8');
    const report = validateStoryboard(draft);
    console.log(
      `Scaffolded ${draft.beats.length} numbered beats & ${draft.captions.length} mixed captions -> ${outPath}`,
    );
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.valid ? 0 : 1);
  }

  console.error('Error: provide either --validate <json> or --from-srt <srt> --out <json>.');
  process.exit(1);
}

main();
