#!/usr/bin/env node
/**
 * prepare-jade-a2.mjs (v3 — Zero Diamonds, 9 Exact Lip-Synced HuyK Cuts from `huyk nói ok.mp4`,
 * 11 Curated Live-Action Oriental Mixkit Clips + 13 High-Motion Jadeite & 3-Star MP4s)
 *
 * Strictly sources user media ONLY from:
 *   - D:\K4\T11\30\A2 - sao hoa ngữ\voice.MP3 (107.363s)
 *   - D:\K4\T11\30\A2 - sao hoa ngữ\huyk nói ok.mp4 (34.520s, -an audio stripped)
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const PUBLIC_ROOT = path.join(STUDIO_ROOT, 'public');
const JADE_A2_PUBLIC = path.join(PUBLIC_ROOT, 'jade-a2');

const SCRATCH_ROOT =
  'C:\\Users\\dochu\\.gemini\\antigravity\\brain\\0b33684c-359f-480f-88c3-4332ffba3197\\scratch';
const SCRATCH_STARS = path.join(SCRATCH_ROOT, 'a2_stars');
const SCRATCH_MIXKIT = path.join(SCRATCH_ROOT, 'a2_v3', 'mixkit_raw');

const FFMPEG = path.join(STUDIO_ROOT, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');
const SRC_DIR = 'D:\\K4\\T11\\30\\A2 - sao hoa ngữ';
const SRC_VOICE = path.join(SRC_DIR, 'voice.MP3');
const SRC_HUYK_OK = path.join(SRC_DIR, 'huyk nói ok.mp4');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function safeRemove(targetPath) {
  if (fs.existsSync(targetPath)) {
    fs.rmSync(targetPath, { recursive: true, force: true });
  }
}

function runFfmpeg(args) {
  execFileSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
    stdio: 'inherit',
  });
}

function cleanupLegacyV1V2Assets() {
  // Remove old `huyk nói.mp4` derivatives and old diamond-based opener completely
  safeRemove(path.join(JADE_A2_PUBLIC, 'huyk_host_clean_30fps.mp4'));
  safeRemove(path.join(JADE_A2_PUBLIC, 'huyk_clips'));
  safeRemove(path.join(JADE_A2_PUBLIC, 'opening_vids'));
  console.log('  Cleaned up legacy huyk nói.mp4 clips and old diamond opening_vids.');
}

function sliceNineHuykOkSegments() {
  const clipsDir = path.join(JADE_A2_PUBLIC, 'huyk_ok');
  ensureDir(clipsDir);

  // Exact 9 lip-synced single-take intervals inside `huyk nói ok.mp4` verified via PCM cross-correlation
  // Using output-accurate `trim=start=...:end=...,setpts=PTS-STARTPTS` (ZERO keyframe seek drift!)
  const segments = [
    { name: 'huyk_ok_01.mp4', start: 0.02, end: 2.04 },   // -> voice 4.60s - 6.60s (f138..f198)
    { name: 'huyk_ok_02.mp4', start: 2.14, end: 3.73 },   // -> voice 10.67s - 12.23s (f320..f367)
    { name: 'huyk_ok_03.mp4', start: 3.82, end: 7.59 },   // -> voice 26.80s - 30.53s (f804..f916)
    { name: 'huyk_ok_04.mp4', start: 7.70, end: 10.07 },  // -> voice 36.40s - 38.73s (f1092..f1162)
    { name: 'huyk_ok_05.mp4', start: 10.17, end: 15.29 }, // -> voice 50.23s - 55.30s (f1507..f1659)
    { name: 'huyk_ok_06.mp4', start: 15.43, end: 20.29 }, // -> voice 70.80s - 75.63s (f2124..f2269)
    { name: 'huyk_ok_07.mp4', start: 20.47, end: 22.87 }, // -> voice 79.33s - 81.70s (f2380..f2451)
    { name: 'huyk_ok_08.mp4', start: 22.97, end: 26.76 }, // -> voice 86.93s - 90.67s (f2608..f2720)
    { name: 'huyk_ok_09.mp4', start: 27.033, end: 34.52 },// -> voice 99.90s - 107.37s (f2997..f3221)
  ];

  for (const seg of segments) {
    const out = path.join(clipsDir, seg.name);
    const vf = [
      `trim=start=${seg.start.toFixed(3)}:end=${seg.end.toFixed(3)}`,
      'setpts=PTS-STARTPTS',
      'fps=30:round=near',
      'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos',
      'crop=1080:1920',
      'format=yuv420p',
    ].join(',');

    runFfmpeg([
      '-i',
      SRC_HUYK_OK,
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
      out,
    ]);
    console.log(
      `  Sliced ${seg.name} [${seg.start.toFixed(3)}s .. ${seg.end.toFixed(3)}s] (${(seg.end - seg.start).toFixed(2)}s)`,
    );
  }
}

function buildCuratedLiveActionClips() {
  const outDir = path.join(JADE_A2_PUBLIC, 'v3_vids');
  ensureDir(outDir);

  // All 11 clips visually inspected via mixkit_qc_sheet.jpg: 0 diamonds, 0 watermarks/text!
  const liveSpecs = [
    {
      src: 'cn_20852.mp4',
      out: 'live_cn_teapot.mp4',
      ss: 0.5,
      dur: 6.5,
      grade: 'eq=contrast=1.08:saturation=1.08:brightness=-0.04,vignette=PI/4',
    },
    {
      src: 'tea_9369.mp4',
      out: 'live_tea_pour_noir.mp4',
      ss: 0.4,
      dur: 6.5,
      grade: 'eq=contrast=1.10:saturation=1.12:brightness=-0.03,vignette=PI/4',
    },
    {
      src: 'bamboo_20715.mp4',
      out: 'live_bamboo_emerald.mp4',
      ss: 0.5,
      dur: 6.5,
      grade: 'colorbalance=gs=0.06:rs=-0.03,eq=contrast=1.08:saturation=1.10:brightness=-0.06,vignette=PI/4',
    },
    {
      src: 'bamboo_20348.mp4',
      out: 'live_bamboo_ink.mp4',
      ss: 0.3,
      dur: 6.5,
      grade: 'eq=contrast=1.14:saturation=0.55:brightness=-0.18,vignette=PI/3.5',
    },
    {
      src: 'cn_36314.mp4',
      out: 'live_cn_pagoda_night.mp4',
      ss: 0.3,
      dur: 6.5,
      grade: 'eq=contrast=1.08:saturation=1.06:brightness=-0.06,vignette=PI/4',
    },
    {
      src: 'smoke_1968.mp4',
      out: 'live_incense_smoke.mp4',
      ss: 0.5,
      dur: 8.0,
      grade: 'colorbalance=gs=0.06:bs=0.02,eq=contrast=1.16:brightness=-0.04,vignette=PI/4',
    },
    {
      src: 'water_1164.mp4',
      out: 'live_water_ripples.mp4',
      ss: 0.5,
      dur: 8.0,
      grade: 'colorbalance=gs=0.09:bs=0.04:rs=-0.05,eq=contrast=1.12:saturation=1.08:brightness=-0.08,vignette=PI/4',
    },
    {
      src: 'water_51502.mp4',
      out: 'live_water_swirl.mp4',
      ss: 0.5,
      dur: 7.0,
      grade: 'colorbalance=gs=0.08:rs=-0.04,eq=contrast=1.12:saturation=1.05:brightness=-0.10,vignette=PI/4',
    },
    {
      src: 'candle_3458.mp4',
      out: 'live_candle_flame.mp4',
      ss: 0.5,
      dur: 7.0,
      grade: 'eq=contrast=1.10:saturation=1.12:brightness=-0.04,vignette=PI/4',
    },
    {
      src: 'craft_4175.mp4',
      out: 'live_artisan_craft.mp4',
      ss: 0.4,
      dur: 7.0,
      grade: 'eq=contrast=1.08:saturation=0.95:brightness=-0.08,vignette=PI/4',
    },
    {
      src: 'green_5039.mp4',
      out: 'live_forest_sunlight.mp4',
      ss: 0.4,
      dur: 6.5,
      grade: 'colorbalance=gs=0.06:rs=-0.02,eq=contrast=1.08:saturation=1.06:brightness=-0.08,vignette=PI/4',
    },
  ];

  for (const item of liveSpecs) {
    const inFile = path.join(SCRATCH_MIXKIT, item.src);
    const outFile = path.join(outDir, item.out);
    if (!fs.existsSync(inFile)) {
      throw new Error(`Missing curated Mixkit source: ${inFile}`);
    }
    const vf = [
      'fps=30',
      'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos',
      'crop=1080:1920',
      item.grade,
      'format=yuv420p',
    ].join(',');

    runFfmpeg([
      '-ss',
      item.ss.toFixed(2),
      '-t',
      item.dur.toFixed(2),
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
      '18',
      '-pix_fmt',
      'yuv420p',
      outFile,
    ]);
    console.log(`  Encoded live B-roll ${item.out} (${item.dur}s)`);
  }
}

function makeDynamicMotionClip({
  srcPhoto,
  preCropFilter,
  zoomExpr,
  xExpr,
  yExpr,
  durSec,
  outMp4,
  overlayAtmosphere,
  overlayOpacity = 0.22,
  extraGrade = 'eq=contrast=1.07:saturation=1.10:brightness=-0.02',
}) {
  const frames = Math.round(durSec * 30);
  const baseChain = [
    preCropFilter,
    'scale=1620:2880:force_original_aspect_ratio=increase:flags=lanczos',
    'crop=1620:2880',
    `zoompan=z='${zoomExpr}':x='${xExpr}':y='${yExpr}':d=${frames}:s=1080x1920:fps=30`,
    extraGrade,
    'vignette=PI/4.2',
  ]
    .filter(Boolean)
    .join(',');

  if (overlayAtmosphere && fs.existsSync(overlayAtmosphere)) {
    const fc = [
      `[0:v]${baseChain},format=rgba[base]`,
      `[1:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,trim=0:${durSec.toFixed(2)},setpts=PTS-STARTPTS,format=rgba[atm]`,
      `[base][atm]blend=all_mode=screen:all_opacity=${overlayOpacity},format=yuv420p[outv]`,
    ].join(';');

    runFfmpeg([
      '-i',
      srcPhoto,
      '-stream_loop',
      '-1',
      '-i',
      overlayAtmosphere,
      '-filter_complex',
      fc,
      '-map',
      '[outv]',
      '-an',
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '17',
      '-t',
      durSec.toFixed(2),
      outMp4,
    ]);
  } else {
    runFfmpeg([
      '-i',
      srcPhoto,
      '-vf',
      `${baseChain},format=yuv420p`,
      '-an',
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '17',
      '-t',
      durSec.toFixed(2),
      outMp4,
    ]);
  }
  console.log(`  Rendered dynamic motion clip ${path.basename(outMp4)} (${durSec}s)`);
}

function buildDynamicJadeAndStarClips() {
  const outDir = path.join(JADE_A2_PUBLIC, 'v3_vids');
  ensureDir(outDir);
  const imgDir = path.join(JADE_A2_PUBLIC, 'images');
  const smokeClip = path.join(outDir, 'live_incense_smoke.mp4');
  const candleClip = path.join(outDir, 'live_candle_flame.mp4');

  // 1. Imperial emerald-green jadeite necklace & earring suite — replaces diamond opener!
  makeDynamicMotionClip({
    srcPhoto: path.join(imgDir, '02_red_carpet_jade_suite.png'),
    zoomExpr: '1.02+0.0026*on',
    xExpr: 'iw/2-(iw/zoom/2)+sin(on*0.04)*24',
    yExpr: 'ih*0.48-(ih/zoom/2)',
    durSec: 4.5,
    outMp4: path.join(outDir, 'dyn_jade_suite_open.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.24,
    extraGrade: 'colorbalance=gs=0.05,eq=contrast=1.10:saturation=1.16:brightness=-0.01',
  });

  // 2. Oriental star jadeite hook macro — warm golden sheen & lush emerald movement
  makeDynamicMotionClip({
    srcPhoto: path.join(imgDir, '01_oriental_stars_jade_hook.png'),
    zoomExpr: '1.14-0.0018*on',
    xExpr: 'iw/2-(iw/zoom/2)-on*0.4',
    yExpr: 'ih*0.44-(ih/zoom/2)',
    durSec: 4.2,
    outMp4: path.join(outDir, 'dyn_jade_oriental_hook.mp4'),
    overlayAtmosphere: candleClip,
    overlayOpacity: 0.16,
  });

  // 3. Pham Bang Bang wearing emerald jadeite drop earrings — fast luxury push-in
  makeDynamicMotionClip({
    srcPhoto: path.join(SCRATCH_STARS, 'pbb_3213.jpg'),
    preCropFilter: 'crop=iw*0.72:ih:iw*0.14:0',
    zoomExpr: '1.00+0.0032*on',
    xExpr: 'iw/2-(iw/zoom/2)+sin(on*0.04)*20',
    yExpr: 'ih*0.36-(ih/zoom/2)',
    durSec: 3.5,
    outMp4: path.join(outDir, 'dyn_pbb_jade_01.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.15,
  });

  // 4. Pham Bang Bang red-carpet profile pan highlighting emerald jadeite earring
  makeDynamicMotionClip({
    srcPhoto: path.join(SCRATCH_STARS, 'pbb_3206.jpg'),
    preCropFilter: 'crop=iw*0.58:ih:iw*0.08:0',
    zoomExpr: '1.12-0.0015*on',
    xExpr: 'iw*0.44-(iw/zoom/2)+on*0.85',
    yExpr: 'ih*0.40-(ih/zoom/2)',
    durSec: 4.5,
    outMp4: path.join(outDir, 'dyn_pbb_jade_02.mp4'),
    overlayAtmosphere: candleClip,
    overlayOpacity: 0.14,
  });

  // 5. Luu Diec Phi dark evening gala — upward diagonal glide
  makeDynamicMotionClip({
    srcPhoto: path.join(SCRATCH_STARS, 'lyf_biff.jpg'),
    preCropFilter: 'crop=iw*0.78:ih:iw*0.18:0',
    zoomExpr: '1.02+0.0030*on',
    xExpr: 'iw*0.52-(iw/zoom/2)-on*0.45',
    yExpr: 'ih*0.44-(ih/zoom/2)-on*0.75',
    durSec: 3.0,
    outMp4: path.join(outDir, 'dyn_lyf_gala_01.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.14,
  });

  // 6. Luu Diec Phi white gown high-fashion gala — crisp dolly-in
  makeDynamicMotionClip({
    srcPhoto: path.join(SCRATCH_STARS, 'lyf_event.jpg'),
    preCropFilter: 'crop=iw*0.84:ih*0.88:iw*0.08:ih*0.04',
    zoomExpr: '1.04+0.0032*on',
    xExpr: 'iw*0.50-(iw/zoom/2)+on*0.35',
    yExpr: 'ih*0.34-(ih/zoom/2)',
    durSec: 3.0,
    outMp4: path.join(outDir, 'dyn_lyf_white_02.mp4'),
    extraGrade: 'eq=contrast=1.08:saturation=1.04:brightness=-0.04',
  });

  // 7. Duong Mich Cannes close-up solo crop — energetic zoom push
  makeDynamicMotionClip({
    srcPhoto: path.join(SCRATCH_STARS, 'ym_cannes2024.png'),
    preCropFilter: 'crop=iw*0.44:ih*0.68:iw*0.31:ih*0.26',
    zoomExpr: '1.00+0.0034*on',
    xExpr: 'iw*0.50-(iw/zoom/2)+on*0.40',
    yExpr: 'ih*0.40-(ih/zoom/2)',
    durSec: 3.0,
    outMp4: path.join(outDir, 'dyn_ym_cannes_01.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.14,
  });

  // 8. Duong Mich luminous profile portrait (zero text, verified clean)
  makeDynamicMotionClip({
    srcPhoto: path.join(SCRATCH_STARS, 'ym_hd03.png'),
    preCropFilter: 'crop=iw*0.86:ih*0.92:iw*0.12:ih*0.02',
    zoomExpr: '1.02+0.0032*on',
    xExpr: 'iw*0.50-(iw/zoom/2)-on*0.42',
    yExpr: 'ih*0.38-(ih/zoom/2)',
    durSec: 3.0,
    outMp4: path.join(outDir, 'dyn_ym_profile_02.mp4'),
    extraGrade: 'eq=contrast=1.08:saturation=1.05:brightness=-0.04',
  });

  // 9. Scholar Jade Bi Disk — slow crane reveal through moving incense mist
  makeDynamicMotionClip({
    srcPhoto: path.join(imgDir, '04_scholar_jade_virtue.png'),
    zoomExpr: '1.00+0.0024*on',
    xExpr: 'iw/2-(iw/zoom/2)+on*0.35',
    yExpr: 'ih*0.48-(ih/zoom/2)-on*0.25',
    durSec: 4.0,
    outMp4: path.join(outDir, 'dyn_scholar_jade_bi.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.28,
  });

  // 10. Translucent Jade in Mist — drifting ethereal parallax
  makeDynamicMotionClip({
    srcPhoto: path.join(imgDir, '05_translucent_jade_mist.png'),
    zoomExpr: '1.14-0.0020*on',
    xExpr: 'iw/2-(iw/zoom/2)-on*0.45',
    yExpr: 'ih*0.48-(ih/zoom/2)',
    durSec: 4.0,
    outMp4: path.join(outDir, 'dyn_jade_mist.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.30,
  });

  // 11. Woman's Wrist Wearing Translucent Emerald Jade Bangle by Warm Tea
  makeDynamicMotionClip({
    srcPhoto: path.join(imgDir, '06_woman_wrist_jade_tea.png'),
    zoomExpr: '1.02+0.0022*on',
    xExpr: 'iw/2-(iw/zoom/2)+on*0.30',
    yExpr: 'ih*0.50-(ih/zoom/2)',
    durSec: 4.5,
    outMp4: path.join(outDir, 'dyn_wrist_bangle_tea.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.24,
  });

  // 12. Carved Auspicious Feng Shui Jadeite Ruyi / Blessing Pendant
  makeDynamicMotionClip({
    srcPhoto: path.join(imgDir, '07_fengshui_carved_jade.png'),
    zoomExpr: '1.00+0.0022*on',
    xExpr: 'iw/2-(iw/zoom/2)-on*0.35',
    yExpr: 'ih*0.46-(ih/zoom/2)',
    durSec: 4.5,
    outMp4: path.join(outDir, 'dyn_carved_ruyi_jade.mp4'),
    overlayAtmosphere: smokeClip,
    overlayOpacity: 0.25,
  });

  // 13. Glassy Imperial Emerald Cabochon — specular light bloom motion
  makeDynamicMotionClip({
    srcPhoto: path.join(imgDir, '08_glassy_jadeite_cabochon_noir.png'),
    zoomExpr: '1.02+0.0024*on',
    xExpr: 'iw/2-(iw/zoom/2)',
    yExpr: 'ih*0.50-(ih/zoom/2)-on*0.30',
    durSec: 4.2,
    outMp4: path.join(outDir, 'dyn_glassy_cabochon.mp4'),
    overlayAtmosphere: candleClip,
    overlayOpacity: 0.20,
    extraGrade: 'colorbalance=gs=0.06,eq=contrast=1.10:saturation=1.14:brightness=-0.03',
  });
}

function buildMasterAudioMix() {
  const voiceWav = path.join(JADE_A2_PUBLIC, 'voice_master_48k.wav');
  const outMix = path.join(JADE_A2_PUBLIC, 'jade_a2_master_mix.wav');
  const sfxDir = path.join(JADE_A2_PUBLIC, 'sfx');

  if (!fs.existsSync(voiceWav)) {
    runFfmpeg(['-i', SRC_VOICE, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', voiceWav]);
  }

  // Subtle transition foley cues aligned to exact v4 audited voice.MP3 cut timestamps
  const cueDefs = [
    { file: 'obsidian/glass_tick.wav', sec: 0.90, volDb: -19 },
    { file: 'obsidian/glass_tick.wav', sec: 1.75, volDb: -18 },
    { file: 'obsidian/glass_tick.wav', sec: 2.95, volDb: -18 },
    { file: 'obsidian/glass_tick.wav', sec: 3.90, volDb: -18 },
    { file: 'obsidian/silky_whoosh.wav', sec: 4.60, volDb: -16 }, // HuyK #1
    { file: 'heritage/paper_archive.wav', sec: 6.60, volDb: -17 },
    { file: 'obsidian/silky_whoosh.wav', sec: 10.67, volDb: -16 }, // HuyK #2
    { file: 'obsidian/glass_tick.wav', sec: 12.23, volDb: -18 },
    { file: 'obsidian/silky_whoosh.wav', sec: 15.60, volDb: -17 }, // Act II
    { file: 'podcast/soft_chime.wav', sec: 19.15, volDb: -20 },
    { file: 'podcast/soft_chime.wav', sec: 21.00, volDb: -20 },
    { file: 'obsidian/silky_whoosh.wav', sec: 26.80, volDb: -17 }, // HuyK #3
    { file: 'podcast/soft_chime.wav', sec: 30.53, volDb: -19 },
    { file: 'podcast/soft_chime.wav', sec: 32.55, volDb: -19 },
    { file: 'obsidian/silky_whoosh.wav', sec: 36.40, volDb: -16 }, // HuyK #4
    { file: 'obsidian/glass_tick.wav', sec: 38.73, volDb: -18 },
    { file: 'obsidian/glass_tick.wav', sec: 42.80, volDb: -18 },
    { file: 'obsidian/node_ping.wav', sec: 46.10, volDb: -18 }, // Cầu tài lộc
    { file: 'obsidian/node_ping.wav', sec: 47.45, volDb: -18 }, // Gia đình êm ấm
    { file: 'obsidian/node_ping.wav', sec: 48.80, volDb: -18 }, // Sự nghiệp thuận lợi
    { file: 'obsidian/silky_whoosh.wav', sec: 50.23, volDb: -16 }, // HuyK #5
    { file: 'obsidian/glass_tick.wav', sec: 55.30, volDb: -18 },
    { file: 'heritage/paper_archive.wav', sec: 57.50, volDb: -17 }, // Phạm Băng Băng tuyên ngôn riêng
    { file: 'heritage/exposure_flash.wav', sec: 60.70, volDb: -17 }, // Act IV Thủy Tinh Chủng
    { file: 'heritage/water_drop.wav', sec: 64.95, volDb: -16 }, // Trong suốt đều màu phản quang
    { file: 'heritage/gold_shimmer.wav', sec: 67.65, volDb: -16 }, // Đẹp không cần giải thích
    { file: 'obsidian/silky_whoosh.wav', sec: 70.80, volDb: -16 }, // HuyK #6
    { file: 'heritage/paper_archive.wav', sec: 75.63, volDb: -17 }, // Đỉnh cao & thăng trầm
    { file: 'obsidian/silky_whoosh.wav', sec: 79.33, volDb: -16 }, // HuyK #7
    { file: 'heritage/water_drop.wav', sec: 81.70, volDb: -16 }, // Không gian tâm linh
    { file: 'heritage/gold_shimmer.wav', sec: 84.00, volDb: -17 }, // Tinh khiết may mắn cân bằng
    { file: 'obsidian/silky_whoosh.wav', sec: 86.93, volDb: -16 }, // HuyK #8
    { file: 'obsidian/glass_tick.wav', sec: 90.67, volDb: -18 }, // Sức hút riêng
    { file: 'obsidian/glass_tick.wav', sec: 93.60, volDb: -18 }, // So sánh độ lấp lánh vs chất ngọc
    { file: 'obsidian/silky_whoosh.wav', sec: 99.90, volDb: -16 }, // HuyK #9
    { file: 'heritage/gold_shimmer.wav', sec: 102.27, volDb: -17 }, // Fan cứng?
    { file: 'obsidian/glass_tick.wav', sec: 104.90, volDb: -18 }, // Comment
  ];

  const inputs = ['-i', voiceWav];
  const filters = [
    '[0:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=1.0[voice]',
  ];
  const labels = ['[voice]'];

  let idx = 1;
  for (const cue of cueDefs) {
    const absFile = path.join(sfxDir, cue.file);
    if (!fs.existsSync(absFile)) throw new Error(`Missing SFX: ${absFile}`);
    inputs.push('-i', absFile);
    const delayMs = Math.max(0, Math.round(cue.sec * 1000));
    const lbl = `sfx${idx}`;
    filters.push(
      `[${idx}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=${cue.volDb}dB,adelay=${delayMs}|${delayMs}[${lbl}]`,
    );
    labels.push(`[${lbl}]`);
    idx += 1;
  }

  filters.push(
    `${labels.join('')}amix=inputs=${labels.length}:duration=first:normalize=0,alimiter=limit=0.91:attack=5:release=50:level=disabled[outa]`,
  );

  runFfmpeg([
    ...inputs,
    '-filter_complex',
    filters.join(';'),
    '-map',
    '[outa]',
    '-t',
    '107.363',
    '-ar',
    '48000',
    '-ac',
    '2',
    '-c:a',
    'pcm_s16le',
    outMix,
  ]);
  console.log('=== MASTER AUDIO v3 READY ===');
}

function main() {
  ensureDir(JADE_A2_PUBLIC);
  const audioOnly = process.argv.includes('--audio-only');
  if (!audioOnly) {
    console.log('1) Cleaning up legacy v1/v2 clips (removing huyk nói.mp4 & diamond opener)...');
    cleanupLegacyV1V2Assets();

    console.log('2) Slicing 9 exact lip-synced segments from `huyk nói ok.mp4`...');
    sliceNineHuykOkSegments();

    console.log('3) Encoding 11 verified live-action Oriental & atmospheric Mixkit MP4s...');
    buildCuratedLiveActionClips();

    console.log('4) Rendering 13 high-motion Jadeite & 3-Star MP4 clips (with real moving atmosphere)...');
    buildDynamicJadeAndStarClips();
  }

  console.log('5) Rebuilding jade_a2_master_mix.wav (voice.MP3 + 37 audited cut micro-SFX)...');
  buildMasterAudioMix();
}

main();
