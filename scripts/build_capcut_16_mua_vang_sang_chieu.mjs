#!/usr/bin/env node
/**
 * Build CapCut Desktop v10.0.0 ("197.0.0") project: "16 - mua vàng sáng hay tối"
 *
 * Brand-New Anti-Reup Style: "IVORY & EMERALD EDITORIAL WEALTH BRIEFING"
 *  (Financial Times x Vogue Business x Monocle — 100% distinct from old brown-box/pill-karaoke video)
 *
 *  - Keeps ALL 6 HuyK talking-head windows (7 segments, exact single-pass frame-index trim, 0ms lip-sync,
 *    generous headroom, 100% ZERO old borders, clocks, or text overlays)
 *  - Replaces 100% of B-roll with 35 unique fresh 4K/1080p Pixabay/Mixkit + 1 bespoke AI Hanoi gold-shop clip
 *    (<= 1 use per source file across entire video, 2fps visually QC'd, cohesive warm editorial grade)
 *  - Alternates 4 distinct visual layouts:
 *      1) Warm Ivory Archival Magazine Front Page / Verdict Card (HuyK #1 & #5)
 *      2) Deep Emerald / Charcoal 50/50 & 30/70 Split-Screen with live companion B-roll (HuyK #2, #3, #4, #6a/b)
 *      3) Full-bleed bright cinema B-roll with subtle top/bottom readability scrim
 *      4) Dual-window vertical 50/50 split-screen (4 Vietnamese gold brands ledger)
 *  - Replaces old cartoon round clock with sleek horizontal 4-station Gold-Session Timeline Bar (5 states)
 *  - Brand-new Typography & Animation Style:
 *      UTM AmericanaB (refined editorial serif) + UTM AvoBold (tracked uppercase kicker) +
 *      UTM Swiss 721 Black Condensed (crisp numerals), animated via verified cached
 *      Trượt từ trái hiện ra / Mờ dâng hiện ra / Dòng chảy rực sáng / Trượt lên (ZERO bouncy pop/karaoke)
 *  - 65 clean native editable CapCut subtitles (UTM Bebas 5.0pt, ALL CAPS, #FFFFFF, black stroke 0.10, y=-0.60)
 *  - Official 5-layer HuyK Thumbnail on frames 0..1 (0..66,666 us) + draft_cover.jpg
 *  - Official HuyK Outro: E:/Outtro/0716 (1).mov (2.233s, volume 1.0) entered via "Kéo vào" + Whoosh SFX
 *  - Tasteful verified cached transitions ("Quét bóng", "Kết hợp", "Kéo vào") + subtle "Bell 03" & "Whoosh" SFX
 *  - Continuous original MP4 voice+BGM audio (0.0667..97.5667s, volume 0.94 so peak <= -0.5 dB, 0ms drift)
 */

import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const FFPROBE = 'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';

const PROJECT_DIR = 'D:/K4/T12/16/A2 - NÊn mua vÀNG sÁNG hay tÔi';
const ORIG_MP4 = `${PROJECT_DIR}/Nên mua vàng buổi sáng hay buổi chiều #K101 #c #a2 #huykvienchibao #aa #vang #trangsuc #xuhuong.mp4`;
const HUYK_DIR = `${PROJECT_DIR}/huyk_clean`;
const BROLL_DIR = `${PROJECT_DIR}/broll_clean`;
const GFX_DIR = `${PROJECT_DIR}/gfx`;
const THUMB_DIR = `${PROJECT_DIR}/thumb`;
const OUTRO_MOV = 'E:/Outtro/0716 (1).mov';
const HUYK_CUTOUT = 'E:/Ảnh THUM OK/3g89r8a6ehrmr0czkbes1d9r2r_preview_0.png';
const ORANGE_BAR = 'E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png';

const SCRATCH_ROOT = 'C:/Users/dochu/.gemini/antigravity/brain/f7a33b9b-84c4-4ba7-8c5b-01ee20d26a5f/scratch';
const SUBS_PATH = `${SCRATCH_ROOT}/subtitles_16_vang_sang_chieu.json`;
const OUT_DIR = `${SCRATCH_ROOT}/generated_16_vang_sang_chieu`;
fs.mkdirSync(OUT_DIR, { recursive: true });

// Exact IDs from CapCut draft "16 - mua vàng sáng hay tối"
const DRAFT_ID = '07487B2F-FC32-4a42-9691-4FE021BBD8C8';
const DRAFT_CONTENT_ID = '5A7E0473-041B-4b81-AA26-9CC104C11B25';
const DRAFT_NAME = '16 - mua vàng sáng hay tối';
const DRAFT_FOLD_PATH = `C:/Users/dochu/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft/${DRAFT_NAME}`;
const ORIG_LOCAL_MAT_ID = 'a84275c7-643d-4ce5-b89e-ffcd20cca9d9';
const ORIG_TM_CREATE = 1797411825806519;

// Verified fonts on disk
function reqFont(name) {
  const p = `C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/${name}`;
  if (!fs.existsSync(p)) throw new Error(`Missing font: ${p}`);
  return p;
}
const FONT_BEBAS = reqFont('UTM Bebas.ttf');
const FONT_AVO_BOLD = reqFont('UTM AvoBold.ttf');
const FONT_AMER_BOLD = reqFont('UTM AmericanaB.ttf');
const FONT_SWISS_BLACK = reqFont('UTM Swiss 721 Black Condensed.ttf');

// Verified locally cached CapCut effects (all paths confirmed on disk!)
const ANIMS = {
  slideLeft: {
    name: 'Trượt từ trái hiện ra',
    id: '7646372350715268373',
    resource_id: '7646372350715268373',
    third_resource_id: '0',
    duration: 433333,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7646372350715268373/c7b4fe8873ef1935753b6f9146490069',
  },
  fadeRise: {
    name: 'Mờ dâng hiện ra',
    id: '7629344963611872528',
    resource_id: '7629344963611872528',
    third_resource_id: '0',
    duration: 500000,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7629344963611872528/e890c356eb0cbe2263ea43d827b57fc1',
  },
  slideUp: {
    name: 'Trượt lên',
    id: '6763470111253729803',
    resource_id: '6763470111253729803',
    third_resource_id: '6763470111253729803',
    duration: 466666,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6763470111253729803/7369b47c2bd5267948b0422f69f686c0',
  },
  glowFlow: {
    name: 'Dòng chảy rực sáng',
    id: '7620773559870229773',
    resource_id: '7620773559870229773',
    third_resource_id: '0',
    duration: 700000,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7620773559870229773/819812b4245a370666bc6cab69eee25e',
  },
  slideIn: {
    name: 'Trượt vào',
    id: '7642258689478429970',
    resource_id: '7642258689478429970',
    third_resource_id: '0',
    duration: 466666,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7642258689478429970/b64b8f50e26f99fcc1d8a14e69855e36',
  },
  popIn: {
    name: 'Pop vào',
    id: '7646374105163287828',
    resource_id: '7646374105163287828',
    third_resource_id: '0',
    duration: 233333,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7646374105163287828/623f1b5e6ad1ccf4d5b0cc963646986d',
  },
};

const TRANS = {
  keoVao: {
    name: 'Kéo vào',
    effect_id: '6724226861666144779',
    resource_id: '6724226861666144779',
    third_resource_id: '6724226861666144779',
    category_id: '100000',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32',
  },
  quetBong: {
    name: 'Quét bóng',
    effect_id: '7534622590535503165',
    resource_id: '7534622590535503165',
    third_resource_id: '7534622590535503165',
    category_id: '100000',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7534622590535503165/ee101296855110b321385b0d16972f5f',
  },
  ketHop: {
    name: 'Kết hợp',
    effect_id: '6724845717472416269',
    resource_id: '6724845717472416269',
    third_resource_id: '6724845717472416269',
    category_id: '100000',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724845717472416269/7b53f4c008c4c684fccf8c7d4d46cc92',
  },
};

const TACH_MASK = {
  name: 'Tách',
  resource_id: '7374020197990011409',
  path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/1068046536/4c6a0ef5de6a844342d40330e00c59eb',
};

const SFX = {
  whoosh: {
    name: 'WhooshCartoon CTE02_88.2',
    effect_id: '7571292748121573385',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/3f571711043595f7100c74eb6c88ab39.mp3',
    durUs: 533333,
  },
  bell: {
    name: 'Bell 03',
    effect_id: '7529761299069470729',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/3a5d57413fa52f23c5ec8aa1f9be711a.mp3',
    durUs: 1200000,
  },
};

for (const obj of [...Object.values(ANIMS), ...Object.values(TRANS), TACH_MASK, ...Object.values(SFX)]) {
  if (!fs.existsSync(obj.path)) throw new Error(`Missing cached CapCut asset: ${obj.path}`);
}

