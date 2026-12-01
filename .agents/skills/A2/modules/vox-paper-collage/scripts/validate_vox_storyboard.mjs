#!/usr/bin/env node
/**
 * validate_vox_storyboard.mjs
 * Zero-dependency storyboard validator and SRT subtitle synchronizer
 * for the `vox-paper-collage` Remotion skill.
 *
 * Usage:
 *   node validate_vox_storyboard.mjs --validate <storyboard.json>
 *   node validate_vox_storyboard.mjs --sync-srt <file.srt> --storyboard <in.json> --out <out.json>
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const VALID_TEMPLATES = new Set([
  'hero_cutout_circle',
  'big_stat_kinetic',
  'money_stamp_stat',
  'vintage_map_cutout',
  'editorial_bar_chart',
  'scrapbook_collage_split',
  'dual_circle_compare',
  'torn_newspaper_clipping',
  'full_red_punch',
  'editorial_quote_card',
  'closing_thesis',
]);

const VALID_TRANSITIONS = new Set(['slide_wipe', 'hard_cut', 'fade']);
const VALID_SFX = new Set([
  'paper_slide',
  'stamp_thud',
  'shutter_click',
  'marker_swipe',
  'coin_clink',
]);

function parseArgs(argv) {
  const args = {
    validate: '',
    syncSrt: '',
    storyboard: '',
    out: '',
  };
  for (let i = 2; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === '--validate' && argv[i + 1]) {
      args.validate = argv[++i];
    } else if (flag === '--sync-srt' && argv[i + 1]) {
      args.syncSrt = argv[++i];
    } else if (flag === '--storyboard' && argv[i + 1]) {
      args.storyboard = argv[++i];
    } else if (flag === '--out' && argv[i + 1]) {
      args.out = argv[++i];
    } else if (flag === '--help' || flag === '-h') {
      console.log(
        'Usage:\n' +
          '  node validate_vox_storyboard.mjs --validate <storyboard.json>\n' +
          '  node validate_vox_storyboard.mjs --sync-srt <file.srt> --storyboard <in.json> --out <out.json>',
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

function validateStoryboard(sb) {
  const errors = [];
  const warnings = [];

  const meta = sb.meta ?? {};
  const durationSec = Number(meta.durationSec ?? 0);
  if (!(durationSec > 0)) {
    errors.push('meta.durationSec must be > 0.');
  }
  if (!meta.masthead || !meta.masthead.left || !meta.masthead.center || !meta.masthead.right) {
    errors.push('meta.masthead must provide left, center, and right strings.');
  }

  const scenes = [...(sb.scenes ?? [])].sort((a, b) => a.startSec - b.startSec);
  if (scenes.length === 0) {
    errors.push('scenes array cannot be empty.');
  }

  const templateCounts = {};
  for (let i = 0; i < scenes.length; i += 1) {
    const sc = scenes[i];
    if (typeof sc.startSec !== 'number' || typeof sc.endSec !== 'number' || sc.startSec >= sc.endSec) {
      errors.push(`Scene "${sc.id}" has invalid window (${sc.startSec}..${sc.endSec}).`);
    }
    if (sc.endSec > durationSec + 0.05) {
      errors.push(`Scene "${sc.id}" endSec (${sc.endSec}) exceeds meta.durationSec (${durationSec}).`);
    }
    if (i > 0 && sc.startSec < scenes[i - 1].endSec - 0.001) {
      errors.push(
        `Scene "${sc.id}" (${sc.startSec}s) overlaps previous "${scenes[i - 1].id}" (${scenes[i - 1].endSec}s).`,
      );
    }
    if (!VALID_TEMPLATES.has(sc.template)) {
      errors.push(`Scene "${sc.id}" has unknown template "${sc.template}".`);
    } else {
      templateCounts[sc.template] = (templateCounts[sc.template] ?? 0) + 1;
    }
    if (!VALID_TRANSITIONS.has(sc.transitionIn)) {
      errors.push(`Scene "${sc.id}" has invalid transitionIn "${sc.transitionIn}".`);
    }

    // Template-specific checks
    if (sc.template === 'hero_cutout_circle' && !sc.headline) {
      errors.push(`hero_cutout_circle "${sc.id}" missing headline.`);
    } else if (sc.template === 'big_stat_kinetic' && !sc.statText) {
      errors.push(`big_stat_kinetic "${sc.id}" missing statText.`);
    } else if (sc.template === 'money_stamp_stat' && !sc.headline) {
      errors.push(`money_stamp_stat "${sc.id}" missing headline.`);
    } else if (sc.template === 'vintage_map_cutout' && (!sc.headline || !sc.pinLabel)) {
      errors.push(`vintage_map_cutout "${sc.id}" missing headline or pinLabel.`);
    } else if (
      sc.template === 'editorial_bar_chart' &&
      (!sc.headline || !Array.isArray(sc.bars) || sc.bars.length < 2)
    ) {
      errors.push(`editorial_bar_chart "${sc.id}" requires headline and >=2 bars.`);
    } else if (
      sc.template === 'scrapbook_collage_split' &&
      (!sc.equationText || !Array.isArray(sc.tiles) || sc.tiles.length < 2)
    ) {
      errors.push(`scrapbook_collage_split "${sc.id}" requires equationText and >=2 tiles.`);
    } else if (
      sc.template === 'dual_circle_compare' &&
      (!sc.headline || !Array.isArray(sc.items) || sc.items.length < 2)
    ) {
      errors.push(`dual_circle_compare "${sc.id}" requires headline and >=2 items.`);
    } else if (
      sc.template === 'torn_newspaper_clipping' &&
      (!sc.paperName || !sc.articleHeadline)
    ) {
      errors.push(`torn_newspaper_clipping "${sc.id}" requires paperName and articleHeadline.`);
    } else if (
      sc.template === 'full_red_punch' &&
      (!Array.isArray(sc.lines) || sc.lines.length < 1)
    ) {
      errors.push(`full_red_punch "${sc.id}" requires lines array.`);
    } else if (
      sc.template === 'editorial_quote_card' &&
      (!sc.quoteText || !sc.authorName)
    ) {
      errors.push(`editorial_quote_card "${sc.id}" requires quoteText and authorName.`);
    } else if (
      sc.template === 'closing_thesis' &&
      (!Array.isArray(sc.lines) || sc.lines.length < 1)
    ) {
      errors.push(`closing_thesis "${sc.id}" requires lines array.`);
    }

    if (!sc.subtitleText) {
      warnings.push(`Scene "${sc.id}" has empty subtitleText.`);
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
    sceneCount: scenes.length,
    sfxCount: (sb.sfxCues ?? []).length,
    templateCounts,
    errors,
    warnings,
  };
}

function syncSrtIntoStoryboard(sb, srtItems) {
  const cloned = JSON.parse(JSON.stringify(sb));
  const scenes = cloned.scenes ?? [];
  let updated = 0;

  if (srtItems.length === scenes.length) {
    for (let i = 0; i < scenes.length; i += 1) {
      scenes[i].subtitleText = srtItems[i].text;
      const offset = Number(Math.max(0, srtItems[i].startSec - scenes[i].startSec).toFixed(2));
      scenes[i].subtitleDelaySec = offset;
      updated += 1;
    }
  } else {
    for (const sc of scenes) {
      const mid = (sc.startSec + sc.endSec) / 2;
      const match = srtItems.find((c) => mid >= c.startSec && mid <= c.endSec);
      if (match) {
        sc.subtitleText = match.text;
        sc.subtitleDelaySec = Number(Math.max(0, match.startSec - sc.startSec).toFixed(2));
        updated += 1;
      }
    }
  }
  return { cloned, updated };
}

function main() {
  const args = parseArgs(process.argv);

  if (args.syncSrt) {
    if (!args.storyboard || !args.out) {
      console.error('Error: --sync-srt requires --storyboard and --out.');
      process.exit(1);
    }
    const rawSrt = fs.readFileSync(path.resolve(args.syncSrt), 'utf8');
    const srtItems = parseSrt(rawSrt);
    const sb = JSON.parse(fs.readFileSync(path.resolve(args.storyboard), 'utf8'));
    const { cloned, updated } = syncSrtIntoStoryboard(sb, srtItems);
    const outPath = path.resolve(args.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(cloned, null, 2), 'utf8');
    const report = validateStoryboard(cloned);
    console.log(`Synced ${updated}/${cloned.scenes.length} scene subtitles -> ${outPath}`);
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.valid ? 0 : 1);
  }

  if (args.validate) {
    const sb = JSON.parse(fs.readFileSync(path.resolve(args.validate), 'utf8'));
    const report = validateStoryboard(sb);
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.valid ? 0 : 1);
  }

  console.error('Error: provide --validate <json> or --sync-srt <srt> --storyboard <in> --out <out>.');
  process.exit(1);
}

main();
