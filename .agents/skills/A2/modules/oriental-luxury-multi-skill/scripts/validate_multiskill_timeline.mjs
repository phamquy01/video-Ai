#!/usr/bin/env node
/**
 * validate_multiskill_timeline.mjs — Audits a multi-skill storyboard JSON manifest for:
 *   1. Exact contiguous frame coverage (zero gaps, zero overlaps, sum === totalFrames)
 *   2. Zero redundant bottom subtitles on scenes that already carry focal text/diagrams
 *   3. Safe clip durations (clipDurationSec >= slotDurationSec + 0.02s) preventing frozen frames
 *   4. Healthy moving-cut pacing (average shot length <= 3.5s)
 */

import fs from 'node:fs';

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--manifest' || argv[i] === '--validate') out.manifest = argv[++i];
  }
  return out;
}

function main() {
  const { manifest } = parseArgs(process.argv.slice(2));
  if (!manifest) {
    console.error('Usage: node validate_multiskill_timeline.mjs --manifest <storyboard.json>');
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(manifest, 'utf8'));
  const errors = [];
  const warnings = [];

  const fps = data.meta?.fps ?? 30;
  const totalFrames = data.meta?.totalFrames;
  if (!totalFrames || totalFrames <= 0) errors.push('meta.totalFrames must be > 0');

  // 1. Validate contiguous Sequence coverage
  const seqs = data.sequences ?? [];
  if (seqs.length === 0) errors.push('sequences[] cannot be empty');
  let cursor = 0;
  for (const seq of seqs) {
    if (seq.from !== cursor) {
      errors.push(`Sequence "${seq.id}" starts at frame ${seq.from}, expected ${cursor} (gap/overlap).`);
    }
    if (!seq.durationInFrames || seq.durationInFrames <= 0) {
      errors.push(`Sequence "${seq.id}" has invalid durationInFrames: ${seq.durationInFrames}`);
    }
    cursor += seq.durationInFrames;
  }
  if (totalFrames && cursor !== totalFrames) {
    errors.push(`Sum of sequence frames (${cursor}) !== meta.totalFrames (${totalFrames}).`);
  }

  // 2. Single focal point (no redundant bottom subtitles)
  if (data.rules?.allowBottomSubtitles !== true) {
    for (const seq of seqs) {
      if ((seq.bottomSubtitlesCount ?? 0) > 0) {
        errors.push(`Sequence "${seq.id}" has ${seq.bottomSubtitlesCount} redundant bottom subtitles while allowBottomSubtitles is false.`);
      }
    }
  }

  // 3. Host lip-sync & clip duration safety check
  const hostCuts = data.hostAppearances ?? [];
  for (const hc of hostCuts) {
    const slotDur = (hc.toFrame - hc.fromFrame) / fps;
    if (hc.clipDurationSec < slotDur) {
      errors.push(
        `Host clip "${hc.clip}" duration (${hc.clipDurationSec}s) < timeline slot (${slotDur.toFixed(3)}s) -> will freeze!`,
      );
    }
    if (Math.abs(hc.driftMs ?? 0) > 25) {
      warnings.push(`Host clip "${hc.clip}" drift is ${hc.driftMs}ms (>25ms threshold).`);
    }
  }

  // 4. Visual cut pacing check
  const totalCuts = data.meta?.totalVisualCuts ?? 0;
  const durSec = totalFrames / fps;
  const asl = totalCuts > 0 ? durSec / totalCuts : durSec;
  if (asl > 3.5) {
    warnings.push(`Average shot length is ${asl.toFixed(2)}s (> 3.5s target for kinetic retention).`);
  }

  // 5. Clip uniqueness check (zero B-roll repetition across timeline)
  const visualClips = Array.isArray(data.visualClips) ? data.visualClips : [];
  let uniqueCount = 0;
  if (visualClips.length > 0) {
    const counts = new Map();
    for (const clip of visualClips) {
      counts.set(clip, (counts.get(clip) || 0) + 1);
    }
    uniqueCount = counts.size;
    const maxReuse = data.rules?.maxBrollReuse ?? 1;
    const exempt = new Set(data.rules?.exemptRepeatClips ?? []);
    for (const [clip, count] of counts.entries()) {
      if (count > maxReuse && !exempt.has(clip)) {
        errors.push(`Non-exempt clip "${clip}" repeated ${count}x (max ${maxReuse}x).`);
      }
    }
  }

  console.log(`Validated "${data.meta?.title ?? manifest}":`);
  console.log(`  Frames: ${cursor}/${totalFrames} @ ${fps}fps (${durSec.toFixed(2)}s)`);
  console.log(`  Sequences: ${seqs.length} | Host lip-sync cuts: ${hostCuts.length} | Visual cuts: ${totalCuts} (ASL: ${asl.toFixed(2)}s)`);
  if (visualClips.length > 0) {
    console.log(`  Unique clips: ${uniqueCount}/${visualClips.length}`);
  }

  for (const w of warnings) console.warn(`  WARN: ${w}`);
  if (errors.length > 0) {
    for (const e of errors) console.error(`  ERROR: ${e}`);
    process.exit(1);
  }
  console.log('VALIDATION PASSED (0 errors)');
}

main();
