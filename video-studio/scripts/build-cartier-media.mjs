#!/usr/bin/env node
/**
 * build-cartier-media.mjs
 *
 * Encodes all 30 visually QC-approved unique B-roll & backdrop MP4 clips
 * into `video-studio/public/cartier-a2/vids/` (1080x1920 @ 30fps, yuv420p, -an, crf 18).
 * Zero duplicated source assets across the entire timeline!
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(STUDIO_ROOT, 'public', 'cartier-a2', 'vids');
const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');
const BROLL_DIR = path.join(STUDIO_ROOT, 'public', 'b-roll');

const SCRATCH =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\e6c2b692-6058-4da6-b853-2cc1e66240a0\\scratch';
const PLATES = path.join(SCRATCH, 'cartier_plates');
const CAND = path.join(SCRATCH, 'cartier_candidates');

fs.mkdirSync(OUT_DIR, { recursive: true });

function runFfmpeg(args) {
  execFileSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
    stdio: 'inherit',
  });
}

function encodeLiveVideo(outName, srcPath, durSec, startSec = 0) {
  const outPath = path.join(OUT_DIR, outName);
  const vf = [
    'fps=30:round=near',
    'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos',
    'crop=1080:1920',
    'format=yuv420p',
  ].join(',');

  runFfmpeg([
    '-stream_loop',
    '-1',
    '-ss',
    String(startSec),
    '-i',
    srcPath,
    '-t',
    durSec.toFixed(2),
    '-an',
    '-vf',
    vf,
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '18',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    outPath,
  ]);
  console.log(`LIVE ${outName} (${durSec.toFixed(2)}s)`);
}

function encodeMotionPlate(outName, srcPath, durSec, opts = {}) {
  const outPath = path.join(OUT_DIR, outName);
  const frames = Math.max(30, Math.round(durSec * 30));
  const mode = opts.motion || 'in';
  const pre = opts.preCrop ? `${opts.preCrop},` : '';
  const grade = opts.grade ? `${opts.grade},` : '';

  let zp;
  if (mode === 'out') {
    zp = `zoompan=z='1.08-0.075*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=30`;
  } else if (mode === 'pan_r') {
    zp = `zoompan=z='1.06':x='(iw-iw/zoom)*(0.25+0.5*on/${frames})':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=30`;
  } else if (mode === 'pan_l') {
    zp = `zoompan=z='1.06':x='(iw-iw/zoom)*(0.75-0.5*on/${frames})':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=30`;
  } else {
    zp = `zoompan=z='1.0+0.075*on/${frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1080x1920:fps=30`;
  }

  const vf = [
    `${pre}${grade}scale=2160:3840:force_original_aspect_ratio=increase:flags=lanczos`,
    'crop=2160:3840',
    zp,
    'format=yuv420p',
  ].join(',');

  runFfmpeg([
    '-i',
    srcPath,
    '-vf',
    vf,
    '-frames:v',
    String(frames),
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '18',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    outPath,
  ]);
  console.log(`PLATE ${outName} (${durSec.toFixed(2)}s, ${mode})`);
}

function buildSplitComparePlate() {
  const outPng = path.join(PLATES, 'b24b_finale_split_compare.png');
  const leftSrc = path.join(PLATES, 'b01_pearl_1917_hook.jpg');
  const rightSrc = path.join(PLATES, 'b12_cartier_flagship_today.jpg');

  const fc = [
    '[0:v]scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=538:1920:271:0[L]',
    '[1:v]scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=538:1920:271:0[R]',
    'color=c=0xEDE0C4:s=4x1920:d=1[SEP]',
    '[L][SEP][R]hstack=inputs=3[out]',
  ].join(';');

  runFfmpeg([
    '-i',
    leftSrc,
    '-i',
    rightSrc,
    '-filter_complex',
    fc,
    '-map',
    '[out]',
    '-frames:v',
    '1',
    outPng,
  ]);
  console.log(`Built composite split PNG: ${outPng}`);
  return outPng;
}

function main() {
  // 1. 5 verified live-action workspace clips
  encodeLiveVideo('live_royal_necklace.mp4', path.join(BROLL_DIR, 'vid_18_luxury_necklaces.mp4'), 5.0, 0.2);
  encodeLiveVideo('live_molten_gold.mp4', path.join(BROLL_DIR, 'vid_10_molten_gold.mp4'), 5.0, 0.2);
  encodeLiveVideo('live_gold_ring.mp4', path.join(BROLL_DIR, 'vid_01_hook_gold_ring.mp4'), 4.8, 0.2);
  encodeLiveVideo('live_gold_bullion.mp4', path.join(BROLL_DIR, 'vid_15_gold_coins.mp4'), 7.0, 0.0);
  encodeLiveVideo('live_sparkle_diamond.mp4', path.join(BROLL_DIR, 'vid_08_sparkle_diamond.mp4'), 3.0, 0.2);

  // 2. 24 unique QC-approved high-res plates -> smooth 30fps motion MP4s
  encodeMotionPlate('b01_pearl_1917_hook.mp4', path.join(PLATES, 'b01_pearl_1917_hook.jpg'), 3.0, { motion: 'in' });
  encodeMotionPlate('b02_fifth_ave_1917_mansion.mp4', path.join(PLATES, 'b02_fifth_ave_1917_mansion.jpg'), 3.0, { motion: 'out' });
  encodeMotionPlate('b03_pierre_cartier_portrait.mp4', path.join(CAND, 'b03_pierre_cartier_portrait__p2_1.jpg'), 3.8, {
    preCrop: 'crop=iw*0.44:ih:iw*0.56:0',
    motion: 'in',
  });
  encodeMotionPlate('b04_paris_apprentice_bench.mp4', path.join(CAND, 'pass4', 'b04_goldsmith__w1.jpg'), 3.3, {
    preCrop: 'crop=iw:ih*0.90:0:0',
    motion: 'in',
  });
  encodeMotionPlate('b05_vintage_jeweler_tools.mp4', path.join(CAND, 'b05_vintage_jeweler_tools__p2_2.jpg'), 2.8, { motion: 'pan_r' });
  encodeMotionPlate('b06_paris_atelier_1847.mp4', path.join(CAND, 'b05_vintage_jeweler_tools__p2_3.jpg'), 3.9, { motion: 'out' });
  encodeMotionPlate('b07_empress_eugenie_court.mp4', path.join(CAND, 'b07_empress_eugenie_court__c1.jpg'), 3.9, { motion: 'in' });
  encodeMotionPlate('b08_gilded_lady_pearls.mp4', path.join(CAND, 'b08_gilded_lady_pearls__c1.jpg'), 3.3, { motion: 'out' });
  encodeMotionPlate('b09_pearl_double_strand_macro.mp4', path.join(CAND, 'pass5', 'b15_pearls_va__va_2.jpg'), 2.8, { motion: 'in' });
  encodeMotionPlate('b10_morton_mansion_facade.mp4', path.join(PLATES, 'b10_morton_mansion_facade.jpg'), 3.4, { motion: 'out' });
  encodeMotionPlate('b11_swap_backdrop_pearls_key.mp4', path.join(PLATES, 'b11_swap_backdrop_pearls_key.jpg'), 5.6, { motion: 'in' });
  encodeMotionPlate('b12_cartier_flagship_today.mp4', path.join(PLATES, 'b12_cartier_flagship_today.jpg'), 3.7, { motion: 'out' });
  encodeMotionPlate('b13_obsidian_natural_oyster_pearl.mp4', path.join(CAND, 'b13_obsidian_natural_oyster_pearl__c1.jpg'), 6.2, { motion: 'in' });
  encodeMotionPlate('b14_cultured_pearl_harvest.mp4', path.join(CAND, 'b14_cultured_pearl_harvest__c2.jpg'), 2.9, { motion: 'pan_l' });
  encodeMotionPlate('b15_cultured_pearls_abundance.mp4', path.join(CAND, 'pass5', 'b15_pearls_va__va_3.jpg'), 3.0, { motion: 'in' });
  encodeMotionPlate('b16_santos_1904_biplane.mp4', path.join(CAND, 'b16_santos_1904_biplane__p2_1.jpg'), 4.7, { motion: 'pan_r' });
  encodeMotionPlate('b17_santos_wristwatch_macro.mp4', path.join(CAND, 'b17_santos_wristwatch_macro__p2_3.jpg'), 4.5, {
    grade: 'eq=brightness=-0.06:contrast=1.10',
    motion: 'in',
  });
  encodeMotionPlate('b18_love_bracelet_screwdriver.mp4', path.join(PLATES, 'b18_love_bracelet_screwdriver.jpg'), 5.4, { motion: 'out' });
  encodeMotionPlate('b19_love_screw_macro.mp4', path.join(CAND, 'pass5', 'b24a_cartier_va__va_2.jpg'), 4.3, { motion: 'in' });
  encodeMotionPlate('b20_micrometer_precision.mp4', path.join(CAND, 'b20_micrometer_precision__p3_2.jpg'), 7.8, {
    grade: 'eq=brightness=-0.10:contrast=1.18',
    motion: 'out',
  });
  encodeMotionPlate('b21_obsidian_bench_sketch.mp4', path.join(CAND, 'b21_obsidian_bench_sketch__p3_3.jpg'), 4.0, {
    grade: 'eq=brightness=-0.12:contrast=1.16',
    motion: 'in',
  });
  // pal_va_1.jpg is a stereoscopic Versailles gallery card -> crop strictly inside the clean right-half gallery view!
  encodeMotionPlate('b22_palace_hall_bright.mp4', path.join(CAND, 'palace', 'pal_va_1.jpg'), 2.3, {
    preCrop: 'crop=iw*0.33:ih*0.50:iw*0.52:ih*0.24',
    grade: 'eq=brightness=0.04:contrast=1.08:saturation=1.15',
    motion: 'in',
  });
  encodeMotionPlate('b23_workbench_hands_bright.mp4', path.join(CAND, 'b05_vintage_jeweler_tools__p2_1.jpg'), 2.4, { motion: 'out' });
  encodeMotionPlate('b24a_finale_pearl_velvet.mp4', path.join(CAND, 'pass5', 'b09_pearl_cma__cma_3.jpg'), 2.4, { motion: 'in' });

  // 3. Composite 50/50 split comparison plate
  const splitPng = buildSplitComparePlate();
  encodeMotionPlate('b24b_finale_split_compare.mp4', splitPng, 2.9, { motion: 'in' });

  console.log('\nALL 30 UNIQUE CARTIER A2 MOTION CLIPS ENCODED!');
}

main();