// Deterministic UUIDs
const SEED = 'capcut-16-mua-vang-sang-chieu-ivory-emerald-v1';
let uCnt = 0;
function nextUuid() {
  uCnt += 1;
  const h = crypto.createHash('sha256').update(`${SEED}:u:${uCnt}`).digest('hex');
  return `${h.slice(0, 8).toUpperCase()}-${h.slice(8, 12).toUpperCase()}-4${h.slice(13, 16).toLowerCase()}-8${h.slice(17, 20).toUpperCase()}-${h.slice(20, 32).toUpperCase()}`;
}
let mCnt = 0;
function nextMetaId() {
  mCnt += 1;
  const h = crypto.createHash('sha256').update(`${SEED}:m:${mCnt}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
}
const md5Hex = (s) => crypto.createHash('md5').update(String(s)).digest('hex');
function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return [parseInt(c.slice(0, 2), 16) / 255, parseInt(c.slice(2, 4), 16) / 255, parseInt(c.slice(4, 6), 16) / 255];
}
// Exact 30fps grid conversion (integer microseconds)
const fToUs = (frame) => Math.round((frame * 1_000_000) / 30);
const secToUs = (sec) => fToUs(Math.round(sec * 30));

// Media prober
const probeCache = new Map();
function probeMedia(filePath) {
  if (probeCache.has(filePath)) return probeCache.get(filePath);
  if (!fs.existsSync(filePath)) throw new Error(`Missing media file: ${filePath}`);
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const isImage = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
  const j = JSON.parse(execFileSync(FFPROBE, ['-v', 'error', '-show_entries', 'stream=codec_type,width,height,duration:format=duration', '-of', 'json', filePath], { encoding: 'utf8' }));
  const v = (j.streams || []).find((s) => s.codec_type === 'video');
  const a = (j.streams || []).find((s) => s.codec_type === 'audio');
  const durUs = isImage ? 10800000000 : Math.floor(parseFloat(j.format?.duration || v?.duration || '0') * 1_000_000);
  const info = {
    path: filePath.replace(/\\/g, '/'),
    name: path.basename(filePath),
    type: isImage ? 'photo' : 'video',
    width: v?.width || 1080,
    height: v?.height || 1920,
    hasAudio: Boolean(a),
    durUs,
    size: stat.size,
  };
  probeCache.set(filePath, info);
  return info;
}

// =========================================================================
// 1. TIMELINE PLAN (exact 30fps frame-indexed, 1:1 with source MP4 audio!)
// =========================================================================
// Frames 0..1 (0..66,667 us): Official 5-layer HuyK Thumbnail
// Frames 2..2927 (66,667..97,566,667 us): Body (36 contiguous Track 0 clips!)
// Frames 2927..2994 (97,566,667..99,800,000 us): Official HuyK Outro (0716 (1).mov)
const THUMB_FRAMES = 2;
const THUMB_DUR_US = fToUs(THUMB_FRAMES); // 66667
const BODY_END_FRAME = 2927;
const BODY_END_US = fToUs(BODY_END_FRAME); // 97566667

// Track 0 main segments: exact [startFrame, endFrame)
const TRACK0_PLAN = [
  // HUYK #1 (f2..f144, 4.733s) — framed inside Warm Ivory Magazine Cover (hole 840x840 y=620..1460, center 1040 -> ty=-0.0833)
  { kind: 'huyk', file: `${HUYK_DIR}/huyk_01.mp4`, f0: 2, f1: 144, scale: 0.80, ty: -0.0833, transOut: ['quetBong', 333333], whoosh: 0.16 },

  // GAP 1 (f144..f1125 = 32.700s, 15 unique cuts)
  { kind: 'broll', file: `${BROLL_DIR}/b01_vn_shop.mp4`,     f0: 144,  f1: 216 },  // 4.80..7.20
  { kind: 'broll', file: `${BROLL_DIR}/b02_sunrise.mp4`,     f0: 216,  f1: 273 },  // 7.20..9.10
  { kind: 'broll', file: `${BROLL_DIR}/b03_gold_stack.mp4`,  f0: 273,  f1: 342 },  // 9.10..11.40
  { kind: 'broll', file: `${BROLL_DIR}/b04_boutique.mp4`,    f0: 342,  f1: 420 },  // 11.40..14.00 (duo split bottom s06!)
  { kind: 'broll', file: `${BROLL_DIR}/b05_gold_rows.mp4`,   f0: 420,  f1: 486 },  // 14.00..16.20 (duo split bottom s06!)
  { kind: 'broll', file: `${BROLL_DIR}/b06_clock_gold.mp4`,  f0: 486,  f1: 564, transOut: ['ketHop', 300000] },  // 16.20..18.80
  { kind: 'broll', file: `${BROLL_DIR}/b07_gold_macro.mp4`,  f0: 564,  f1: 618 },  // 18.80..20.60
  { kind: 'broll', file: `${BROLL_DIR}/b08_world_globe.mp4`, f0: 618,  f1: 684 },  // 20.60..22.80
  { kind: 'broll', file: `${BROLL_DIR}/b09_banknotes.mp4`,   f0: 684,  f1: 738, transOut: ['quetBong', 300000] },  // 22.80..24.60
  { kind: 'broll', file: `${BROLL_DIR}/b10_alarm_clock.mp4`, f0: 738,  f1: 816 },  // 24.60..27.20
  { kind: 'broll', file: `${BROLL_DIR}/b11_chart_blue.mp4`,  f0: 816,  f1: 888 },  // 27.20..29.60
  { kind: 'broll', file: `${BROLL_DIR}/b12_calculator.mp4`,  f0: 888,  f1: 948 },  // 29.60..31.60
  { kind: 'broll', file: `${BROLL_DIR}/b13_vault_door.mp4`,  f0: 948,  f1: 1014 }, // 31.60..33.80
  { kind: 'broll', file: `${BROLL_DIR}/b14_count_cash1.mp4`, f0: 1014, f1: 1068 }, // 33.80..35.60
  { kind: 'broll', file: `${BROLL_DIR}/b15_count_cash2.mp4`, f0: 1068, f1: 1125, transOut: ['quetBong', 333333], whoosh: 0.16 }, // 35.60..37.50

  // HUYK #2 (f1125..f1273, 4.933s) — bottom half y=800..1490 (center 1145 -> ty=-0.16 so eyes sit high!)
  { kind: 'huyk', file: `${HUYK_DIR}/huyk_02.mp4`, f0: 1125, f1: 1273, scale: 1.0, ty: -0.155, transOut: ['ketHop', 300000] },

  // GAP 2 (f1273..f1588 = 10.500s, 4 unique cuts) — MỐC 1: 10:00 - 11:00
  { kind: 'broll', file: `${BROLL_DIR}/b16_clock_blue.mp4`,  f0: 1273, f1: 1350 }, // 42.43..45.00
  { kind: 'broll', file: `${BROLL_DIR}/b17_watch_gears.mp4`, f0: 1350, f1: 1428 }, // 45.00..47.60
  { kind: 'broll', file: `${BROLL_DIR}/b18_saigon_vn.mp4`,   f0: 1428, f1: 1506 }, // 47.60..50.20
  { kind: 'broll', file: `${BROLL_DIR}/b19_chart_green.mp4`, f0: 1506, f1: 1588, transOut: ['quetBong', 300000], whoosh: 0.16 }, // 50.20..52.93

  // HUYK #3 (f1588..f1629, 1.367s) — upper strip y=255..780 (huyk_03 is 1080x658; bottom at 782 -> center 453 -> ty=+0.528)
  { kind: 'huyk', file: `${HUYK_DIR}/huyk_03.mp4`, f0: 1588, f1: 1629, scale: 1.0, ty: 0.528 },

  // GAP 3 (f1629..f1981 = 11.733s, 5 unique cuts) — MỐC 2: 14:00 - 15:00 EU Session
  { kind: 'broll', file: `${BROLL_DIR}/b20_bigben_sky.mp4`,   f0: 1629, f1: 1698 }, // 54.30..56.60
  { kind: 'broll', file: `${BROLL_DIR}/b21_ticker_dark.mp4`,  f0: 1698, f1: 1767 }, // 56.60..58.90
  { kind: 'broll', file: `${BROLL_DIR}/b22_london_eu.mp4`,    f0: 1767, f1: 1839 }, // 58.90..61.30
  { kind: 'broll', file: `${BROLL_DIR}/b23_chart_red.mp4`,    f0: 1839, f1: 1911 }, // 61.30..63.70
  { kind: 'broll', file: `${BROLL_DIR}/b24_pocket_watch.mp4`, f0: 1911, f1: 1981, transOut: ['ketHop', 300000] }, // 63.70..66.03

  // HUYK #4 (f1981..f2094, 3.767s) — bottom half y=780..1485 (center 1132 -> ty=-0.16)
  { kind: 'huyk', file: `${HUYK_DIR}/huyk_04.mp4`, f0: 1981, f1: 2094, scale: 1.0, ty: -0.160 },

  // GAP 4 (f2094..f2238 = 4.800s, 2 unique cuts)
  { kind: 'broll', file: `${BROLL_DIR}/b25_gold_coins.mp4`,  f0: 2094, f1: 2166 }, // 69.80..72.20
  { kind: 'broll', file: `${BROLL_DIR}/b26_bank_towers.mp4`, f0: 2166, f1: 2238, transOut: ['quetBong', 333333], whoosh: 0.16 }, // 72.20..74.60

  // HUYK #5 (f2238..f2394, 5.200s) — Ivory Verdict hole y=620..1385 (center 1002.5 -> ty=-0.0443)
  { kind: 'huyk', file: `${HUYK_DIR}/huyk_05a.mp4`, f0: 2238, f1: 2394, scale: 0.96, ty: -0.0443, transOut: ['ketHop', 300000] },

  // GAP 5 (f2394..f2590 = 6.533s, 3 unique cuts)
  { kind: 'broll', file: `${BROLL_DIR}/b27_gold_rings.mp4`, f0: 2394, f1: 2460 }, // 79.80..82.00
  { kind: 'broll', file: `${BROLL_DIR}/b28_gold_100g.mp4`,  f0: 2460, f1: 2526 }, // 82.00..84.20
  { kind: 'broll', file: `${BROLL_DIR}/b29_vault_safe.mp4`, f0: 2526, f1: 2590, transOut: ['quetBong', 300000] }, // 84.20..86.33

  // HUYK #6a (f2590..f2796, 6.867s) — Disclaimer split: hole y=690..1460 (center 1075 -> ty=-0.10)
  { kind: 'huyk', file: `${HUYK_DIR}/huyk_06a.mp4`, f0: 2590, f1: 2796, scale: 1.0, ty: -0.100 },
  // HUYK #6b (f2796..f2927, 4.367s) — CTA split: hole y=500..1380 (center 940 -> ty=+0.02, subtle closer scale 1.06!)
  { kind: 'huyk', file: `${HUYK_DIR}/huyk_06b.mp4`, f0: 2796, f1: 2927, scale: 1.06, ty: 0.020, transOut: ['keoVao', 433333], whoosh: 0.22 },
];

// Track 1: Split-Screen Companion B-roll (exact pre-sized heights — ZERO masks needed!)
const SPLIT_COMPANIONS = [
  // Duo split bottom half (1080x960 at y=960..1920, center 1440 -> ty=-0.50) during 4 Vietnamese gold brands
  { file: `${BROLL_DIR}/s06_rings_duo.mp4`,    f0: 342,  f1: 486,  ty: -0.500000, desc: 'duo_4brands_rings' },
  // HuyK #2 top half (1080x800 at y=0..800, center 400 -> ty=+0.583333)
  { file: `${BROLL_DIR}/s01_h2_goldbar.mp4`,   f0: 1125, f1: 1273, ty:  0.583333, desc: 'split_h2_goldbar' },
  // HuyK #3 bottom half (1080x966 at y=954..1920, center 1437 -> ty=-0.496875)
  { file: `${BROLL_DIR}/s02_h3_hourglass.mp4`, f0: 1588, f1: 1629, ty: -0.496875, desc: 'split_h3_hourglass' },
  // HuyK #4 top half (1080x780 at y=0..780, center 390 -> ty=+0.593750)
  { file: `${BROLL_DIR}/s03_h4_skeleton.mp4`,  f0: 1981, f1: 2094, ty:  0.593750, desc: 'split_h4_skeleton' },
  // HuyK #6a top strip (1080x560 at y=0..560, center 280 -> ty=+0.708333)
  { file: `${BROLL_DIR}/s04_h6a_coins.mp4`,    f0: 2590, f1: 2796, ty:  0.708333, desc: 'split_h6a_coins' },
  // HuyK #6b top strip (1080x500 at y=0..500, center 250 -> ty=+0.739583)
  { file: `${BROLL_DIR}/s05_h6b_woodgold.mp4`, f0: 2796, f1: 2927, ty:  0.739583, desc: 'split_h6b_woodgold' },
];

// Track 2: Full-canvas 1080x1920 RGBA Editorial Frames & Scrims (contiguous across entire body f2..f2927!)
const FRAME_OVERLAYS = [
  { file: `${GFX_DIR}/frame_h1_ivory_cover.png`,      f0: 2,    f1: 144 },
  { file: `${GFX_DIR}/scrim_broll.png`,               f0: 144,  f1: 1125 },
  { file: `${GFX_DIR}/frame_h2_split_emerald.png`,    f0: 1125, f1: 1273 },
  { file: `${GFX_DIR}/scrim_broll.png`,               f0: 1273, f1: 1588 },
  { file: `${GFX_DIR}/frame_h3_pivot_terracotta.png`, f0: 1588, f1: 1629 },
  { file: `${GFX_DIR}/scrim_broll.png`,               f0: 1629, f1: 1981 },
  { file: `${GFX_DIR}/frame_h4_split_charcoal.png`,   f0: 1981, f1: 2094 },
  { file: `${GFX_DIR}/scrim_broll.png`,               f0: 2094, f1: 2238 },
  { file: `${GFX_DIR}/frame_h5_ivory_verdict.png`,    f0: 2238, f1: 2394 },
  { file: `${GFX_DIR}/scrim_broll.png`,               f0: 2394, f1: 2590 },
  { file: `${GFX_DIR}/frame_h6a_disclaimer.png`,      f0: 2590, f1: 2796 },
  { file: `${GFX_DIR}/frame_h6b_cta.png`,             f0: 2796, f1: 2927 },
];

// Track 3: Sleek Horizontal Gold-Session Timeline Bar (replaces old giant cartoon clock!)
const TIMELINE_BARS = [
  { file: `${GFX_DIR}/bar_t1_morning.png`, f0: 144,  f1: 342 },   // 4.8..11.4s
  { file: `${GFX_DIR}/bar_t2_update.png`,  f0: 342,  f1: 738 },   // 11.4..24.6s
  { file: `${GFX_DIR}/bar_t3_pre9.png`,    f0: 738,  f1: 1273 },  // 24.6..42.43s
  { file: `${GFX_DIR}/bar_t4_golden.png`,  f0: 1273, f1: 1588 },  // 42.43..52.93s
  { file: `${GFX_DIR}/bar_t5_eu.png`,      f0: 1629, f1: 2238 },  // 54.30..74.60s
  { file: `${GFX_DIR}/bar_t4_golden.png`,  f0: 2394, f1: 2590 },  // 79.80..86.33s
];

// Track 5: Editorial Left-Accent Card Backdrops + Progressive 4-Brand SFX-Synced Ledger (s0..s5)
const CARD_OVERLAYS = [
  { file: `${GFX_DIR}/card_bg_ivory.png`,   f0: 147,  f1: 267 },  // 4.90..8.90 Thói quen mở cửa
  // Progressive 4-Brand Ledger synced to exact baked-in SFX pop frames (f366, f394, f422, f442)!
  { file: `${GFX_DIR}/card_4b_s0.png`,      f0: 342,  f1: 364 },  // 11.40..12.13 Shell opens ("các tiệm vàng như...")
  { file: `${GFX_DIR}/card_4b_s1.png`,      f0: 364,  f1: 392 },  // 12.13..13.07 POP #1 -> 01 Bảo Tín Minh Châu (SFX f366)
  { file: `${GFX_DIR}/card_4b_s2.png`,      f0: 392,  f1: 420 },  // 13.07..14.00 POP #2 -> 02 Bảo Tín Mạnh Hải (SFX f394)
  { file: `${GFX_DIR}/card_4b_s3.png`,      f0: 420,  f1: 440 },  // 14.00..14.67 POP #3 -> 03 Mi Hồng (SFX f422)
  { file: `${GFX_DIR}/card_4b_s4.png`,      f0: 440,  f1: 476 },  // 14.67..15.87 POP #4 -> 04 Ngọc Thẩm (SFX f442)
  { file: `${GFX_DIR}/card_4b_s5.png`,      f0: 476,  f1: 514 },  // 15.87..17.13 All 4 settled crisp Ivory + checkmarks
  { file: `${GFX_DIR}/card_bg_ivory.png`,   f0: 516,  f1: 564 },  // 17.20..18.80 09:00 - 09:30 (snaps on original pop f517!)
  { file: `${GFX_DIR}/card_bg_emerald.png`, f0: 620,  f1: 736 },  // 20.67..24.53 Vì sao phải đợi (2 progressive beats f652 & f698!)
  { file: `${GFX_DIR}/card_bg_amber.png`,   f0: 741,  f1: 924 },  // 24.70..30.80 Trước 09:00: giá cũ / tự tính
  { file: `${GFX_DIR}/card_bg_crimson.png`, f0: 1005, f1: 1120 }, // 33.50..37.33 Cảnh báo -> Dễ bị mua đắt (snap f1078!)
  { file: `${GFX_DIR}/card_bg_ivory.png`,   f0: 1128, f1: 1270 }, // 37.60..42.33 2 mốc giờ quan trọng (over HuyK #2 top!)
  { file: `${GFX_DIR}/card_bg_emerald.png`, f0: 1320, f1: 1580 }, // 44.00..52.67 Mốc 1: 10:00 - 11:00 (snap f1344!)
  { file: `${GFX_DIR}/card_bg_crimson.png`, f0: 1630, f1: 1974 }, // 54.33..65.80 Mốc 2: 14:00 - 15:00 (snap f1631!)
  { file: `${GFX_DIR}/card_bg_crimson.png`, f0: 1986, f1: 2091 }, // 66.20..69.70 Lưu ý không lướt sóng (over HuyK #4 top!)
  { file: `${GFX_DIR}/card_bg_amber.png`,   f0: 2098, f1: 2232 }, // 69.93..74.40 Cú giật -> Rất dễ bị mua hớ (snap f2156!)
  { file: `${GFX_DIR}/card_bg_emerald.png`, f0: 2400, f1: 2584 }, // 80.00..86.13 Chỉ mua khi giá đã tĩnh
];

// Progressive 4-Brand Native Animated Text Rows (centered tx=0 inside 1000px row, between left 01..04 badge & right check/diamond!)
// Row centers inside card_4b (top 446 + border 3 + pad 22 + hdr 44 + gap 18 = 533):
//   Row 1: 572 (ty=+0.40417), Row 2: 662 (ty=+0.31042), Row 3: 752 (ty=+0.21667), Row 4: 842 (ty=+0.12292)
const BRAND_ROWS = [
  { text: 'BẢO TÍN MINH CHÂU', fActive0: 364, fActive1: 392, fEnd: 514, ty: 0.40417 },
  { text: 'BẢO TÍN MẠNH HẢI',  fActive0: 392, fActive1: 420, fEnd: 514, ty: 0.31042 },
  { text: 'MI HỒNG',           fActive0: 420, fActive1: 440, fEnd: 514, ty: 0.21667 },
  { text: 'NGỌC THẨM',         fActive0: 440, fActive1: 476, fEnd: 514, ty: 0.12292 },
];

// Native Animated CapCut Editorial Headlines (LARGER & TIKTOK-SAFE!)
// Card backdrop is y=446..726, width=1000px centered (tx=0.0):
//   Kicker py=524 (ty=+0.454, 5.2-5.4pt), Headline py=636 (ty=+0.338, 9.2-12.8pt)
// HUYK #1 & #5 Ivory covers have masthead at y=240..294, hole starting y=620:
//   Kicker py=388 (ty=+0.596, 5.0-5.2pt), Headline py=508 (ty=+0.471, 11.4-13.0pt)
const HEADLINES = [
  // HUYK #1 Ivory Front Page
  { f0: 4, f1: 62, tx: 0.0, ky: 0.596, hy: 0.471,
    kicker: 'CÂU HỎI TRIỆU NGƯỜI MUA VÀNG', kColor: '#8C6A22', kSize: 4.9, kAnim: 'slideLeft',
    head: 'SÁNG HAY CHIỀU?', hColor: '#0F3D2E', hSize: 12.2, hFont: 'serif', hAnim: 'fadeRise' },
  { f0: 63, f1: 142, tx: 0.0, ky: 0.596, hy: 0.471,
    kicker: 'NHÀ VÀNG VIỆT NAM', kColor: '#9E2229', kSize: 4.9, kAnim: 'slideLeft',
    head: 'CẬP NHẬT LÚC NÀO?', hColor: '#0F3D2E', hSize: 11.2, hFont: 'serif', hAnim: 'slideUp' },

  // Over card_bg_* (tx=0.0, TikTok-safe y=446..726)
  { f0: 148, f1: 266, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'THÓI QUEN PHỔ BIẾN', kColor: '#8C6A22', kSize: 5.2, kAnim: 'slideLeft',
    head: 'MUA LÚC MỞ CỬA', hColor: '#0F3D2E', hSize: 11.2, hFont: 'serif', hAnim: 'fadeRise' },

  // Exact pop on f517 (17.23s)
  { f0: 516, f1: 563, tx: 0.0, ky: 0.454, hy: 0.335, stagger: 0,
    kicker: 'GIỜ NIÊM YẾT GIÁ MỚI', kColor: '#8C6A22', kSize: 5.2, kAnim: 'slideLeft',
    head: '09:00 - 09:30 SÁNG', hColor: '#0F3D2E', hSize: 12.2, hFont: 'cond', hAnim: 'popIn' },

  // 2 progressive reason beats matching exact original SFX pops (f654 & f699)!
  { f0: 621, f1: 652, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'LÝ DO THỰC SỰ', kColor: '#E8C15A', kSize: 5.2, kAnim: 'slideLeft',
    head: 'VÌ SAO PHẢI ĐỢI?', hColor: '#FAF7F0', hSize: 11.2, hFont: 'serif', hAnim: 'fadeRise' },
  { f0: 653, f1: 697, tx: 0.0, ky: 0.454, hy: 0.338, stagger: 0,
    kicker: 'YẾU TỐ 01  |  THẾ GIỚI', kColor: '#5EEAD4', kSize: 5.2, kAnim: 'slideLeft',
    head: 'GIÁ THẾ GIỚI ỔN ĐỊNH', hColor: '#FFFFFF', hSize: 8.8, hFont: 'serif', hAnim: 'popIn' },
  { f0: 698, f1: 735, tx: 0.0, ky: 0.454, hy: 0.338, stagger: 0,
    kicker: 'YẾU TỐ 02  |  NGÂN HÀNG', kColor: '#F3D37A', kSize: 5.2, kAnim: 'slideLeft',
    head: 'CÔNG BỐ TỶ GIÁ MỚI', hColor: '#FFFFFF', hSize: 9.0, hFont: 'serif', hAnim: 'popIn' },

  { f0: 742, f1: 923, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'TRƯỚC 09:00 SÁNG', kColor: '#F3B65B', kSize: 5.2, kAnim: 'slideLeft',
    head: 'GIÁ CŨ HOẶC TỰ TÍNH', hColor: '#FFFFFF', hSize: 9.0, hFont: 'serif', hAnim: 'fadeRise' },

  // Build-up + exact stamp pop "DỄ BỊ MUA ĐẮT!" on f1078
  { f0: 1006, f1: 1077, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'MUA TRƯỚC 09:00 SÁNG', kColor: '#F69A9A', kSize: 5.2, kAnim: 'slideLeft',
    head: 'AN TOÀN CHO TIỆM', hColor: '#FFFFFF', hSize: 10.6, hFont: 'serif', hAnim: 'slideUp' },
  { f0: 1078, f1: 1119, tx: 0.0, ky: 0.454, hy: 0.335, stagger: 0,
    kicker: 'CẢNH BÁO NGƯỜI MUA', kColor: '#FDE68A', kSize: 5.2, kAnim: 'slideLeft',
    head: 'DỄ BỊ MUA ĐẮT!', hColor: '#FFFFFF', hSize: 12.8, hFont: 'cond', hAnim: 'popIn' },

  // Over HuyK #2 top half
  { f0: 1129, f1: 1269, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'GHI NHỚ CÙNG HUYK', kColor: '#0F6B46', kSize: 5.2, kAnim: 'slideLeft',
    head: '2 MỐC GIỜ QUAN TRỌNG', hColor: '#0F3D2E', hSize: 8.6, hFont: 'serif', hAnim: 'fadeRise' },

  // MỐC 1: 10:00 - 11:00 (exact snap on f1344)
  { f0: 1321, f1: 1343, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'MỐC 01  |  BUỔI SÁNG', kColor: '#5EEAD4', kSize: 5.2, kAnim: 'slideLeft',
    head: 'KHUNG GIỜ KHUYÊN MUA', hColor: '#FAF7F0', hSize: 8.6, hFont: 'serif', hAnim: 'fadeRise' },
  { f0: 1344, f1: 1579, tx: 0.0, ky: 0.454, hy: 0.334, stagger: 0,
    kicker: 'MỐC 01  |  KHUYÊN MUA', kColor: '#5EEAD4', kSize: 5.2, kAnim: 'slideLeft',
    head: '10:00 - 11:00 SÁNG', hColor: '#F3D37A', hSize: 12.4, hFont: 'cond', hAnim: 'popIn', bell: 0.14 },

  // MỐC 2: 14:00 - 15:00 (exact snap on f1630)
  { f0: 1630, f1: 1818, tx: 0.0, ky: 0.454, hy: 0.334, stagger: 0,
    kicker: 'MỐC 02  |  PHIÊN CHÂU ÂU', kColor: '#F8A5A5', kSize: 5.2, kAnim: 'slideLeft',
    head: '14:00 - 15:00 CHIỀU', hColor: '#FFFFFF', hSize: 12.4, hFont: 'cond', hAnim: 'popIn', bell: 0.14 },
  { f0: 1820, f1: 1973, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'THỊ TRƯỜNG NHẠY CẢM', kColor: '#F8A5A5', kSize: 5.2, kAnim: 'slideLeft',
    head: 'GIÁ NHẢY MÚA LIÊN TỤC', hColor: '#FDE68A', hSize: 8.6, hFont: 'serif', hAnim: 'slideUp' },

  // Over HuyK #4 top half
  { f0: 1987, f1: 2090, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'LƯU Ý QUAN TRỌNG', kColor: '#F8A5A5', kSize: 5.2, kAnim: 'slideLeft',
    head: 'KHÔNG NÊN LƯỚT SÓNG', hColor: '#FFFFFF', hSize: 8.6, hFont: 'serif', hAnim: 'fadeRise' },

  // Build-up + exact stamp pop "RẤT DỄ BỊ MUA HỚ!" on f2156
  { f0: 2099, f1: 2155, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'BIẾN ĐỘNG BẤT NGỜ', kColor: '#F3B65B', kSize: 5.2, kAnim: 'slideLeft',
    head: 'RỦI RO PHIÊN CHIỀU', hColor: '#FFFFFF', hSize: 10.2, hFont: 'serif', hAnim: 'fadeRise' },
  { f0: 2156, f1: 2231, tx: 0.0, ky: 0.454, hy: 0.335, stagger: 0,
    kicker: 'CẢNH BÁO NGƯỜI MUA', kColor: '#FDE68A', kSize: 5.2, kAnim: 'slideLeft',
    head: 'RẤT DỄ BỊ MUA HỚ!', hColor: '#FFFFFF', hSize: 12.2, hFont: 'cond', hAnim: 'popIn' },

  // HUYK #5 Ivory Verdict
  { f0: 2240, f1: 2392, tx: 0.0, ky: 0.596, hy: 0.471,
    kicker: 'KHUNG GIỜ ĐẸP NHẤT TRONG NGÀY', kColor: '#0F6B46', kSize: 4.8, kAnim: 'slideLeft',
    head: '10:00 - 11:00 SÁNG', hColor: '#0F3D2E', hSize: 12.8, hFont: 'cond', hAnim: 'glowFlow', bell: 0.14 },

  // Gap 5 Principle
  { f0: 2401, f1: 2583, tx: 0.0, ky: 0.454, hy: 0.338,
    kicker: 'NGUYÊN TẮC BẢO VỆ TÚI TIỀN', kColor: '#5EEAD4', kSize: 5.0, kAnim: 'slideLeft',
    head: 'MUA KHI GIÁ ĐÃ TĨNH', hColor: '#FAF7F0', hSize: 9.2, hFont: 'serif', hAnim: 'fadeRise' },
];

// =========================================================================
// 2. MATERIALS & HELPERS
// =========================================================================
const materials = {
  flowers: [], videos: [], tail_leaders: [], audios: [], images: [], texts: [],
  effects: [], stickers: [], canvases: [], transitions: [], audio_effects: [],
  audio_fades: [], beats: [], material_animations: [], placeholders: [],
  placeholder_infos: [], speeds: [], common_mask: [], chromas: [], text_templates: [],
  realtime_denoises: [], audio_pannings: [], audio_pitch_shifts: [], video_trackings: [],
  hsl: [], drafts: [], color_curves: [], hsl_curves: [], primary_color_wheels: [],
  log_color_wheels: [], video_effects: [], ai_text_effects: [], ai_generate_holders: [],
  audio_balances: [], handwrites: [], manual_deformations: [], manual_beautys: [],
  plugin_effects: [], sound_channel_mappings: [], green_screens: [], shapes: [],
  material_colors: [], digital_humans: [], digital_human_model_dressing: [],
  smart_crops: [], ai_translates: [], audio_track_indexes: [], loudnesses: [],
  vocal_beautifys: [], vocal_separations: [], smart_relights: [], time_marks: [],
  multi_language_refs: [], video_shadows: [], video_strokes: [], video_radius: [],
};

const nowUs = Date.now() * 1000;
const nowSec = Math.floor(Date.now() / 1000);
const metaByPath = new Map();
const metaItems = [];
let totalMaterialsBytes = 0;

function registerMeta(info, forcedId = null) {
  if (metaByPath.has(info.path)) return metaByPath.get(info.path);
  const id = forcedId || nextMetaId();
  metaByPath.set(info.path, id);
  totalMaterialsBytes += info.size;
  metaItems.push({
    ai_group_type: '',
    create_time: nowSec,
    duration: info.type === 'photo' ? 33333 : info.durUs,
    enter_from: 0,
    extra_info: info.name,
    file_Path: info.path,
    height: info.height,
    id,
    import_time: nowSec,
    import_time_ms: nowUs,
    item_source: 1,
    material_color_tag: '',
    md5: '',
    metetype: info.type,
    roughcut_time_range: { duration: info.type === 'photo' ? -1 : info.durUs, start: info.type === 'photo' ? -1 : 0 },
    sub_time_range: { duration: -1, start: -1 },
    type: 0,
    width: info.width,
  });
  return id;
}

const videoMatByPath = new Map();
function addVideoMat(info, localMatId, allowReuse = false) {
  if (allowReuse && videoMatByPath.has(info.path)) return videoMatByPath.get(info.path);
  const id = nextUuid();
  const isPhoto = info.type === 'photo';
  materials.videos.push({
    id,
    unique_id: md5Hex(`${info.path}:${info.type}:${info.width}x${info.height}:${id}`),
    type: info.type,
    duration: isPhoto ? 10800000000 : info.durUs,
    path: info.path,
    media_path: '', local_id: '',
    has_audio: isPhoto ? false : info.hasAudio,
    reverse_path: '', intensifies_path: '', reverse_intensifies_path: '',
    intensifies_audio_path: '', cartoon_path: '',
    width: info.width, height: info.height,
    category_id: '', category_name: 'local', material_id: '',
    material_name: info.name, material_url: '',
    crop: { upper_left_x: 0, upper_left_y: 0, upper_right_x: 1, upper_right_y: 0, lower_left_x: 0, lower_left_y: 1, lower_right_x: 1, lower_right_y: 1 },
    crop_ratio: 'free', audio_fade: null, crop_scale: 1.0, extra_type_option: 0,
    stable: { stable_level: 0, matrix_path: '', time_range: { start: 0, duration: 0 } },
    matting: { flag: 0, path: '', interactiveTime: [], has_use_quick_brush: false, strokes: [], has_use_quick_eraser: false, expansion: 0, feather: 0, reverse: false, custom_matting_id: '', enable_matting_stroke: false, is_clould: false, mask_video_path: '', cloud_product_fps: 0.0, usage: '' },
    source: 0, source_platform: 0, formula_id: '', check_flag: 62978047,
    video_algorithm: {
      algorithms: [], time_range: null, path: '', gameplay_configs: [], ai_in_painting_config: [],
      complement_frame_config: null, motion_blur_config: null, deflicker: null, noise_reduction: null,
      quality_enhance: null, super_resolution: null, ai_background_configs: [], smart_complement_frame: null,
      aigc_generate: null, aigc_generate_list: [], mouth_shape_driver: null, ai_expression_driven: null,
      ai_motion_driven: null, image_interpretation: null,
      story_video_modify_video_config: { task_id: '', is_overwrite_last_video: false, tracker_task_id: '', generate_id: '', generate_card_id: '' },
      skip_algorithm_index: [],
    },
    is_unified_beauty_mode: false, is_set_beauty_mode: false, object_locked: null, smart_motion: null,
    multi_camera_info: null, freeze: null, picture_from: 'none', picture_set_category_id: '',
    picture_set_category_name: '', team_id: '', local_material_id: localMatId, origin_material_id: '',
    request_id: '', has_sound_separated: false, is_text_edit_overdub: false, is_ai_generate_content: false,
    is_video_copilot_aigc_content: false, aigc_type: 'none', is_copyright: false, aigc_history_id: '',
    aigc_item_id: '', local_material_from: '', smart_match_info: null, beauty_face_preset_infos: [],
    beauty_body_preset_id: '', beauty_face_auto_preset: { preset_id: '', name: '', rate_map: '', scene: '' },
    beauty_face_auto_preset_infos: [], beauty_body_auto_preset: null, live_photo_timestamp: -1,
    live_photo_cover_path: '', content_feature_info: null, corner_pin: null, surface_trackings: [],
    video_mask_stroke: { resource_id: '', path: '', type: '', color: '', size: 0, alpha: 0, distance: 0, texture: 0, horizontal_shift: 0, vertical_shift: 0 },
    video_mask_shadow: { resource_id: '', path: '', color: '', alpha: 0, blur: 0, distance: 0, angle: 0 },
    pre_applied_vip_materials: [], workflow_node_id: '',
  });
  if (allowReuse) videoMatByPath.set(info.path, id);
  return id;
}

function addVideoHelpers(speedVal = 1.0) {
  const sId = nextUuid(), pId = nextUuid(), cId = nextUuid(), chId = nextUuid(), coId = nextUuid(), lId = nextUuid(), vId = nextUuid();
  materials.speeds.push({ id: sId, type: 'speed', mode: 0, speed: speedVal, curve_speed: null });
  materials.placeholder_infos.push({ id: pId, type: 'placeholder_info', meta_type: 'none', res_path: '', res_text: '', error_path: '', error_text: '' });
  materials.canvases.push({ id: cId, type: 'canvas_color', color: '', blur: 0, image: '', album_image: '', image_id: '', image_name: '', source_platform: 0, team_id: '' });
  materials.sound_channel_mappings.push({ id: chId, type: 'none', audio_channel_mapping: 0, is_config_open: false });
  materials.material_colors.push({ id: coId, is_color_clip: false, is_gradient: false, solid_color: '', gradient_colors: [], gradient_percents: [], gradient_angle: 90, width: 0, height: 0 });
  materials.loudnesses.push({ id: lId, enable: false, time_range: null, file_id: '', target_loudness: 0, loudness_param: null });
  materials.vocal_separations.push({ id: vId, type: 'vocal_separation', choice: 0, removed_sounds: [], time_range: null, production_path: '', final_algorithm: '', enter_from: '' });
  return [sId, pId, cId, chId, coId, lId, vId];
}

function addTransition(key, durUs) {
  const t = TRANS[key];
  const id = nextUuid();
  materials.transitions.push({
    category_id: t.category_id, category_name: '', duration: durUs,
    effect_id: t.effect_id, id, is_overlap: false, name: t.name, path: t.path,
    platform: 'all', request_id: '', resource_id: t.resource_id, source_platform: 1,
    third_resource_id: t.third_resource_id, type: 'transition',
  });
  return id;
}

function addTachMask(centerY, feather = 0.28) {
  const id = nextUuid();
  materials.common_mask.push({
    config: { aspectRatio: 1.0, centerX: 0.0, centerY: Number(centerY.toFixed(6)), expansion: 0.0, feather, height: 0.5, invert: false, rotation: 0.0, roundCorner: 0.0, width: 1.0 },
    id, name: TACH_MASK.name, path: TACH_MASK.path, platform: 'all',
    resource_id: TACH_MASK.resource_id, resource_type: 'linear', source_platform: 1, type: 'mask',
  });
  return id;
}

function makeVideoSeg(o) {
  const segId = o.segId || nextUuid();
  const refs = addVideoHelpers(o.speed ?? 1.0);
  if (o.maskId) refs.push(o.maskId);
  if (o.transId) refs.push(o.transId);
  return {
    id: segId,
    source_timerange: { start: o.srcStartUs ?? 0, duration: o.srcDurUs },
    target_timerange: { start: o.tgtStartUs, duration: o.tgtDurUs },
    render_timerange: { start: 0, duration: 0 },
    desc: o.desc || '', state: 0, speed: o.speed ?? 1.0,
    is_loop: false, is_tone_modify: false, reverse: false, intensifies_audio: false, cartoon: false,
    volume: o.volume ?? 0.0, last_nonzero_volume: 1.0,
    clip: {
      scale: { x: o.scale ?? 1.0, y: o.scale ?? 1.0 },
      rotation: 0.0, rotation3d: [],
      transform: { x: o.tx ?? 0.0, y: o.ty ?? 0.0 },
      flip: { vertical: false, horizontal: false },
      alpha: 1.0,
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: o.materialId,
    extra_material_refs: refs,
    render_index: o.renderIndex,
    keyframe_refs: [], enable_lut: true, enable_adjust: true, enable_hsl: false, visible: true,
    group_id: '', enable_color_curves: true, enable_hsl_curves: true,
    track_render_index: o.trackRenderIndex,
    hdr_settings: { mode: 1, intensity: 1.0, nits: 1000 }, hdr_vivid_settings: null,
    enable_color_wheels: true, track_attribute: 0, is_placeholder: false, template_id: '',
    enable_smart_color_adjust: false, template_scene: 'default', common_keyframes: [],
    caption_info: null,
    responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
    enable_color_match_adjust: false, enable_color_correct_adjust: false, enable_adjust_mask: false,
    raw_segment_id: '', lyric_keyframes: null, enable_video_mask: true,
    digital_human_template_group_id: '', color_correct_alg_result: '', source: 'segmentsourcenormal',
    enable_mask_stroke: false, enable_mask_shadow: false, enable_color_adjust_pro: false,
    segment_color_tag: '', lumi_occlusion: null,
  };
}

function addTextMat(o) {
  const id = nextUuid();
  const animId = nextUuid();
  const isSub = o.kind === 'subtitle';
  const styleEntry = {
    fill: { content: { render_type: 'solid', solid: { color: hexToRgb(o.colorHex) } } },
    font: { path: o.fontPath, id: '' },
    size: o.fontSize,
    useLetterColor: true,
    range: [0, o.text.length],
  };
  if (o.borderWidth > 0) {
    styleEntry.strokes = [{ content: { render_type: 'solid', solid: { color: [0, 0, 0] } }, width: o.borderWidth, mode: 0 }];
  }
  const useShadow = Boolean(o.hasShadow);
  materials.texts.push({
    recognize_task_id: '', id, name: '', recognize_text: '', recognize_model: '', punc_model: '',
    type: isSub ? 'subtitle' : 'text',
    content: JSON.stringify({ text: o.text, styles: [styleEntry] }),
    base_content: '',
    words: { start_time: [], end_time: [], text: [] },
    current_words: { start_time: [], end_time: [], text: [] },
    global_alpha: 1.0,
    combo_info: { text_templates: [] },
    caption_template_info: { resource_id: '', third_resource_id: '', resource_name: '', category_id: '', category_name: '', effect_id: '', request_id: '', path: '', is_new: false, source_platform: 0 },
    layer_weight: 1, letter_spacing: o.letterSpacing ?? 0.0,
    text_curve: null, text_loop_on_path: false, offset_on_path: 0.0, enable_path_typesetting: false,
    text_exceeds_path_process_type: 0, text_typesetting_paths: null, text_typesetting_paths_file: '',
    text_typesetting_path_index: 0, line_spacing: o.lineSpacing ?? 0.02,
    has_shadow: useShadow,
    shadow_color: useShadow ? '#000000' : '',
    shadow_alpha: useShadow ? 0.38 : 0.9,
    shadow_smoothing: useShadow ? 0.55 : 0.45,
    shadow_distance: useShadow ? 3.5 : 5.0,
    shadow_point: { x: 0.6363961030678928, y: -0.6363961030678928 },
    shadow_angle: -45.0,
    shadow_thickness_projection_enable: false, shadow_thickness_projection_angle: 0, shadow_thickness_projection_distance: 0,
    border_alpha: o.borderWidth > 0 ? 1.0 : 0.0, border_color: '#000000', border_width: o.borderWidth ?? 0.0, border_mode: 0,
    style_name: '', text_color: o.colorHex, text_alpha: 1.0, font_name: '', font_title: 'none',
    font_size: o.fontSize, font_path: o.fontPath, font_id: '', font_resource_id: '', initial_scale: 1.0,
    font_url: '', typesetting: 0, alignment: o.alignment ?? 1, line_feed: 1,
    use_effect_default_color: true, is_rich_text: false, shape_clip_x: false, shape_clip_y: false,
    ktv_color: '', text_to_audio_ids: [], bold_width: 0.0, italic_degree: 0, underline: false,
    underline_width: 0.05, underline_offset: 0.22, sub_type: 0, check_flag: 15, text_size: 30,
    font_category_name: '', font_source_platform: 0, font_third_resource_id: '', font_category_id: '',
    add_type: isSub ? 1 : 0, operation_type: 0, recognize_type: 0, fonts: [],
    background_color: '#000000', background_alpha: 0.0, background_style: 0, background_round_radius: 0.0,
    background_width: 0.14, background_height: 0.14, background_vertical_offset: 0.0, background_horizontal_offset: 0.0,
    background_fill: '', single_char_bg_enable: false, single_char_bg_color: '', single_char_bg_alpha: 1.0,
    single_char_bg_round_radius: 0.3, single_char_bg_width: 0, single_char_bg_height: 0,
    single_char_bg_vertical_offset: 0, single_char_bg_horizontal_offset: 0,
    font_team_id: '', tts_auto_update: false, text_preset_resource_id: '', group_id: '',
    preset_id: '', preset_name: '', preset_category: '', preset_category_id: '', preset_index: 0,
    preset_has_set_alignment: false, force_apply_line_max_width: false, language: '', relevance_segment: [],
    original_size: [], fixed_width: -1.0, fixed_height: -1.0, autoAdaptCanvasEnabled: false,
    line_max_width: o.lineMaxWidth ?? 0.84, oneline_cutoff: false, cutoff_postfix: '',
    subtitle_template_original_fontsize: 0.0, subtitle_keywords: null, inner_padding: -1,
    multi_language_current: 'none', source_from: '', is_lyric_effect: false, lyric_group_id: '',
    lyrics_template: { resource_id: '', resource_name: '', panel: '', effect_id: '', path: '', category_id: '', category_name: '', request_id: '' },
    is_batch_replace: false, is_words_linear: false, ssml_content: '', subtitle_keywords_config: null,
    sub_template_id: -1, translate_original_text: '', adjust_params: [],
  });
  const animList = [];
  if (o.animKey && ANIMS[o.animKey]) {
    const a = ANIMS[o.animKey];
    animList.push({
      anim_adjust_params: null, category_id: 'ruchang_fav', category_name: 'Yêu thích',
      duration: Math.min(a.duration, Math.floor((o.durUs || 600000) * 0.45)),
      id: a.id, material_type: 'sticker', name: a.name, panel: '', path: a.path,
      platform: 'all', request_id: '', resource_id: a.resource_id, source_platform: 1,
      start: 0, third_resource_id: a.third_resource_id, type: 'in',
    });
  }
  materials.material_animations.push({ id: animId, type: 'sticker_animation', animations: animList, multi_language_current: 'none' });
  return { matId: id, animId };
}

function makeTextSeg(o) {
  return {
    id: nextUuid(), source_timerange: null,
    target_timerange: { start: o.startUs, duration: o.durUs },
    render_timerange: { start: 0, duration: 0 },
    desc: o.desc || '', state: 0, speed: 1.0, is_loop: false, is_tone_modify: false,
    reverse: false, intensifies_audio: false, cartoon: false, volume: 1.0, last_nonzero_volume: 1.0,
    clip: { scale: { x: 1.0, y: 1.0 }, rotation: 0.0, rotation3d: [], transform: { x: o.tx ?? 0, y: o.ty ?? 0 }, flip: { vertical: false, horizontal: false }, alpha: 1.0 },
    uniform_scale: { on: true, value: 1.0 },
    material_id: o.matId, extra_material_refs: [o.animId],
    render_index: o.renderIndex, keyframe_refs: [], enable_lut: false, enable_adjust: false,
    enable_hsl: false, visible: true, group_id: '', enable_color_curves: true, enable_hsl_curves: true,
    track_render_index: o.trackRenderIndex, hdr_settings: null, hdr_vivid_settings: null,
    enable_color_wheels: true, track_attribute: 0, is_placeholder: false, template_id: '',
    enable_smart_color_adjust: false, template_scene: 'default', common_keyframes: [],
    caption_info: null,
    responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
    enable_color_match_adjust: false, enable_color_correct_adjust: false, enable_adjust_mask: false,
    raw_segment_id: '', lyric_keyframes: null, enable_video_mask: true,
    digital_human_template_group_id: '', color_correct_alg_result: '', source: 'segmentsourcenormal',
    enable_mask_stroke: false, enable_mask_shadow: false, enable_color_adjust_pro: false,
    segment_color_tag: '', lumi_occlusion: null,
  };
}

function addAudioSeg(o) {
  const matId = nextUuid();
  materials.audios.push({
    id: matId, unique_id: md5Hex(`${o.path}:${matId}`), type: o.type, name: o.name,
    duration: o.durUs, path: o.path, category_name: o.categoryName || '',
    wave_points: [], music_id: '', app_id: o.appId ?? 0, text_id: '', tone_type: '',
    source_platform: o.sourcePlatform ?? 0, video_id: '', effect_id: o.effectId || '',
    resource_id: o.resourceId || '', third_resource_id: '', category_id: o.categoryId || '',
    intensifies_path: '', formula_id: '', check_flag: 1, team_id: '',
    local_material_id: o.localMatId || '',
    tone_speaker: '', mock_tone_speaker: '', tone_effect_id: '', tone_effect_name: '',
    tone_platform: '', cloned_model_type: '', tone_category_id: '', tone_category_name: '',
    tone_second_category_id: '', tone_second_category_name: '', tone_emotion_name_key: '',
    tone_emotion_style: '', tone_emotion_role: '', tone_emotion_selection: '', tone_emotion_scale: 0,
    moyin_emotion: '', request_id: '', query: '', search_id: '', sound_separate_type: '',
    is_text_edit_overdub: false, is_ugc: false, is_ai_clone_tone: false, is_ai_clone_tone_post: false,
    source_from: '', copyright_limit_type: 'none', aigc_history_id: '', aigc_item_id: '',
    music_source: '', pgc_id: '', pgc_name: '',
    similiar_music_info: { original_song_id: '', original_song_name: '' },
    ai_music_type: 0, ai_music_enter_from: '', lyric_type: 0, tts_task_id: '', tts_generate_scene: '',
    ai_music_generate_scene: 0, tts_benefit_info: { benefit_type: 'none', benefit_log_id: '', benefit_log_extra: '', benefit_amount: -1 },
    tts_language_info: null, is_ai_generate_content: false, aigc_audio_type: 'none', aigc_audio_generate_info: null,
  });
  const sId = nextUuid(), pId = nextUuid(), bId = nextUuid(), chId = nextUuid(), vId = nextUuid();
  materials.speeds.push({ id: sId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });
  materials.placeholder_infos.push({ id: pId, type: 'placeholder_info', meta_type: 'none', res_path: '', res_text: '', error_path: '', error_text: '' });
  materials.beats.push({ id: bId, type: 'beats', enable_ai_beats: false, gear: 404, gear_count: 0, mode: 404, user_beats: [], user_delete_ai_beats: null, ai_beats: { melody_url: '', melody_path: '', beats_url: '', beats_path: '', melody_percents: [0.6], beat_speed_infos: [] } });
  materials.sound_channel_mappings.push({ id: chId, type: 'none', audio_channel_mapping: 0, is_config_open: false });
  materials.vocal_separations.push({ id: vId, type: 'vocal_separation', choice: 0, removed_sounds: [], time_range: null, production_path: '', final_algorithm: '', enter_from: '' });
  return {
    id: nextUuid(),
    source_timerange: { start: o.srcStartUs, duration: o.srcDurUs },
    target_timerange: { start: o.tgtStartUs, duration: o.tgtDurUs },
    render_timerange: { start: 0, duration: 0 },
    desc: o.desc || '', state: 0, speed: 1.0, is_loop: false, is_tone_modify: false,
    reverse: false, intensifies_audio: false, cartoon: false,
    volume: o.volume ?? 1.0, last_nonzero_volume: 1.0,
    clip: null, uniform_scale: null, material_id: matId,
    extra_material_refs: [sId, pId, bId, chId, vId],
    render_index: 0, keyframe_refs: [], enable_lut: false, enable_adjust: false, enable_hsl: false,
    visible: true, group_id: '', enable_color_curves: true, enable_hsl_curves: true,
    track_render_index: o.trackRenderIndex, hdr_settings: null, hdr_vivid_settings: null,
    enable_color_wheels: true, track_attribute: 0, is_placeholder: false, template_id: '',
    enable_smart_color_adjust: false, template_scene: 'default', common_keyframes: [],
    caption_info: null,
    responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
    enable_color_match_adjust: false, enable_color_correct_adjust: false, enable_adjust_mask: false,
    raw_segment_id: '', lyric_keyframes: null, enable_video_mask: true,
    digital_human_template_group_id: '', color_correct_alg_result: '', source: 'segmentsourcenormal',
    enable_mask_stroke: false, enable_mask_shadow: false, enable_color_adjust_pro: false,
    segment_color_tag: '', lumi_occlusion: null,
  };
}

function addMedia(filePath, allowReuse = false) {
  const info = probeMedia(filePath);
  const localId = registerMeta(info);
  const matId = addVideoMat(info, localId, allowReuse);
  return { info, localId, matId };
}

// =========================================================================
// 3. ASSEMBLE ALL TRACKS
// =========================================================================
const origInfo = probeMedia(ORIG_MP4);
const origLocalId = registerMeta(origInfo, ORIG_LOCAL_MAT_ID);
const outroInfo = probeMedia(OUTRO_MOV);
const outroLocalId = registerMeta(outroInfo);

const tracks = [];
const segmentExtraInfo = [];
const sfxEvents = [];
let trackIdx = 0;

// --- TRACK 0 (Main Video): Thumb BG + 36 Body Cuts + Official Outro ---
const t0Segs = [];
const tBg = addMedia(`${THUMB_DIR}/thumb_bg_seamless.jpg`);
t0Segs.push(makeVideoSeg({
  materialId: tBg.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
  tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, renderIndex: 0, trackRenderIndex: 0, desc: 'thumb_bg',
}));

const usedBodyFiles = new Set();
let brollUs = 0, huykUs = 0;
for (let i = 0; i < TRACK0_PLAN.length; i++) {
  const item = TRACK0_PLAN[i];
  if (usedBodyFiles.has(item.file)) throw new Error(`Duplicate Track 0 file: ${item.file}`);
  usedBodyFiles.add(item.file);
  const { info, matId } = addMedia(item.file);
  const startUs = fToUs(item.f0);
  const endUs = fToUs(item.f1);
  const durUs = endUs - startUs;
  if (durUs <= 0) throw new Error(`Bad dur at #${i}`);
  if (durUs - info.durUs > 35000) throw new Error(`Clip too short at #${i}: ${info.name} need ${durUs} > ${info.durUs}`);

  let transId = null;
  if (item.transOut) {
    transId = addTransition(item.transOut[0], item.transOut[1]);
    if (item.whoosh) {
      sfxEvents.push({ key: 'whoosh', startUs: endUs - Math.round(item.transOut[1] * 0.5), vol: item.whoosh });
    }
  }
  t0Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: Math.min(durUs, info.durUs),
    tgtStartUs: startUs, tgtDurUs: durUs,
    scale: item.scale ?? 1.0, tx: item.tx ?? 0.0, ty: item.ty ?? 0.0,
    volume: 0.0, renderIndex: 0, trackRenderIndex: 0, transId,
    desc: `${item.kind}_${String(i + 1).padStart(2, '0')}_${path.basename(item.file, '.mp4')}`,
  }));
  if (item.kind === 'broll') brollUs += durUs;
  else huykUs += durUs;
}

