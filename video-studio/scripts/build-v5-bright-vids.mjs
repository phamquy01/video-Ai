#!/usr/bin/env node
/**
 * build-v5-bright-vids.mjs — Renders 13 bright, luminous, full-luminance 30fps 1080x1920 B-roll MP4s
 * (6 daylight editorial jadeite motion clips + 7 curated bright daytime live-action Mixkit clips)
 * into video-studio/public/jade-a2/v5_vids/ with ZERO heavy dark grading or black vignette.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(STUDIO_ROOT, 'public', 'jade-a2', 'v5_vids');
const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');

const ARTIFACT_DIR =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\0b33684c-359f-480f-88c3-4332ffba3197';
const BRIGHT_MIXKIT = path.join(ARTIFACT_DIR, 'scratch', 'a2_v5', 'mixkit_bright');
const V3_MIXKIT = path.join(ARTIFACT_DIR, 'scratch', 'a2_v3', 'mixkit_raw');

fs.mkdirSync(OUT_DIR, { recursive: true });

function runFfmpeg(args) {
  execFileSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
    stdio: 'inherit',
  });
}

function encodeBrightMotionFromImage({ src, out, durSec, zoomExpr, xExpr, yExpr }) {
  const frames = Math.round(durSec * 30);
  const vf = [
    'scale=1620:2880:force_original_aspect_ratio=increase:flags=lanczos',
    'crop=1620:2880',
    `zoompan=z='${zoomExpr}':x='${xExpr}':y='${yExpr}':d=${frames}:s=1080x1920:fps=30`,
    'eq=contrast=1.04:saturation=1.06:brightness=0.01',
    'format=yuv420p',
  ].join(',');

  runFfmpeg([
    '-i',
    src,
    '-vf',
    vf,
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '17',
    '-t',
    durSec.toFixed(2),
    path.join(OUT_DIR, out),
  ]);
  console.log(`  Encoded bright jade motion: ${out} (${durSec}s)`);
}

function encodeBrightLive({ src, out, ss = 0.4, dur = 6.0, grade = 'eq=contrast=1.04:saturation=1.06:brightness=0.01' }) {
  const vf = [
    'fps=30',
    'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos',
    'crop=1080:1920',
    grade,
    'format=yuv420p',
  ].join(',');

  runFfmpeg([
    '-ss',
    ss.toFixed(2),
    '-t',
    dur.toFixed(2),
    '-i',
    src,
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
    path.join(OUT_DIR, out),
  ]);
  console.log(`  Encoded bright live clip: ${out} (${dur}s)`);
}

console.log('1) Rendering 6 bright sunlit editorial Jadeite 30fps motion clips...');
encodeBrightMotionFromImage({
  src: path.join(ARTIFACT_DIR, 'bright_01_scholar_courtyard_1796095843943.jpg'),
  out: 'dyn_bright_scholar.mp4',
  durSec: 4.5,
  zoomExpr: '1.00+0.0020*on',
  xExpr: 'iw/2-(iw/zoom/2)+on*0.4',
  yExpr: 'ih*0.54-(ih/zoom/2)',
});

encodeBrightMotionFromImage({
  src: path.join(ARTIFACT_DIR, 'bright_02_wrist_jade_daylight_v2_1796095859758.jpg'),
  out: 'dyn_bright_wrist_daylight.mp4',
  durSec: 4.8,
  zoomExpr: '1.02+0.0020*on',
  xExpr: 'iw/2-(iw/zoom/2)-on*0.3',
  yExpr: 'ih*0.48-(ih/zoom/2)',
});

encodeBrightMotionFromImage({
  src: path.join(ARTIFACT_DIR, 'bright_03_carved_lucky_jade_1796095847956.jpg'),
  out: 'dyn_bright_carved_jade.mp4',
  durSec: 4.8,
  zoomExpr: '1.14-0.0016*on',
  xExpr: 'iw/2-(iw/zoom/2)',
  yExpr: 'ih*0.52-(ih/zoom/2)',
});

encodeBrightMotionFromImage({
  src: path.join(ARTIFACT_DIR, 'bright_04_talisman_hands_1796095873544.jpg'),
  out: 'dyn_bright_talisman_hands.mp4',
  durSec: 4.5,
  zoomExpr: '1.00+0.0022*on',
  xExpr: 'iw/2-(iw/zoom/2)+sin(on*0.03)*14',
  yExpr: 'ih*0.48-(ih/zoom/2)',
});

encodeBrightMotionFromImage({
  src: path.join(ARTIFACT_DIR, 'bright_05_glassy_jade_sunbeam_1796095851458.jpg'),
  out: 'dyn_bright_glassy_sunbeam.mp4',
  durSec: 5.0,
  zoomExpr: '1.00+0.0020*on',
  xExpr: 'iw/2-(iw/zoom/2)-on*0.35',
  yExpr: 'ih*0.50-(ih/zoom/2)',
});

encodeBrightMotionFromImage({
  src: path.join(ARTIFACT_DIR, 'bright_06_jade_vs_sparkle_light_1796095851089.jpg'),
  out: 'dyn_bright_jade_vs_sparkle.mp4',
  durSec: 5.0,
  zoomExpr: '1.12-0.0015*on',
  xExpr: 'iw/2-(iw/zoom/2)+on*0.3',
  yExpr: 'ih*0.52-(ih/zoom/2)',
});

console.log('2) Encoding 7 bright daytime live-action Mixkit clips...');
encodeBrightLive({
  src: path.join(BRIGHT_MIXKIT, 'lotus_12436.mp4'),
  out: 'live_bright_lotus_solo.mp4',
  ss: 0.4,
  dur: 6.0,
});
encodeBrightLive({
  src: path.join(BRIGHT_MIXKIT, 'lotus_20269.mp4'),
  out: 'live_bright_lotus_pond.mp4',
  ss: 0.4,
  dur: 6.0,
});
encodeBrightLive({
  src: path.join(BRIGHT_MIXKIT, 'waterfall_45315.mp4'),
  out: 'live_bright_waterfall_jade.mp4',
  ss: 0.4,
  dur: 6.0,
});
encodeBrightLive({
  src: path.join(BRIGHT_MIXKIT, 'sunlight_1709.mp4'),
  out: 'live_bright_sunlight_leaves.mp4',
  ss: 0.4,
  dur: 6.0,
});
encodeBrightLive({
  src: path.join(V3_MIXKIT, 'tea_9267.mp4'),
  out: 'live_bright_tea_pour.mp4',
  ss: 0.4,
  dur: 6.0,
});
encodeBrightLive({
  src: path.join(V3_MIXKIT, 'bamboo_20348.mp4'),
  out: 'live_bright_bamboo_sky.mp4',
  ss: 0.3,
  dur: 6.0,
  grade: 'eq=contrast=1.05:saturation=1.06:brightness=0.02',
});
encodeBrightLive({
  src: path.join(BRIGHT_MIXKIT, 'china_28611.mp4'),
  out: 'live_bright_china_palace.mp4',
  ss: 0.3,
  dur: 6.0,
});

console.log('=== ALL 13 BRIGHT v5 CLIPS READY ===');
