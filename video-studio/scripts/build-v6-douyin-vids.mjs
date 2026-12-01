#!/usr/bin/env node
/**
 * build-v6-douyin-vids.mjs — Encodes 13 crisp, zero-text, zero-watermark 1080x1920 @ 30fps
 * real Douyin jadeite live-action MP4 segments into video-studio/public/jade-a2/v6_douyin/.
 * Every clip was visually QC'd across 3 timestamps in douyin_qc_sheet.jpg.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(STUDIO_ROOT, 'public', 'jade-a2', 'v6_douyin');
const RAW_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\0b33684c-359f-480f-88c3-4332ffba3197\\scratch\\a2_v6_douyin\\raw';
const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');

fs.mkdirSync(OUT_DIR, { recursive: true });

const specs = [
  { src: 'dy01_emerald_bangle.mp4', out: 'dy01_bangle_a.mp4', ss: 0.4, dur: 5.5 },
  { src: 'dy01_emerald_bangle.mp4', out: 'dy01_bangle_b.mp4', ss: 9.5, dur: 5.8 },
  { src: 'dy02_icy_floating_bangle.mp4', out: 'dy02_icy_wrist_a.mp4', ss: 0.2, dur: 3.1 },
  { src: 'dy02_icy_floating_bangle.mp4', out: 'dy02_icy_wrist_b.mp4', ss: 6.1, dur: 2.7 },
  { src: 'dy04_icy_bangle_beads.mp4', out: 'dy04_icy_clean.mp4', ss: 0.2, dur: 3.4 },
  { src: 'dy05_glassy_pendant.mp4', out: 'dy05_glassy_a.mp4', ss: 1.0, dur: 5.5 },
  { src: 'dy05_glassy_pendant.mp4', out: 'dy05_glassy_macro.mp4', ss: 9.5, dur: 5.8 },
  { src: 'dy05_glassy_pendant.mp4', out: 'dy05_glassy_c.mp4', ss: 17.5, dur: 5.5 },
  { src: 'dy06_imperial_raw_cut.mp4', out: 'dy06_raw_a.mp4', ss: 0.4, dur: 4.5 },
  { src: 'dy06_imperial_raw_cut.mp4', out: 'dy06_raw_b.mp4', ss: 10.2, dur: 4.6 },
  { src: 'dy07_carving_bamboo.mp4', out: 'dy07_bamboo_a.mp4', ss: 1.0, dur: 5.2 },
  { src: 'dy07_carving_bamboo.mp4', out: 'dy07_bamboo_b.mp4', ss: 10.0, dur: 5.2 },
  { src: 'dy07_carving_bamboo.mp4', out: 'dy07_bamboo_c.mp4', ss: 19.0, dur: 5.5 },
  { src: 'dy08_carving_guanyin.mp4', out: 'dy08_guanyin_a.mp4', ss: 0.8, dur: 4.8 },
  { src: 'dy08_carving_guanyin.mp4', out: 'dy08_guanyin_b.mp4', ss: 7.5, dur: 4.8 },
  { src: 'dy08_carving_guanyin.mp4', out: 'dy08_guanyin_c.mp4', ss: 14.0, dur: 5.0 },
];

for (const s of specs) {
  const inFile = path.join(RAW_DIR, s.src);
  const outFile = path.join(OUT_DIR, s.out);
  const vf = [
    `trim=start=${s.ss.toFixed(2)}:end=${(s.ss + s.dur).toFixed(2)}`,
    'setpts=PTS-STARTPTS',
    'fps=30:round=near',
    'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos',
    'crop=1080:1920',
    'unsharp=5:5:0.45:5:5:0.0',
    'eq=contrast=1.05:saturation=1.08:brightness=0.01',
    'format=yuv420p',
  ].join(',');

  execFileSync(
    FFMPEG,
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-i',
      inFile,
      '-an',
      '-vf',
      vf,
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '17',
      '-pix_fmt',
      'yuv420p',
      outFile,
    ],
    { stdio: 'inherit' },
  );
  console.log(`  Encoded real Douyin jadeite clip: ${s.out} (${s.dur}s)`);
}

console.log('=== ALL 16 REAL DOUYIN JADEITE CLIPS READY ===');