// Official HuyK Outro (exact ffprobe duration snapped cleanly to 30fps or raw durUs = 2,233,333)
const OUTRO_DUR_US = Math.min(outroInfo.durUs, 2233333);
t0Segs.push(makeVideoSeg({
  materialId: addVideoMat(outroInfo, outroLocalId),
  srcStartUs: 0, srcDurUs: OUTRO_DUR_US,
  tgtStartUs: BODY_END_US, tgtDurUs: OUTRO_DUR_US,
  volume: 1.0, renderIndex: 0, trackRenderIndex: 0, desc: 'huyk_official_outro',
}));
const TOTAL_DUR_US = BODY_END_US + OUTRO_DUR_US;

tracks.push({ id: nextUuid(), type: 'video', segments: t0Segs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 1 (Split-Screen Companion B-roll + Thumb Hero Gold Layer 2) ---
const t1Segs = [];
{
  const hero = addMedia(`${THUMB_DIR}/thumb_hero_gold.jpg`);
  const heroScale = 1.0, heroTx = 0.05, heroTy = 0.34, seamFrac = 0.45;
  const maskCenterY = -((2 * seamFrac - (1 - heroTy)) / heroScale);
  const maskId = addTachMask(maskCenterY, 0.28);
  const segId = nextUuid();
  segmentExtraInfo.push({ extra_mask_aspect_ratio_locked: false, extra_segmend_id: segId });
  t1Segs.push(makeVideoSeg({
    segId, materialId: hero.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, scale: heroScale, tx: heroTx, ty: heroTy,
    renderIndex: 1, trackRenderIndex: trackIdx, maskId, desc: 'thumb_hero_gold',
  }));
}
for (const sp of SPLIT_COMPANIONS) {
  if (usedBodyFiles.has(sp.file)) throw new Error(`Duplicate split file: ${sp.file}`);
  usedBodyFiles.add(sp.file);
  const { info, matId } = addMedia(sp.file);
  const startUs = fToUs(sp.f0), durUs = fToUs(sp.f1) - startUs;
  if (durUs - info.durUs > 35000) throw new Error(`Split clip too short: ${info.name}`);
  t1Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: Math.min(durUs, info.durUs),
    tgtStartUs: startUs, tgtDurUs: durUs, scale: 1.0, tx: 0.0, ty: sp.ty,
    renderIndex: 1, trackRenderIndex: trackIdx, desc: sp.desc,
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t1Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 2 (RGBA Editorial Frames / Scrims + Thumb HuyK Cutout Layer 3) ---
const t2Segs = [];
{
  const cut = addMedia(HUYK_CUTOUT);
  t2Segs.push(makeVideoSeg({
    materialId: cut.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, scale: 0.77, tx: 0.10, ty: -0.25,
    renderIndex: 2, trackRenderIndex: trackIdx, desc: 'thumb_huyk_cutout',
  }));
}
for (const fr of FRAME_OVERLAYS) {
  const { matId } = addMedia(fr.file, true);
  const startUs = fToUs(fr.f0), durUs = fToUs(fr.f1) - startUs;
  t2Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs,
    tgtStartUs: startUs, tgtDurUs: durUs,
    renderIndex: 2, trackRenderIndex: trackIdx, desc: path.basename(fr.file, '.png'),
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t2Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 3 (Timeline Bar + Duo Split Divider + Thumb Orange Sidebar Layer 4) ---
const t3Segs = [];
{
  const bar = addMedia(ORANGE_BAR);
  t3Segs.push(makeVideoSeg({
    materialId: bar.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US,
    renderIndex: 3, trackRenderIndex: trackIdx, desc: 'thumb_orange_sidebar',
  }));
}
for (const tb of TIMELINE_BARS) {
  const { matId } = addMedia(tb.file, true);
  const startUs = fToUs(tb.f0), durUs = fToUs(tb.f1) - startUs;
  t3Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs,
    tgtStartUs: startUs, tgtDurUs: durUs,
    renderIndex: 3, trackRenderIndex: trackIdx, desc: path.basename(tb.file, '.png'),
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t3Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 4 (Duo Split Gold Hairline Divider) ---
{
  const duo = addMedia(`${GFX_DIR}/frame_duo_split.png`, true);
  tracks.push({
    id: nextUuid(), type: 'video',
    segments: [makeVideoSeg({
      materialId: duo.matId, srcStartUs: 0, srcDurUs: fToUs(486) - fToUs(342),
      tgtStartUs: fToUs(342), tgtDurUs: fToUs(486) - fToUs(342),
      renderIndex: 4, trackRenderIndex: trackIdx, desc: 'frame_duo_split',
    })],
    flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
  });
  trackIdx++;
}

// --- TRACK 5 (Editorial Left-Accent Card Backdrops + Progressive 4-Brand Ledger) ---
const t5Segs = [];
for (const cd of CARD_OVERLAYS) {
  const { matId } = addMedia(cd.file, true);
  const startUs = fToUs(cd.f0), durUs = fToUs(cd.f1) - startUs;
  t5Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs,
    tgtStartUs: startUs, tgtDurUs: durUs,
    renderIndex: 5, trackRenderIndex: trackIdx, desc: path.basename(cd.file, '.png'),
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t5Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACK A: Thumb Layer 5 Neon Green Title (frames 0..1) ---
{
  const { matId, animId } = addTextMat({
    kind: 'text', text: 'MUA VÀNG\nSÁNG HAY CHIỀU?', colorHex: '#00FF18',
    fontSize: 12.2, fontPath: FONT_BEBAS, borderWidth: 0.10, hasShadow: false,
    lineSpacing: 0.02, lineMaxWidth: 0.78,
  });
  tracks.push({
    id: nextUuid(), type: 'text',
    segments: [makeTextSeg({
      matId, animId, startUs: 0, durUs: THUMB_DUR_US, tx: 0.14, ty: -0.365,
      renderIndex: 14000, trackRenderIndex: trackIdx, desc: 'thumb_title',
    })],
    flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
  });
  trackIdx++;
}

// --- TEXT TRACK B: 65 Clean Native Editable Subtitles (UTM Bebas 5.0pt, ALL CAPS, y = -0.60) ---
const rawSubs = JSON.parse(fs.readFileSync(SUBS_PATH, 'utf8'));
const subSegs = [];
for (let i = 0; i < rawSubs.length; i++) {
  const sub = rawSubs[i];
  const stUs = secToUs(sub.s), enUs = secToUs(sub.e), durUs = enUs - stUs;
  if (durUs <= 0) throw new Error(`Bad sub #${i}`);
  const { matId, animId } = addTextMat({
    kind: 'subtitle', text: sub.text.toUpperCase(), colorHex: '#FFFFFF',
    fontSize: 5.0, fontPath: FONT_BEBAS, borderWidth: 0.10, hasShadow: false,
    lineSpacing: 0.02, lineMaxWidth: 0.80,
  });
  subSegs.push(makeTextSeg({
    matId, animId, startUs: stUs, durUs, tx: 0.0, ty: -0.600,
    renderIndex: 14001, trackRenderIndex: trackIdx, desc: `sub_${i + 1}`,
  }));
}
tracks.push({ id: nextUuid(), type: 'text', segments: subSegs, flag: 1, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACK C & D: Brand-New Editorial Staggered Kicker (UTM AvoBold) + Serif/Condensed Headline ---
const kickerSegs = [];
const headSegs = [];
for (let i = 0; i < HEADLINES.length; i++) {
  const h = HEADLINES[i];
  const stUs = fToUs(h.f0), enUs = fToUs(h.f1), durUs = enUs - stUs;
  const k = addTextMat({
    kind: 'text', text: h.kicker, colorHex: h.kColor,
    fontSize: h.kSize, fontPath: FONT_AVO_BOLD, borderWidth: 0.0, hasShadow: false,
    letterSpacing: 0.12, lineMaxWidth: 0.88, animKey: h.kAnim, durUs,
  });
  kickerSegs.push(makeTextSeg({
    matId: k.matId, animId: k.animId, startUs: stUs, durUs, tx: h.tx, ty: h.ky,
    renderIndex: 14002, trackRenderIndex: trackIdx, desc: `kicker_${i + 1}`,
  }));

  const staggerFrames = h.stagger !== undefined ? h.stagger : 4;
  const hStUs = stUs + fToUs(staggerFrames);
  const hDurUs = enUs - hStUs;
  const hd = addTextMat({
    kind: 'text', text: h.head, colorHex: h.hColor,
    fontSize: h.hSize, fontPath: h.hFont === 'cond' ? FONT_SWISS_BLACK : FONT_AMER_BOLD,
    borderWidth: 0.0, hasShadow: h.hColor === '#FFFFFF' || h.hColor === '#F3D37A' || h.hColor === '#FDE68A',
    letterSpacing: h.hFont === 'cond' ? 0.04 : 0.01, lineMaxWidth: 0.90, animKey: h.hAnim, durUs: hDurUs,
  });
  headSegs.push(makeTextSeg({
    matId: hd.matId, animId: hd.animId, startUs: hStUs, durUs: hDurUs, tx: h.tx, ty: h.hy,
    renderIndex: 14003, trackRenderIndex: trackIdx + 1, desc: `head_${i + 1}`,
  }));

  if (h.bell) {
    sfxEvents.push({ key: 'bell', startUs: stUs, vol: h.bell });
  }
}
tracks.push({ id: nextUuid(), type: 'text', segments: kickerSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;
tracks.push({ id: nextUuid(), type: 'text', segments: headSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACKS E1..E4: Progressive 4-Brand SFX-Synced Animated Rows ---
for (let bi = 0; bi < BRAND_ROWS.length; bi++) {
  const b = BRAND_ROWS[bi];
  const aSt = fToUs(b.fActive0), aEn = fToUs(b.fActive1), endUs = fToUs(b.fEnd);
  const activeMat = addTextMat({
    kind: 'text', text: b.text, colorHex: '#FFFFFF',
    fontSize: 7.4, fontPath: FONT_AMER_BOLD, borderWidth: 0.0, hasShadow: true,
    letterSpacing: 0.02, lineMaxWidth: 0.72, animKey: 'popIn', durUs: aEn - aSt,
  });
  const settledMat = addTextMat({
    kind: 'text', text: b.text, colorHex: '#0F3D2E',
    fontSize: 7.4, fontPath: FONT_AMER_BOLD, borderWidth: 0.0, hasShadow: false,
    letterSpacing: 0.02, lineMaxWidth: 0.72, animKey: null, durUs: endUs - aEn,
  });
  tracks.push({
    id: nextUuid(), type: 'text',
    segments: [
      makeTextSeg({ matId: activeMat.matId, animId: activeMat.animId, startUs: aSt, durUs: aEn - aSt, tx: 0.0, ty: b.ty, renderIndex: 14004 + bi, trackRenderIndex: trackIdx, desc: `brand_${bi + 1}_active` }),
      makeTextSeg({ matId: settledMat.matId, animId: settledMat.animId, startUs: aEn, durUs: endUs - aEn, tx: 0.0, ty: b.ty, renderIndex: 14004 + bi, trackRenderIndex: trackIdx, desc: `brand_${bi + 1}_settled` }),
    ],
    flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
  });
  trackIdx++;
}

// --- AUDIO TRACK 1: Continuous Original Voice+BGM (0.0667..97.5667s, volume 0.94 so max <= -0.5 dB, 0ms drift!) ---
const bodyAudioDurUs = BODY_END_US - THUMB_DUR_US; // 97,500,000 us
tracks.push({
  id: nextUuid(), type: 'audio',
  segments: [addAudioSeg({
    type: 'video_original_sound', name: origInfo.name, path: origInfo.path,
    durUs: origInfo.durUs, localMatId: origLocalId, categoryName: 'local',
    srcStartUs: THUMB_DUR_US, srcDurUs: bodyAudioDurUs,
    tgtStartUs: THUMB_DUR_US, tgtDurUs: bodyAudioDurUs,
    volume: 0.94, trackRenderIndex: trackIdx, desc: 'orig_voice_bgm_continuous',
  })],
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx++;

// --- AUDIO TRACK 2: Subtle Cached SFX (Whoosh on chapter pivots + Outro, Bell 03 on key hours) ---
sfxEvents.sort((a, b) => a.startUs - b.startUs);
const sfxSegs = [];
for (let i = 0; i < sfxEvents.length; i++) {
  const ev = sfxEvents[i];
  const s = SFX[ev.key];
  const maxDur = (i + 1 < sfxEvents.length) ? Math.min(s.durUs, sfxEvents[i + 1].startUs - ev.startUs - 33333) : Math.min(s.durUs, TOTAL_DUR_US - ev.startUs);
  if (maxDur < 100000) continue;
  sfxSegs.push(addAudioSeg({
    type: 'sound', name: s.name, path: s.path, durUs: s.durUs,
    effectId: s.effect_id, resourceId: s.effect_id, categoryName: 'sound', categoryId: 'sound',
    sourcePlatform: 1, srcStartUs: 0, srcDurUs: maxDur,
    tgtStartUs: ev.startUs, tgtDurUs: maxDur,
    volume: ev.vol, trackRenderIndex: trackIdx, desc: `sfx_${ev.key}_${i + 1}`,
  }));
}
tracks.push({ id: nextUuid(), type: 'audio', segments: sfxSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });

// =========================================================================
// 4. ASSEMBLE DRAFT CONTENT, META, VIRTUAL STORE & PROJECT.JSON
// =========================================================================
const draftContent = {
  id: DRAFT_CONTENT_ID, version: 360000, new_version: '197.0.0', name: '',
  duration: TOTAL_DUR_US, create_time: 0, update_time: 0, fps: 30.0,
  is_drop_frame_timecode: false, color_space: 0,
  config: {
    video_mute: false, record_audio_last_index: 1, extract_audio_last_index: 1, original_sound_last_index: 2,
    subtitle_recognition_id: '', subtitle_taskinfo: [], lyrics_recognition_id: '', lyrics_taskinfo: [],
    subtitle_sync: true, lyrics_sync: true, voice_change_sync: false, sticker_max_index: 1, adjust_max_index: 1,
    material_save_mode: 0, export_range: null, maintrack_adsorb: true, combination_max_index: 1,
    attachment_info: [], zoom_info_params: null, system_font_list: [], multi_language_mode: 'none',
    multi_language_main: 'none', multi_language_current: 'none', multi_language_list: [],
    subtitle_keywords_config: null, use_float_render: false, hdr_vivid: false,
  },
  canvas_config: { ratio: '9:16', width: 1080, height: 1920, background: null },
  tracks, group_container: null, materials,
  keyframes: { videos: [], audios: [], texts: [], stickers: [], filters: [], adjusts: [], handwrites: [], effects: [] },
  keyframe_graph_list: [],
  platform: { os: 'windows', os_version: '10.0.26300', app_id: 359289, app_version: '10.0.0', app_source: 'cc', device_id: '1f4003f3da7a08de7ce424401dcc8baf', hard_disk_id: '', mac_address: '40a148d1d2eeaedfaee28c0078efd389' },
  last_modified_platform: { os: 'windows', os_version: '10.0.26300', app_id: 359289, app_version: '10.0.0', app_source: 'cc', device_id: '1f4003f3da7a08de7ce424401dcc8baf', hard_disk_id: '', mac_address: '40a148d1d2eeaedfaee28c0078efd389' },
  mutable_config: null, cover: null, retouch_cover: null, extra_info: null, relationships: [],
  mixed_track_mode_on: false, render_index_track_mode_on: true, free_render_index_mode_on: false,
  static_cover_image_path: '', source: 'default', time_marks: null, path: '', lyrics_effects: [],
  uneven_animation_template_info: { composition: '', content: '', order: '', sub_template_info_list: [] },
  draft_type: 'video', smart_ads_info: { page_from: '', routine: '', draft_url: '' },
  function_assistant_info: {
    smart_rec_applied: false, fixed_rec_applied: false, auto_adjust: false, auto_adjust_segid_list: [],
    color_correction: false, color_correction_segid_list: [], enhance_quality: false, smooth_slow_motion: false,
    deflicker_segid_list: [], video_noise_segid_list: [], enhance_quality_segid_list: [], smart_segid_list: [],
    retouch: false, retouch_segid_list: [], enhande_voice: false, enhance_voice_segid_list: [],
    audio_noise_segid_list: [], auto_caption: false, auto_caption_segid_list: [], auto_caption_template_id: '',
    caption_opt: false, caption_opt_segid_list: [], eye_correction: false, eye_correction_segid_list: [],
    normalize_loudness: false, normalize_loudness_segid_list: [], normalize_loudness_audio_denoise_segid_list: [],
    auto_adjust_fixed: false, auto_adjust_fixed_value: 50.0, color_correction_fixed: false,
    color_correction_fixed_value: 50.0, normalize_loudness_fixed: false, enhande_voice_fixed: false,
    retouch_fixed: false, enhance_quality_fixed: false, smooth_slow_motion_fixed: false,
    fps: { num: 0, den: 1 },
  },
};

const draftMeta = {
  cloud_draft_cover: false, cloud_draft_sync: false, cloud_package_completed_time: '',
  draft_cloud_capcut_purchase_info: '', draft_cloud_last_action_download: false,
  draft_cloud_package_type: '', draft_cloud_purchase_info: '', draft_cloud_template_id: '',
  draft_cloud_tutorial_info: '', draft_cloud_videocut_purchase_info: '',
  draft_cover: 'draft_cover.jpg', draft_deeplink_url: '',
  draft_enterprise_info: { draft_enterprise_extra: '', draft_enterprise_id: '', draft_enterprise_name: '', enterprise_material: [] },
  draft_fold_path: DRAFT_FOLD_PATH, draft_has_unfinished_aigc_video_effect: false,
  draft_id: DRAFT_ID, draft_is_ae_produce: false, draft_is_ai_packaging_used: false,
  draft_is_ai_shorts: false, draft_is_ai_translate: false, draft_is_article_video_draft: false,
  draft_is_cloud_temp_draft: false, draft_is_from_deeplink: 'false', draft_is_infinite_canvas_draft: false,
  draft_is_invisible: false, draft_is_pippit_draft: false, draft_is_web_article_video: false,
  draft_materials: [
    { type: 0, value: metaItems },
    { type: 1, value: [] }, { type: 2, value: [] }, { type: 3, value: [] },
    { type: 6, value: [] }, { type: 7, value: [] }, { type: 8, value: [] },
  ],
  draft_materials_copied_info: [], draft_name: DRAFT_NAME, draft_need_rename_folder: false,
  draft_new_version: '', draft_removable_storage_device: '',
  draft_root_path: 'C:\\Users\\dochu\\AppData\\Local\\CapCut\\User Data\\Projects\\com.lveditor.draft',
  draft_segment_extra_info: segmentExtraInfo,
  draft_timeline_materials_size_: totalMaterialsBytes,
  draft_type: '', draft_web_article_video_enter_from: '',
  pippit_avatar_url: '', pippit_extra_info: '', pippit_id: '', pippit_user_name: '',
  tm_draft_cloud_completed: '', tm_draft_cloud_entry_id: -1, tm_draft_cloud_modified: 0,
  tm_draft_cloud_parent_entry_id: -1, tm_draft_cloud_space_id: -1, tm_draft_cloud_user_id: -1,
  tm_draft_create: ORIG_TM_CREATE, tm_draft_modified: nowUs, tm_draft_removed: 0,
  tm_duration: TOTAL_DUR_US,
};

const draftVirtual = {
  draft_materials: [],
  draft_virtual_store: [
    { type: 0, value: [{ creation_time: 0, display_name: '', filter_type: 0, id: '', import_time: 0, import_time_us: 0, material_color_tag: '', sort_sub_type: 0, sort_type: 0, subdraft_filter_type: 0 }] },
    { type: 1, value: metaItems.map((m) => ({ child_id: m.id, parent_id: '' })) },
    { type: 2, value: [] },
  ],
};

// =========================================================================
// 5. STRICT VALIDATION
// =========================================================================
let prevEnd = 0;
for (let i = 0; i < t0Segs.length; i++) {
  const s = t0Segs[i];
  if (s.target_timerange.start !== prevEnd) throw new Error(`Track 0 gap/overlap at #${i}: exp ${prevEnd}, got ${s.target_timerange.start}`);
  prevEnd += s.target_timerange.duration;
}
if (prevEnd !== TOTAL_DUR_US) throw new Error(`Track 0 end ${prevEnd} !== ${TOTAL_DUR_US}`);

// Check no overlapping segments within any overlay/text/audio track
for (let ti = 1; ti < tracks.length; ti++) {
  const segs = tracks[ti].segments;
  for (let i = 1; i < segs.length; i++) {
    const a = segs[i - 1].target_timerange;
    const b = segs[i].target_timerange;
    if (b.start < a.start + a.duration) {
      throw new Error(`Overlap on track ${ti} (${tracks[ti].type}) between ${segs[i - 1].desc} and ${segs[i].desc}: ${a.start + a.duration} > ${b.start}`);
    }
  }
}

const allHelpers = new Set([
  ...materials.speeds, ...materials.placeholder_infos, ...materials.canvases,
  ...materials.sound_channel_mappings, ...materials.material_colors, ...materials.loudnesses,
  ...materials.vocal_separations, ...materials.beats, ...materials.common_mask,
  ...materials.transitions, ...materials.material_animations,
].map((x) => x.id));
const allMats = new Set([...materials.videos, ...materials.texts, ...materials.audios].map((x) => x.id));
for (const tr of tracks) {
  for (const seg of tr.segments) {
    if (!allMats.has(seg.material_id)) throw new Error(`Broken material_id: ${seg.material_id}`);
    for (const r of seg.extra_material_refs) {
      if (!allHelpers.has(r)) throw new Error(`Broken extra_material_ref: ${r}`);
    }
  }
}
// Verify 100% of referenced local files exist on disk
for (const v of materials.videos) if (!fs.existsSync(v.path)) throw new Error(`Missing video on disk: ${v.path}`);
for (const a of materials.audios) if (!fs.existsSync(a.path)) throw new Error(`Missing audio on disk: ${a.path}`);

const dcStr = JSON.stringify(draftContent);
if (!dcStr.endsWith('"fps":{"num":0,"den":1}}}')) throw new Error('Unexpected closing tail!');
fs.writeFileSync(`${OUT_DIR}/draft_content.json`, dcStr, 'utf8');
fs.writeFileSync(`${OUT_DIR}/draft_meta_info.json`, JSON.stringify(draftMeta), 'utf8');
fs.writeFileSync(`${OUT_DIR}/draft_virtual_store.json`, JSON.stringify(draftVirtual), 'utf8');

const summary = {
  status: 'PASS',
  draft_name: DRAFT_NAME,
  total_dur_sec: +(TOTAL_DUR_US / 1e6).toFixed(3),
  total_dur_us: TOTAL_DUR_US,
  broll_pct: +((brollUs / (brollUs + huykUs)) * 100).toFixed(1),
  huyk_pct: +((huykUs / (brollUs + huykUs)) * 100).toFixed(1),
  track_count: tracks.length,
  track0_segments: t0Segs.length,
  unique_video_clips: usedBodyFiles.size,
  subtitles: subSegs.length,
  headlines: HEADLINES.length,
  transitions: materials.transitions.length,
  sfx: sfxSegs.length,
  meta_items: metaItems.length,
  materials_bytes: totalMaterialsBytes,
  draft_content_bytes: Buffer.byteLength(dcStr, 'utf8'),
};
fs.writeFileSync(`${OUT_DIR}/summary.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
