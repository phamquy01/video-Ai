#!/usr/bin/env node
/**
 * Build CapCut Desktop v10.0.0 ("197.0.0") project: "12 - dị ứng vàng"
 *
 * Production Spec:
 *  - Keeps ALL 11 HuyK talking-head segments (cleaned of old top headers & old bottom subtitles, 0ms lip-sync)
 *  - Replaces 100% of non-HuyK scenes with 37 freshly sourced, 2fps-QC-verified HD Douyin clips
 *    (sharpest 1080p/2K/4K literal visuals prioritized at the opening)
 *  - Official 5-layer HuyK Thumbnail on frames 0..1 (0..66,666 us) + Tách feather mask + draft_cover.jpg
 *  - Official HuyK Outro: E:/Outtro/0716 (1).mov (2,233,333 us, volume 1.0) entered via "Kéo vào" + Whoosh SFX
 *  - 92 rebuilt native CapCut subtitles (UTM Bebas 5.0pt, ALL CAPS, #FFFFFF, black stroke 0.10,
 *    has_shadow: false, y = -0.46875, line_max_width: 0.82, zero split compound words)
 *  - 10 3-tier staggered kinetic high-contrast display cards (check_flag: 31):
 *      Tier 1: Solid Accent Tag Pill (UTM AvoBold 4.6pt, y=+0.78)
 *      Tier 2: Deep Obsidian Card Line 1 (UTM Swiss 721 Black Condensed 8.4pt, y=+0.65, +0.18s stagger)
 *      Tier 3: Vibrant Inverted Punch Bar Line 2 (UTM Swiss 721 Black Condensed 8.8pt, y=+0.51, +0.42s stagger)
 *      Animated via 7 locally cached ruchang_fav effects (Pop vào, Nhảy nhẹ, Thu nhỏ 2, Trượt từ trái hiện ra, Trượt lên, Trượt vào)
 *  - 6 tasteful cached "Kéo vào" transitions on key chapter/topic pivots + Outro
 *  - Continuous original MP4 voice+BGM audio (source 33,333..124,733,333 us -> target 66,666..124,766,666 us, 0ms drift)
 */

import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const FFPROBE = 'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';

const SCRATCH_ROOT = 'C:/Users/dochu/.gemini/antigravity/brain/7469bfff-7aba-4dbb-a3e1-6b3b3fe04cb7/scratch';
const SUBS_PATH = path.join(SCRATCH_ROOT, 'subtitles_12_di_ung_vang.json');
const OUT_DIR = path.join(SCRATCH_ROOT, 'generated_12_di_ung_vang');
const CHUNKS_DIR = path.join(OUT_DIR, 'chunks');
fs.mkdirSync(CHUNKS_DIR, { recursive: true });

const PROJECT_DIR = 'D:/K4/T12/12/A2 - di ung vang';
const ORIG_MP4 = `${PROJECT_DIR}/Mọi người có hay bị ngứa khi đeo vàng không-… Xem thêm.mp4`;
const HUYK_DIR = `${PROJECT_DIR}/huyk_clean`;
const BROLL_DIR = `${PROJECT_DIR}/douyin_fresh/clean`;
const THUMB_DIR = `${PROJECT_DIR}/thumb`;
const OUTRO_MOV = 'E:/Outtro/0716 (1).mov';
const HUYK_CUTOUT = 'E:/Ảnh THUM OK/ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png';
const ORANGE_BAR = 'E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png';

// Exact identifiers from existing CapCut draft "12 - dị ứng vàng"
const DRAFT_ID = '1C074B0E-1606-4da9-9331-279EBC1C169D';
const DRAFT_CONTENT_ID = '801C8A3D-7ECE-421a-9A5E-B5F21167EA15';
const DRAFT_NAME = '12 - dị ứng vàng';
const DRAFT_FOLD_PATH = `C:/Users/dochu/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft/${DRAFT_NAME}`;
const ORIG_LOCAL_MAT_ID = '6222b7be-7bd6-43a8-bb6d-fa54ceec6632';

// Fonts (verify on disk!)
function resolveFont(candidates) {
  const dirs = [
    'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts',
    'C:/Windows/Fonts',
  ];
  for (const d of dirs) {
    for (const c of candidates) {
      const p = `${d}/${c}`;
      if (fs.existsSync(p)) return p;
    }
  }
  throw new Error(`Font not found on disk: ${candidates.join(', ')}`);
}
const FONT_BEBAS = resolveFont(['UTM Bebas.ttf']);
const FONT_AVO_BOLD = resolveFont(['UTM AvoBold.ttf', 'UTM Avo Bold.ttf', 'arialbd.ttf']);
const FONT_SWISS_BLACK = resolveFont([
  'UTM Swiss 721 Black Condensed.ttf',
  'UTM Swiss CondensedBold.ttf',
  'UTM AvoBold.ttf',
  'arialbd.ttf',
]);

// Verified locally cached CapCut effects / animations / masks / SFX (extracted from user's own CapCut drafts)
const CACHED_ANIMS = {
  popIn: {
    name: 'Pop vào',
    id: '7646374105163287828',
    resource_id: '7646374105163287828',
    third_resource_id: '0',
    duration: 500000,
    anim_adjust_params: null,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7646374105163287828/623f1b5e6ad1ccf4d5b0cc963646986d',
  },
  lightJump: {
    name: 'Nhảy nhẹ',
    id: '7563492361758690577',
    resource_id: '7563492361758690577',
    third_resource_id: '0',
    duration: 550000,
    anim_adjust_params: null,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7563492361758690577/de0c512c1d5b2b33eacdb1761686af35',
  },
  shrinkIn2: {
    name: 'Thu nhỏ 2',
    id: '7054480742507614722',
    resource_id: '7054480742507614722',
    third_resource_id: '7054480742507614722',
    duration: 550000,
    anim_adjust_params: { direction: '', anim_mode: 'all' },
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7054480742507614722/d57145a34871f239c1512d7c748e3131',
  },
  slideLeft: {
    name: 'Trượt từ trái hiện ra',
    id: '7646372350715268373',
    resource_id: '7646372350715268373',
    third_resource_id: '0',
    duration: 450000,
    anim_adjust_params: null,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7646372350715268373/c7b4fe8873ef1935753b6f9146490069',
  },
  slideUp: {
    name: 'Trượt lên',
    id: '6763470111253729803',
    resource_id: '6763470111253729803',
    third_resource_id: '6763470111253729803',
    duration: 500000,
    anim_adjust_params: null,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6763470111253729803/7369b47c2bd5267948b0422f69f686c0',
  },
  slideIn: {
    name: 'Trượt vào',
    id: '7642258689478429970',
    resource_id: '7642258689478429970',
    third_resource_id: '0',
    duration: 500000,
    anim_adjust_params: null,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7642258689478429970/b64b8f50e26f99fcc1d8a14e69855e36',
  },
  fadeRise: {
    name: 'Mờ dâng hiện ra',
    id: '7629344963611872528',
    resource_id: '7629344963611872528',
    third_resource_id: '0',
    duration: 500000,
    anim_adjust_params: null,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7629344963611872528/e890c356eb0cbe2263ea43d827b57fc1',
  },
};

const CACHED_KEO_VAO = {
  name: 'Kéo vào',
  effect_id: '6724226861666144779',
  resource_id: '6724226861666144779',
  third_resource_id: '6724226861666144779',
  category_id: '100000',
  path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32',
};

const CACHED_TACH_MASK = {
  name: 'Tách',
  resource_id: '7374020197990011409',
  path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/1068046536/4c6a0ef5de6a844342d40330e00c59eb',
};

const CACHED_WHOOSH = {
  name: 'WhooshCartoon CTE02_88.2',
  effect_id: '7571292748121573385',
  path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/3f571711043595f7100c74eb6c88ab39.mp3',
  durUs: 533333,
};

// Deterministic UUID generators
const SEED = 'capcut-12-di-ung-vang-douyin-v2';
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
function md5Hex(s) {
  return crypto.createHash('md5').update(String(s)).digest('hex');
}
function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return [
    parseInt(c.slice(0, 2), 16) / 255,
    parseInt(c.slice(2, 4), 16) / 255,
    parseInt(c.slice(4, 6), 16) / 255,
  ];
}
function snapUs(sec) {
  return Math.round(sec * 30) * 1000000 / 30;
}
function toUs(sec) {
  return Math.round(sec * 1_000_000);
}

// Probe real disk media via ffprobe
const probeCache = new Map();
function probeMedia(filePath) {
  if (probeCache.has(filePath)) return probeCache.get(filePath);
  if (!fs.existsSync(filePath)) throw new Error(`Missing media file on disk: ${filePath}`);
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const isImage = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
  const raw = execFileSync(FFPROBE, [
    '-v', 'error',
    '-show_entries', 'stream=codec_type,width,height,duration:format=duration',
    '-of', 'json', filePath
  ], { encoding: 'utf8' });
  const j = JSON.parse(raw);
  const vStream = (j.streams || []).find((s) => s.codec_type === 'video');
  const aStream = (j.streams || []).find((s) => s.codec_type === 'audio');
  const durSec = isImage ? 10800 : parseFloat(j.format?.duration || vStream?.duration || '0');
  const durUs = isImage ? 10800000000 : Math.floor(durSec * 1_000_000);
  const info = {
    path: filePath.replace(/\\/g, '/'),
    name: path.basename(filePath),
    type: isImage ? 'photo' : 'video',
    width: vStream?.width || 1080,
    height: vStream?.height || 1920,
    hasAudio: Boolean(aStream),
    durUs,
    size: stat.size,
  };
  probeCache.set(filePath, info);
  return info;
}

// =========================================================================
// TIMELINE CONSTANTS (exact 30fps grid)
// =========================================================================
const THUMB_DUR_US = 66666; // 2 frames (0..66,666 us)
const BODY_SRC_START_SEC = 0.033333; // matches original draft source start (33,333 us)
const BODY_SRC_END_SEC = 124.733333; // exact end of HuyK #11 (124,733,333 us)
const BODY_DUR_US = 124700000; // exact 124.700s

// Exact 48 body cuts on Track 0 (37 fresh Douyin B-roll + 11 cleaned HuyK clips)
// Every cut is contiguous in source_t from 0.033333 to 124.733333!
const BODY_PLAN = [
  // Gap 1 (0.033 - 3.000s) — TOP PRIORITY ULTRA-SHARP OPENER!
  { kind: 'broll', file: `${BROLL_DIR}/b01_opener_clasp.mp4`,       s: 0.033333,   e: 1.600000 },
  { kind: 'broll', file: `${BROLL_DIR}/b02_opener_wrist_rash.mp4`,  s: 1.600000,   e: 3.000000 },
  // HUYK #1 (3.000 - 7.367s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_01.mp4`,                 s: 3.000000,   e: 7.366667 },
  // Gap 2 (7.367 - 11.200s)
  { kind: 'broll', file: `${BROLL_DIR}/b03_neck_rash.mp4`,          s: 7.366667,   e: 9.266667 },
  { kind: 'broll', file: `${BROLL_DIR}/b04_gold_counter_chk.mp4`,   s: 9.266667,   e: 11.200000 },
  // HUYK #2 (11.200 - 13.867s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_02.mp4`,                 s: 11.200000,  e: 13.866667 },
  // Gap 3 (13.867 - 16.200s)
  { kind: 'broll', file: `${BROLL_DIR}/b05_gold_beauty.mp4`,        s: 13.866667,  e: 16.200000 },
  // HUYK #3 (16.200 - 19.300s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_03.mp4`,                 s: 16.200000,  e: 19.300000 },
  // Gap 4 (19.300 - 21.433s)
  { kind: 'broll', file: `${BROLL_DIR}/b06_wrist_hives.mp4`,        s: 19.300000,  e: 21.433333 },
  // HUYK #4 (21.433 - 24.200s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_04.mp4`,                 s: 21.433333,  e: 24.200000 },
  // Gap 5 (24.200 - 29.500s)
  { kind: 'broll', file: `${BROLL_DIR}/b07_red_fingers_4k.mp4`,     s: 24.200000,  e: 26.866667 },
  { kind: 'broll', file: `${BROLL_DIR}/b08_gold_peony_macro.mp4`,   s: 26.866667,  e: 29.500000 },
  // HUYK #5 (29.500 - 34.167s) -> TRANSITION #1 ("Kéo vào" 0.33s) into CH. 01
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_05.mp4`,                 s: 29.500000,  e: 34.166667, transOutUs: 333333, whooshVol: 0.25 },
  // Gap 6 (34.167 - 50.433s) — CHAPTER 01: 24K (99,99%) vs 18K (75%)
  { kind: 'broll', file: `${BROLL_DIR}/b09_gold_types_tray.mp4`,    s: 34.166667,  e: 36.200000 },
  { kind: 'broll', file: `${BROLL_DIR}/b10_24k_matte_4k.mp4`,       s: 36.200000,  e: 38.000000 },
  { kind: 'broll', file: `${BROLL_DIR}/b11_24k_bars_tray_4k.mp4`,   s: 38.000000,  e: 40.200000 },
  { kind: 'broll', file: `${BROLL_DIR}/b12_24k_peony_2.mp4`,        s: 40.200000,  e: 41.800000 },
  // -> TRANSITION #2 ("Kéo vào" 0.33s) switching from 24K -> 18K!
  { kind: 'broll', file: `${BROLL_DIR}/b13_24k_9999_bar_4k.mp4`,    s: 41.800000,  e: 45.033333, transOutUs: 333333 },
  { kind: 'broll', file: `${BROLL_DIR}/b14_18k_au750.mp4`,          s: 45.033333,  e: 47.800000 },
  { kind: 'broll', file: `${BROLL_DIR}/b15_18k_vs_999.mp4`,         s: 47.800000,  e: 50.433333 },
  // HUYK #6 (50.433 - 53.467s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_06.mp4`,                 s: 50.433333,  e: 53.466667 },
  // Gap 7 (53.467 - 69.900s) — 10K/14K Alloys, Goldsmithing, Nickel Allergy
  { kind: 'broll', file: `${BROLL_DIR}/b16_14k_white_chains.mp4`,   s: 53.466667,  e: 56.033333 },
  { kind: 'broll', file: `${BROLL_DIR}/b17_melt_gold_4k.mp4`,       s: 56.033333,  e: 58.666667 },
  { kind: 'broll', file: `${BROLL_DIR}/b18_rose_gold_color.mp4`,    s: 58.666667,  e: 61.500000 },
  { kind: 'broll', file: `${BROLL_DIR}/b19_18k_stone_set_4k.mp4`,   s: 61.500000,  e: 64.200000 },
  { kind: 'broll', file: `${BROLL_DIR}/b20_alloy_ring_4k.mp4`,      s: 64.200000,  e: 67.000000 },
  // -> TRANSITION #3 ("Kéo vào" 0.33s) into CH. 02
  { kind: 'broll', file: `${BROLL_DIR}/b21_ear_allergy.mp4`,        s: 67.000000,  e: 69.900000, transOutUs: 333333, whooshVol: 0.25 },
  // HUYK #7 (69.900 - 71.933s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_07.mp4`,                 s: 69.900000,  e: 71.933333 },
  // Gap 8 (71.933 - 80.600s) — CHAPTER 02: Sweat, Perfume, Lotion, Plating, Skin
  { kind: 'broll', file: `${BROLL_DIR}/b22_24k_clean_wear.mp4`,     s: 71.933333,  e: 74.100000 },
  { kind: 'broll', file: `${BROLL_DIR}/b23_perfume_spray.mp4`,      s: 74.100000,  e: 75.900000 },
  { kind: 'broll', file: `${BROLL_DIR}/b24_lotion_bracelet.mp4`,    s: 75.900000,  e: 77.400000 },
  { kind: 'broll', file: `${BROLL_DIR}/b25_oxidized_plating.mp4`,   s: 77.400000,  e: 79.000000 },
  { kind: 'broll', file: `${BROLL_DIR}/b26_skin_dermatitis.mp4`,    s: 79.000000,  e: 80.600000 },
  // HUYK #8 (80.600 - 83.600s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_08.mp4`,                 s: 80.600000,  e: 83.600000 },
  // Gap 9 (83.600 - 89.000s) — Cannot conclude fake by symptoms alone
  { kind: 'broll', file: `${BROLL_DIR}/b27_loupe_hallmark.mp4`,     s: 83.600000,  e: 86.266667 },
  // -> TRANSITION #4 ("Kéo vào" 0.33s) into CH. 03
  { kind: 'broll', file: `${BROLL_DIR}/b28_loupe_led_check.mp4`,    s: 86.266667,  e: 89.000000, transOutUs: 333333, whooshVol: 0.25 },
  // HUYK #9 (89.000 - 92.233s)
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_09.mp4`,                 s: 89.000000,  e: 92.233333 },
  // Gap 10 (92.233 - 104.867s) — CHAPTER 03: Remove jewelry, rest skin, dermatologist
  { kind: 'broll', file: `${BROLL_DIR}/b29_box_remove_1_2k.mp4`,    s: 92.233333,  e: 94.766667 },
  { kind: 'broll', file: `${BROLL_DIR}/b30_box_store_2_2k.mp4`,     s: 94.766667,  e: 97.000000 },
  { kind: 'broll', file: `${BROLL_DIR}/b31_neck_allergy_2.mp4`,     s: 97.000000,  e: 100.000000 },
  { kind: 'broll', file: `${BROLL_DIR}/b32_derm_doctor_1.mp4`,      s: 100.000000, e: 102.500000 },
  { kind: 'broll', file: `${BROLL_DIR}/b33_derm_screen_2.mp4`,      s: 102.500000, e: 104.866667 },
  // HUYK #10 (104.867 - 108.667s) -> TRANSITION #5 ("Kéo vào" 0.33s) into XRF Testing
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_10.mp4`,                 s: 104.866667, e: 108.666667, transOutUs: 333333, whooshVol: 0.25 },
  // Gap 11 (108.667 - 118.800s) — XRF Spectrometer Testing & Conclusion
  { kind: 'broll', file: `${BROLL_DIR}/b34_xrf_machine_in.mp4`,     s: 108.666667, e: 111.500000 },
  { kind: 'broll', file: `${BROLL_DIR}/b35_xrf_spectrum.mp4`,       s: 111.500000, e: 114.400000 },
  { kind: 'broll', file: `${BROLL_DIR}/b36_xrf_table.mp4`,          s: 114.400000, e: 116.400000 },
  { kind: 'broll', file: `${BROLL_DIR}/b37_soft_gold_wrist.mp4`,    s: 116.400000, e: 118.800000 },
  // HUYK #11 (118.800 - 124.733s) -> TRANSITION #6 ("Kéo vào" 0.467s) + Official Whoosh SFX into Outro!
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_11.mp4`,                 s: 118.800000, e: 124.733333, transOutUs: 466666, whooshVol: 1.0 },
];

// 10 3-Tier Staggered Kinetic High-Contrast Display Cards (source_t seconds)
// Positioned strictly in upper safe band above HuyK's hair (hair top ~y=+0.37):
//   Tier 1 (Solid Tag Pill):        y = +0.78, UTM AvoBold 4.6pt
//   Tier 2 (Obsidian Glass Line 1): y = +0.65, UTM Swiss 721 Black Condensed 8.4pt
//   Tier 3 (Inverted Punch Line 2): y = +0.51, UTM Swiss 721 Black Condensed 8.8pt
const EDITORIAL_CALLOUTS = [
  {
    s: 0.033, e: 4.860,
    badge: 'THẮC MẮC PHỔ BIẾN', badgeBg: '#D92D3A', badgeFg: '#FFFFFF', badgeAnim: 'slideLeft',
    line1: 'ĐEO VÀNG BỊ NGỨA', line1Anim: 'slideUp', line1DelaySec: 0.18,
    line2: 'CÓ PHẢI VÀNG GIẢ?', line2Bg: '#FFD633', line2Fg: '#0D1017', line2Anim: 'lightJump', line2DelaySec: 0.42,
  },
  {
    s: 19.350, e: 24.180,
    badge: 'SỰ THẬT CẦN BIẾT', badgeBg: '#FFD633', badgeFg: '#0D1017', badgeAnim: 'popIn',
    line1: 'CHƯA CHẮC ĐÃ LÀ', line1Anim: 'slideIn', line1DelaySec: 0.18,
    line2: 'VÀNG GIẢ!', line2Bg: '#FFD633', line2Fg: '#0D1017', line2Anim: 'shrinkIn2', line2DelaySec: 0.42,
  },
  {
    s: 34.180, e: 44.980,
    badge: '01 • HÀM LƯỢNG VÀNG', badgeBg: '#FFD633', badgeFg: '#0D1017', badgeAnim: 'slideLeft',
    line1: 'VÀNG 24K (4 SỐ 9)', line1Anim: 'slideUp', line1DelaySec: 3.82, // 38.00s right when HuyK says "vàng 24K"
    line2: '99,99% NGUYÊN CHẤT', line2Bg: '#FFD633', line2Fg: '#0D1017', line2Anim: 'popIn', line2DelaySec: 4.08,
  },
  {
    s: 45.050, e: 53.450,
    badge: '01 • CÔNG THỨC 18K', badgeBg: '#FFD633', badgeFg: '#0D1017', badgeAnim: 'slideLeft',
    line1: '18 ÷ 24 = 75% VÀNG',
    line1Spans: [
      { text: '18 ÷ 24 = ', color: '#FFFFFF' },
      { text: '75% VÀNG', color: '#FFD633' },
    ],
    line1Anim: 'slideIn', line1DelaySec: 0.18,
    line2: '25% KIM LOẠI PHA', line2Bg: '#D92D3A', line2Fg: '#FFFFFF', line2Anim: 'lightJump', line2DelaySec: 0.42,
  },
  {
    s: 53.480, e: 62.250,
    badge: 'VÀNG 10K • 14K • 18K', badgeBg: '#FFD633', badgeFg: '#0D1017', badgeAnim: 'popIn',
    line1: 'PHA HỢP KIM ĐỂ', line1Anim: 'slideUp', line1DelaySec: 0.18,
    line2: 'TĂNG CỨNG & TẠO MÀU', line2Bg: '#FFD633', line2Fg: '#0D1017', line2Anim: 'shrinkIn2', line2DelaySec: 0.42,
  },
  {
    s: 64.150, e: 69.880,
    badge: 'LƯU Ý DỊ ỨNG', badgeBg: '#D92D3A', badgeFg: '#FFFFFF', badgeAnim: 'popIn',
    line1: 'HỢP KIM CHỨA NIKEN',
    line1Spans: [
      { text: 'HỢP KIM CHỨA ', color: '#FFFFFF' },
      { text: 'NIKEN', color: '#FF7B72' },
    ],
    line1Anim: 'slideIn', line1DelaySec: 0.18,
    line2: 'DỄ KÍCH ỨNG DA', line2Bg: '#D92D3A', line2Fg: '#FFFFFF', line2Anim: 'lightJump', line2DelaySec: 0.42,
  },
  {
    s: 69.920, e: 80.580,
    badge: '02 • NGUYÊN NHÂN KHÁC', badgeBg: '#D92D3A', badgeFg: '#FFFFFF', badgeAnim: 'slideLeft',
    line1: 'MỒ HÔI • MỸ PHẨM', line1Anim: 'slideUp', line1DelaySec: 4.18, // 74.10s right when listing sweat/cosmetics
    line2: 'LỚP MẠ • CƠ ĐỊA DA', line2Bg: '#FFD633', line2Fg: '#0D1017', line2Anim: 'popIn', line2DelaySec: 4.44,
  },
  {
    s: 89.020, e: 97.000,
    badge: '03 • CÁCH XỬ LÝ', badgeBg: '#22C55E', badgeFg: '#0D1017', badgeAnim: 'slideLeft',
    line1: 'BƯỚC 1: THÁO TRANG SỨC',
    line1Spans: [
      { text: 'BƯỚC 1: ', color: '#34D399' },
      { text: 'THÁO TRANG SỨC', color: '#FFFFFF' },
    ],
    line1Anim: 'slideUp', line1DelaySec: 3.20, // 92.22s right at "Trước tiên..."
    line2: 'ĐỂ DA HỒI PHỤC HẲN', line2Bg: '#34D399', line2Fg: '#0D1017', line2Anim: 'lightJump', line2DelaySec: 3.46,
  },
  {
    s: 99.850, e: 104.850,
    badge: '03 • CÁCH XỬ LÝ', badgeBg: '#22C55E', badgeFg: '#0D1017', badgeAnim: 'popIn',
    line1: 'BƯỚC 2: KHÁM DA LIỄU',
    line1Spans: [
      { text: 'BƯỚC 2: ', color: '#34D399' },
      { text: 'KHÁM DA LIỄU', color: '#FFFFFF' },
    ],
    line1Anim: 'slideIn', line1DelaySec: 0.18,
    line2: 'NẾU NGỨA KÉO DÀI', line2Bg: '#D92D3A', line2Fg: '#FFFFFF', line2Anim: 'shrinkIn2', line2DelaySec: 0.42,
  },
  {
    s: 108.680, e: 118.780,
    badge: 'KIỂM CHỨNG CHÍNH XÁC', badgeBg: '#22C55E', badgeFg: '#0D1017', badgeAnim: 'slideLeft',
    line1: 'ĐO QUANG PHỔ (XRF)',
    line1Spans: [
      { text: 'ĐO QUANG PHỔ ', color: '#FFFFFF' },
      { text: '(XRF)', color: '#34D399' },
    ],
    line1Anim: 'slideUp', line1DelaySec: 0.18,
    line2: 'BIẾT RÕ THÀNH PHẦN', line2Bg: '#34D399', line2Fg: '#0D1017', line2Anim: 'lightJump', line2DelaySec: 0.42,
  },
];

// Helper: convert source seconds -> CapCut target timeline microseconds
function srcSecToTgtUs(sec) {
  return THUMB_DUR_US + Math.round((sec - BODY_SRC_START_SEC) * 1_000_000);
}

// =========================================================================
// BUILD MATERIALS & META REGISTRY
// =========================================================================
const materials = {
  flowers: [], videos: [], tail_leaders: [], audios: [], images: [], texts: [],
  effects: [], stickers: [], canvases: [], transitions: [], audio_effects: [],
  audio_fades: [], beats: [], material_animations: [], placeholders: [],
  placeholder_infos: [], speeds: [], common_mask: [], chromas: [],
  text_templates: [], realtime_denoises: [], audio_pannings: [],
  audio_pitch_shifts: [], video_trackings: [], hsl: [], drafts: [],
  color_curves: [], hsl_curves: [], primary_color_wheels: [], log_color_wheels: [],
  video_effects: [], ai_text_effects: [], ai_generate_holders: [],
  audio_balances: [], handwrites: [], manual_deformations: [], manual_beautys: [],
  plugin_effects: [], sound_channel_mappings: [], green_screens: [], shapes: [],
  material_colors: [], digital_humans: [], digital_human_model_dressing: [],
  smart_crops: [], ai_translates: [], audio_track_indexes: [], loudnesses: [],
  vocal_beautifys: [], vocal_separations: [], smart_relights: [], time_marks: [],
  multi_language_refs: [], video_shadows: [], video_strokes: [], video_radius: [],
};

const nowSec = Math.floor(Date.now() / 1000);
const nowUs = nowSec * 1_000_000;
const metaByPath = new Map();
const metaItems = [];
const segmentExtraInfo = [];
let totalMaterialsBytes = 0;

function registerMetaMedia(info, forcedLocalId = null) {
  const key = info.path.toLowerCase();
  if (metaByPath.has(key)) return metaByPath.get(key);
  const id = forcedLocalId || nextMetaId();
  metaByPath.set(key, id);
  totalMaterialsBytes += info.size || 0;
  metaItems.push({
    ai_group_type: '',
    create_time: nowSec,
    duration: info.type === 'photo' ? 5000000 : info.durUs,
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

function addVideoMaterial(info, localMatId) {
  const id = nextUuid();
  const isPhoto = info.type === 'photo';
  materials.videos.push({
    id,
    unique_id: md5Hex(`${info.path}:${info.type}:${info.width}x${info.height}`),
    type: info.type,
    duration: isPhoto ? 10800000000 : info.durUs,
    path: info.path,
    media_path: '',
    local_id: '',
    has_audio: isPhoto ? false : info.hasAudio,
    reverse_path: '',
    intensifies_path: '',
    reverse_intensifies_path: '',
    intensifies_audio_path: '',
    cartoon_path: '',
    width: info.width,
    height: info.height,
    category_id: '',
    category_name: 'local',
    material_id: '',
    material_name: info.name,
    material_url: '',
    crop: {
      upper_left_x: 0.0, upper_left_y: 0.0,
      upper_right_x: 1.0, upper_right_y: 0.0,
      lower_left_x: 0.0, lower_left_y: 1.0,
      lower_right_x: 1.0, lower_right_y: 1.0,
    },
    crop_ratio: 'free',
    audio_fade: null,
    crop_scale: 1.0,
    extra_type_option: 0,
    stable: { stable_level: 0, matrix_path: '', time_range: { start: 0, duration: 0 } },
    matting: {
      flag: 0, path: '', interactiveTime: [], has_use_quick_brush: false, strokes: [],
      has_use_quick_eraser: false, expansion: 0, feather: 0, reverse: false,
      custom_matting_id: '', enable_matting_stroke: false, is_clould: false,
      mask_video_path: '', cloud_product_fps: 0.0, usage: '',
    },
    source: 0, source_platform: 0, formula_id: '', check_flag: 62978047,
    video_algorithm: {
      algorithms: [], time_range: null, path: '', gameplay_configs: [],
      ai_in_painting_config: [], complement_frame_config: null, motion_blur_config: null,
      deflicker: null, noise_reduction: null, quality_enhance: null, super_resolution: null,
      ai_background_configs: [], smart_complement_frame: null, aigc_generate: null,
      aigc_generate_list: [], mouth_shape_driver: null, ai_expression_driven: null,
      ai_motion_driven: null, image_interpretation: null,
      story_video_modify_video_config: {
        task_id: '', is_overwrite_last_video: false, tracker_task_id: '',
        generate_id: '', generate_card_id: '',
      },
      skip_algorithm_index: [],
    },
    is_unified_beauty_mode: false, is_set_beauty_mode: false, object_locked: null,
    smart_motion: null, multi_camera_info: null, freeze: null, picture_from: 'none',
    picture_set_category_id: '', picture_set_category_name: '', team_id: '',
    local_material_id: localMatId,
    origin_material_id: '', request_id: '', has_sound_separated: false,
    is_text_edit_overdub: false, is_ai_generate_content: false,
    is_video_copilot_aigc_content: false, aigc_type: 'none', is_copyright: false,
    aigc_history_id: '', aigc_item_id: '', local_material_from: '',
    smart_match_info: null, beauty_face_preset_infos: [], beauty_body_preset_id: '',
    beauty_face_auto_preset: { preset_id: '', name: '', rate_map: '', scene: '' },
    beauty_face_auto_preset_infos: [], beauty_body_auto_preset: null,
    live_photo_timestamp: -1, live_photo_cover_path: '', content_feature_info: null,
    corner_pin: null, surface_trackings: [],
    video_mask_stroke: {
      resource_id: '', path: '', type: '', color: '', size: 0.0, alpha: 0.0,
      distance: 0.0, texture: 0.0, horizontal_shift: 0.0, vertical_shift: 0.0,
    },
    video_mask_shadow: {
      resource_id: '', path: '', color: '', alpha: 0.0, blur: 0.0, distance: 0.0, angle: 0.0,
    },
    pre_applied_vip_materials: [], workflow_node_id: '',
  });
  return id;
}

function addVideoHelpers(speedVal = 1.0) {
  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const canvasId = nextUuid();
  const channelId = nextUuid();
  const colorId = nextUuid();
  const loudnessId = nextUuid();
  const vocalId = nextUuid();

  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: speedVal, curve_speed: null });
  materials.placeholder_infos.push({
    id: placeholderId, type: 'placeholder_info', meta_type: 'none',
    res_path: '', res_text: '', error_path: '', error_text: '',
  });
  materials.canvases.push({
    id: canvasId, type: 'canvas_color', color: '', blur: 0.0, image: '',
    album_image: '', image_id: '', image_name: '', source_platform: 0, team_id: '',
  });
  materials.sound_channel_mappings.push({
    id: channelId, type: 'none', audio_channel_mapping: 0, is_config_open: false,
  });
  materials.material_colors.push({
    id: colorId, is_color_clip: false, is_gradient: false, solid_color: '',
    gradient_colors: [], gradient_percents: [], gradient_angle: 90.0, width: 0.0, height: 0.0,
  });
  materials.loudnesses.push({
    id: loudnessId, enable: false, time_range: null, file_id: '',
    target_loudness: 0.0, loudness_param: null,
  });
  materials.vocal_separations.push({
    id: vocalId, type: 'vocal_separation', choice: 0, removed_sounds: [],
    time_range: null, production_path: '', final_algorithm: '', enter_from: '',
  });
  return [speedId, placeholderId, canvasId, channelId, colorId, loudnessId, vocalId];
}

function addKeoVaoTransition(durUs) {
  const id = nextUuid();
  materials.transitions.push({
    category_id: CACHED_KEO_VAO.category_id,
    category_name: '',
    duration: durUs,
    effect_id: CACHED_KEO_VAO.effect_id,
    id,
    is_overlap: false,
    name: CACHED_KEO_VAO.name,
    path: CACHED_KEO_VAO.path,
    platform: 'all',
    request_id: '',
    resource_id: CACHED_KEO_VAO.resource_id,
    source_platform: 1,
    third_resource_id: CACHED_KEO_VAO.third_resource_id,
    type: 'transition',
  });
  return id;
}

function addTachMask(centerY, feather = 0.28) {
  const id = nextUuid();
  materials.common_mask.push({
    config: {
      aspectRatio: 1.0,
      centerX: 0.0,
      centerY: Number(centerY.toFixed(6)),
      expansion: 0.0,
      feather,
      height: 0.5,
      invert: false,
      rotation: 0.0,
      roundCorner: 0.0,
      width: 1.0,
    },
    id,
    name: CACHED_TACH_MASK.name,
    path: CACHED_TACH_MASK.path,
    platform: 'all',
    resource_id: CACHED_TACH_MASK.resource_id,
    resource_type: 'linear',
    source_platform: 1,
    type: 'mask',
  });
  return id;
}

function makeVideoSegment(opts) {
  const segId = opts.segId || nextUuid();
  const refs = addVideoHelpers(opts.speed ?? 1.0);
  if (opts.maskId) refs.push(opts.maskId);
  if (opts.transId) refs.push(opts.transId);
  return {
    id: segId,
    source_timerange: { start: opts.srcStartUs, duration: opts.srcDurUs },
    target_timerange: { start: opts.tgtStartUs, duration: opts.tgtDurUs },
    render_timerange: { start: 0, duration: 0 },
    desc: opts.desc || '',
    state: 0,
    speed: opts.speed ?? 1.0,
    is_loop: false,
    is_tone_modify: false,
    reverse: false,
    intensifies_audio: false,
    cartoon: false,
    volume: opts.volume ?? 0.0,
    last_nonzero_volume: 1.0,
    clip: {
      scale: { x: opts.scale ?? 1.0, y: opts.scale ?? 1.0 },
      rotation: 0.0,
      rotation3d: [],
      transform: { x: opts.tx ?? 0.0, y: opts.ty ?? 0.0 },
      flip: { vertical: false, horizontal: false },
      alpha: 1.0,
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: opts.materialId,
    extra_material_refs: refs,
    render_index: opts.renderIndex ?? 0,
    keyframe_refs: [],
    enable_lut: true,
    enable_adjust: true,
    enable_hsl: false,
    visible: true,
    group_id: '',
    enable_color_curves: true,
    enable_hsl_curves: true,
    track_render_index: opts.trackRenderIndex,
    hdr_settings: { mode: 1, intensity: 1.0, nits: 1000 },
    hdr_vivid_settings: null,
    enable_color_wheels: true,
    track_attribute: 0,
    is_placeholder: false,
    template_id: '',
    enable_smart_color_adjust: false,
    template_scene: 'default',
    common_keyframes: [],
    caption_info: null,
    responsive_layout: {
      enable: false, target_follow: '', size_layout: 0,
      horizontal_pos_layout: 0, vertical_pos_layout: 0,
    },
    enable_color_match_adjust: false,
    enable_color_correct_adjust: false,
    enable_adjust_mask: false,
    raw_segment_id: '',
    lyric_keyframes: null,
    enable_video_mask: true,
    digital_human_template_group_id: '',
    color_correct_alg_result: '',
    source: 'segmentsourcenormal',
    enable_mask_stroke: false,
    enable_mask_shadow: false,
    enable_color_adjust_pro: false,
    segment_color_tag: '',
    lumi_occlusion: null,
  };
}

function addTextMaterialAndAnim(opts) {
  const id = nextUuid();
  const animId = nextUuid();
  const isSub = opts.kind === 'subtitle';
  const colorHex = opts.colorHex || '#FFFFFF';
  const fontSize = opts.fontSize ?? 5.0;
  const fontPath = opts.fontPath;
  const borderWidth = opts.borderWidth ?? (isSub ? 0.10 : 0.072);
  const useShadow = Boolean(opts.hasShadow);

  const makeStyle = (start, end, hex) => {
    const entry = {
      fill: { content: { render_type: 'solid', solid: { color: hexToRgb(hex) } } },
      font: { path: fontPath, id: '' },
      size: fontSize,
      useLetterColor: true,
      range: [start, end],
    };
    if (borderWidth > 0) {
      entry.strokes = [{
        content: { render_type: 'solid', solid: { color: [0.0, 0.0, 0.0] } },
        width: borderWidth,
        mode: 0,
      }];
    }
    return entry;
  };

  let styles;
  if (opts.spans && opts.spans.length > 0) {
    let pos = 0;
    styles = opts.spans.map((sp) => {
      const st = pos;
      pos += sp.text.length;
      return makeStyle(st, pos, sp.color);
    });
    if (pos !== opts.text.length) {
      throw new Error(`Span length mismatch for "${opts.text}": ${pos} !== ${opts.text.length}`);
    }
  } else {
    styles = [makeStyle(0, opts.text.length, colorHex)];
  }

  const bg = opts.bg || null;
  materials.texts.push({
    recognize_task_id: '',
    id,
    name: '',
    recognize_text: '',
    recognize_model: '',
    punc_model: '',
    type: isSub ? 'subtitle' : 'text',
    content: JSON.stringify({ text: opts.text, styles }),
    base_content: '',
    words: { start_time: [], end_time: [], text: [] },
    current_words: { start_time: [], end_time: [], text: [] },
    global_alpha: 1.0,
    combo_info: { text_templates: [] },
    caption_template_info: {
      resource_id: '', third_resource_id: '', resource_name: '',
      category_id: '', category_name: '', effect_id: '', request_id: '',
      path: '', is_new: false, source_platform: 0,
    },
    layer_weight: 1,
    letter_spacing: opts.letterSpacing ?? 0.0,
    text_curve: null,
    text_loop_on_path: false,
    offset_on_path: 0.0,
    enable_path_typesetting: false,
    text_exceeds_path_process_type: 0,
    text_typesetting_paths: null,
    text_typesetting_paths_file: '',
    text_typesetting_path_index: 0,
    line_spacing: opts.lineSpacing ?? 0.02,
    has_shadow: useShadow,
    shadow_color: useShadow ? '#000000' : '',
    shadow_alpha: useShadow ? 0.55 : 0.9,
    shadow_smoothing: useShadow ? 0.65 : 0.45,
    shadow_distance: useShadow ? 4.0 : 5.0,
    shadow_point: { x: 0.6363961030678928, y: -0.6363961030678928 },
    shadow_angle: -45.0,
    shadow_thickness_projection_enable: false,
    shadow_thickness_projection_angle: 0.0,
    shadow_thickness_projection_distance: 0.0,
    border_alpha: borderWidth > 0 ? 1.0 : 0.0,
    border_color: '#000000',
    border_width: borderWidth,
    border_mode: 0,
    style_name: '',
    text_color: colorHex,
    text_alpha: 1.0,
    font_name: '',
    font_title: 'none',
    font_size: fontSize,
    font_path: fontPath,
    font_id: '',
    font_resource_id: '',
    initial_scale: 1.0,
    font_url: '',
    typesetting: 0,
    alignment: 1,
    line_feed: 1,
    use_effect_default_color: true,
    is_rich_text: Boolean(opts.spans && opts.spans.length > 1),
    shape_clip_x: false,
    shape_clip_y: false,
    ktv_color: '',
    text_to_audio_ids: [],
    bold_width: 0.0,
    italic_degree: 0,
    underline: false,
    underline_width: 0.05,
    underline_offset: 0.22,
    sub_type: 0,
    check_flag: bg ? 31 : 15,
    text_size: 30,
    font_category_name: '',
    font_source_platform: 0,
    font_third_resource_id: '',
    font_category_id: '',
    add_type: isSub ? 1 : 0,
    operation_type: 0,
    recognize_type: 0,
    fonts: [],
    background_color: bg ? bg.color : '#000000',
    background_alpha: bg ? bg.alpha : 0.0,
    background_style: bg ? 1 : 0,
    background_round_radius: bg ? bg.roundRadius : 0.0,
    background_width: bg ? bg.width : 0.14,
    background_height: bg ? bg.height : 0.14,
    background_vertical_offset: 0.0,
    background_horizontal_offset: 0.0,
    background_fill: '',
    single_char_bg_enable: false,
    single_char_bg_color: '',
    single_char_bg_alpha: 1.0,
    single_char_bg_round_radius: 0.3,
    single_char_bg_width: 0.0,
    single_char_bg_height: 0.0,
    single_char_bg_vertical_offset: 0.0,
    single_char_bg_horizontal_offset: 0.0,
    font_team_id: '',
    tts_auto_update: false,
    text_preset_resource_id: '',
    group_id: '',
    preset_id: '',
    preset_name: '',
    preset_category: '',
    preset_category_id: '',
    preset_index: 0,
    preset_has_set_alignment: false,
    force_apply_line_max_width: false,
    language: '',
    relevance_segment: [],
    original_size: [],
    fixed_width: -1.0,
    fixed_height: -1.0,
    autoAdaptCanvasEnabled: false,
    line_max_width: opts.lineMaxWidth ?? 0.82,
    oneline_cutoff: false,
    cutoff_postfix: '',
    subtitle_template_original_fontsize: 0.0,
    subtitle_keywords: null,
    inner_padding: -1,
    multi_language_current: 'none',
    source_from: '',
    is_lyric_effect: false,
    lyric_group_id: '',
    lyrics_template: {
      resource_id: '', resource_name: '', panel: '', effect_id: '',
      path: '', category_id: '', category_name: '', request_id: '',
    },
    is_batch_replace: false,
    is_words_linear: false,
    ssml_content: '',
    subtitle_keywords_config: null,
    sub_template_id: -1,
    translate_original_text: '',
    adjust_params: [],
  });

  const animList = [];
  if (opts.animKey && CACHED_ANIMS[opts.animKey]) {
    const a = CACHED_ANIMS[opts.animKey];
    animList.push({
      anim_adjust_params: a.anim_adjust_params ?? null,
      category_id: 'ruchang_fav',
      category_name: 'Yêu thích',
      duration: Math.min(a.duration, Math.floor((opts.durUs || 600000) * 0.45)),
      id: a.id,
      material_type: 'sticker',
      name: a.name,
      panel: '',
      path: a.path,
      platform: 'all',
      request_id: '',
      resource_id: a.resource_id,
      source_platform: 1,
      start: 0,
      third_resource_id: a.third_resource_id,
      type: 'in',
    });
  }
  materials.material_animations.push({
    id: animId,
    type: 'sticker_animation',
    animations: animList,
    multi_language_current: 'none',
  });

  return { matId: id, animId };
}

function makeTextSegment(opts) {
  return {
    id: nextUuid(),
    source_timerange: null,
    target_timerange: { start: opts.startUs, duration: opts.durUs },
    render_timerange: { start: 0, duration: 0 },
    desc: opts.desc || '',
    state: 0,
    speed: 1.0,
    is_loop: false,
    is_tone_modify: false,
    reverse: false,
    intensifies_audio: false,
    cartoon: false,
    volume: 1.0,
    last_nonzero_volume: 1.0,
    clip: {
      scale: { x: 1.0, y: 1.0 },
      rotation: 0.0,
      rotation3d: [],
      transform: { x: opts.tx ?? 0.0, y: opts.ty ?? 0.0 },
      flip: { vertical: false, horizontal: false },
      alpha: 1.0,
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: opts.matId,
    extra_material_refs: [opts.animId],
    render_index: opts.renderIndex,
    keyframe_refs: [],
    enable_lut: false,
    enable_adjust: false,
    enable_hsl: false,
    visible: true,
    group_id: '',
    enable_color_curves: true,
    enable_hsl_curves: true,
    track_render_index: opts.trackRenderIndex,
    hdr_settings: null,
    hdr_vivid_settings: null,
    enable_color_wheels: true,
    track_attribute: 0,
    is_placeholder: false,
    template_id: '',
    enable_smart_color_adjust: false,
    template_scene: 'default',
    common_keyframes: [],
    caption_info: null,
    responsive_layout: {
      enable: false, target_follow: '', size_layout: 0,
      horizontal_pos_layout: 0, vertical_pos_layout: 0,
    },
    enable_color_match_adjust: false,
    enable_color_correct_adjust: false,
    enable_adjust_mask: false,
    raw_segment_id: '',
    lyric_keyframes: null,
    enable_video_mask: true,
    digital_human_template_group_id: '',
    color_correct_alg_result: '',
    source: 'segmentsourcenormal',
    enable_mask_stroke: false,
    enable_mask_shadow: false,
    enable_color_adjust_pro: false,
    segment_color_tag: '',
    lumi_occlusion: null,
  };
}

function addAudioSegment(opts) {
  const matId = nextUuid();
  materials.audios.push({
    id: matId,
    unique_id: opts.uniqueId || '',
    type: opts.type,
    name: opts.name,
    duration: opts.durUs,
    path: opts.path,
    category_name: opts.categoryName || '',
    wave_points: [],
    music_id: '',
    app_id: opts.appId ?? 0,
    text_id: '',
    tone_type: '',
    source_platform: opts.sourcePlatform ?? 0,
    video_id: '',
    effect_id: opts.effectId || '',
    resource_id: opts.resourceId || '',
    third_resource_id: '',
    category_id: opts.categoryId || '',
    intensifies_path: '',
    formula_id: '',
    check_flag: 1,
    team_id: '',
    local_material_id: opts.localMatId || '',
    tone_speaker: '', mock_tone_speaker: '', tone_effect_id: '', tone_effect_name: '',
    tone_platform: '', cloned_model_type: '', tone_category_id: '', tone_category_name: '',
    tone_second_category_id: '', tone_second_category_name: '', tone_emotion_name_key: '',
    tone_emotion_style: '', tone_emotion_role: '', tone_emotion_selection: '',
    tone_emotion_scale: 0, moyin_emotion: '', request_id: '', query: '', search_id: '',
    sound_separate_type: '', is_text_edit_overdub: false, is_ugc: false,
    is_ai_clone_tone: false, is_ai_clone_tone_post: false, source_from: '',
    copyright_limit_type: 'none', aigc_history_id: '', aigc_item_id: '',
    music_source: '', pgc_id: '', pgc_name: '',
    similiar_music_info: { original_song_id: '', original_song_name: '' },
    ai_music_type: 0, ai_music_enter_from: '', lyric_type: 0,
    tts_task_id: '', tts_generate_scene: '', ai_music_generate_scene: 0,
    tts_benefit_info: { benefit_type: 'none', benefit_log_id: '', benefit_log_extra: '', benefit_amount: -1 },
    tts_language_info: null, is_ai_generate_content: false,
    aigc_audio_type: 'none', aigc_audio_generate_info: null,
  });

  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const beatId = nextUuid();
  const channelId = nextUuid();
  const vocalId = nextUuid();
  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });
  materials.placeholder_infos.push({
    id: placeholderId, type: 'placeholder_info', meta_type: 'none',
    res_path: '', res_text: '', error_path: '', error_text: '',
  });
  materials.beats.push({
    id: beatId, type: 'beats', enable_ai_beats: false, gear: 404, gear_count: 0, mode: 404,
    user_beats: [], user_delete_ai_beats: null,
    ai_beats: { melody_url: '', melody_path: '', beats_url: '', beats_path: '', melody_percents: [0.6], beat_speed_infos: [] },
  });
  materials.sound_channel_mappings.push({
    id: channelId, type: 'none', audio_channel_mapping: 0, is_config_open: false,
  });
  materials.vocal_separations.push({
    id: vocalId, type: 'vocal_separation', choice: 0, removed_sounds: [],
    time_range: null, production_path: '', final_algorithm: '', enter_from: '',
  });

  return {
    id: nextUuid(),
    source_timerange: { start: opts.srcStartUs, duration: opts.srcDurUs },
    target_timerange: { start: opts.tgtStartUs, duration: opts.tgtDurUs },
    render_timerange: { start: 0, duration: 0 },
    desc: '',
    state: 0,
    speed: 1.0,
    is_loop: false,
    is_tone_modify: false,
    reverse: false,
    intensifies_audio: false,
    cartoon: false,
    volume: opts.volume ?? 1.0,
    last_nonzero_volume: 1.0,
    clip: null,
    uniform_scale: null,
    material_id: matId,
    extra_material_refs: [speedId, placeholderId, beatId, channelId, vocalId],
    render_index: 0,
    keyframe_refs: [],
    enable_lut: false,
    enable_adjust: false,
    enable_hsl: false,
    visible: true,
    group_id: '',
    enable_color_curves: true,
    enable_hsl_curves: true,
    track_render_index: opts.trackRenderIndex,
    hdr_settings: null,
    hdr_vivid_settings: null,
    enable_color_wheels: true,
    track_attribute: 0,
    is_placeholder: false,
    template_id: '',
    enable_smart_color_adjust: false,
    template_scene: 'default',
    common_keyframes: [],
    caption_info: null,
    responsive_layout: {
      enable: false, target_follow: '', size_layout: 0,
      horizontal_pos_layout: 0, vertical_pos_layout: 0,
    },
    enable_color_match_adjust: false,
    enable_color_correct_adjust: false,
    enable_adjust_mask: false,
    raw_segment_id: '',
    lyric_keyframes: null,
    enable_video_mask: true,
    digital_human_template_group_id: '',
    color_correct_alg_result: '',
    source: 'segmentsourcenormal',
    enable_mask_stroke: false,
    enable_mask_shadow: false,
    enable_color_adjust_pro: false,
    segment_color_tag: '',
    lumi_occlusion: null,
  };
}

// =========================================================================
// 1. REGISTER CORE MEDIA & BUILD VIDEO TRACKS (Tracks 0..3)
// =========================================================================
const origInfo = probeMedia(ORIG_MP4);
const origLocalId = registerMetaMedia(origInfo, ORIG_LOCAL_MAT_ID);

const thumbBgInfo = probeMedia(`${THUMB_DIR}/thumb_bg_seamless.jpg`);
const thumbBgLocalId = registerMetaMedia(thumbBgInfo);
const thumbHeroInfo = probeMedia(`${THUMB_DIR}/thumb_hero_gold.jpg`);
const thumbHeroLocalId = registerMetaMedia(thumbHeroInfo);
const cutoutInfo = probeMedia(HUYK_CUTOUT);
const cutoutLocalId = registerMetaMedia(cutoutInfo);
const barInfo = probeMedia(ORANGE_BAR);
const barLocalId = registerMetaMedia(barInfo);
const outroInfo = probeMedia(OUTRO_MOV);
const outroLocalId = registerMetaMedia(outroInfo);

const tracks = [];
let trackIdx = 0;

// --- Track 0 (Main Video): Thumb BG (0..66,666) + 48 Body Cuts (66,666..124,766,666) + Outro (124,766,666..127,000,000) ---
const track0Segs = [];
const whooshEvents = [];

// 0a. Thumb Background (2 frames)
track0Segs.push(makeVideoSegment({
  materialId: addVideoMaterial(thumbBgInfo, thumbBgLocalId),
  srcStartUs: 0, srcDurUs: THUMB_DUR_US,
  tgtStartUs: 0, tgtDurUs: THUMB_DUR_US,
  volume: 0.0, renderIndex: 0, trackRenderIndex: 0, desc: 'thumb_bg',
}));

// 0b. 48 Contiguous Body Segments (37 Douyin B-roll + 11 Clean HuyK)
let cursorUs = THUMB_DUR_US;
let brollUs = 0;
let huykUs = 0;
for (let i = 0; i < BODY_PLAN.length; i += 1) {
  const item = BODY_PLAN[i];
  const info = probeMedia(item.file);
  const localId = registerMetaMedia(info);
  const matId = addVideoMaterial(info, localId);

  const tgtStartUs = cursorUs;
  const tgtEndUs = (i === BODY_PLAN.length - 1)
    ? (THUMB_DUR_US + BODY_DUR_US)
    : srcSecToTgtUs(item.e);
  const durUs = tgtEndUs - tgtStartUs;
  if (durUs <= 0) throw new Error(`Invalid zero/negative segment duration at #${i}: ${item.file}`);
  if (durUs > info.durUs) {
    // Allow up to 50ms micro-tolerance by capping srcDurUs to info.durUs and using exact speed?
    // Better: fail loudly if > 34ms so we NEVER cause black/freeze frames!
    if (durUs - info.durUs > 35000) {
      throw new Error(`Segment #${i} (${info.name}) needs ${durUs}us > file dur ${info.durUs}us`);
    }
  }
  const srcDurUs = Math.min(durUs, info.durUs);

  let transId = null;
  if (item.transOutUs) {
    transId = addKeoVaoTransition(item.transOutUs);
    if (item.whooshVol) {
      whooshEvents.push({
        tgtStartUs: tgtEndUs - Math.round(item.transOutUs * 0.5),
        volume: item.whooshVol,
      });
    }
  }

  track0Segs.push(makeVideoSegment({
    materialId: matId,
    srcStartUs: 0,
    srcDurUs,
    tgtStartUs,
    tgtDurUs: durUs,
    volume: 0.0,
    renderIndex: 0,
    trackRenderIndex: 0,
    transId,
    desc: `${item.kind}_${String(i + 1).padStart(2, '0')}`,
  }));

  if (item.kind === 'broll') brollUs += durUs;
  else huykUs += durUs;
  cursorUs = tgtEndUs;
}

// 0c. Official HuyK Outro (E:/Outtro/0716 (1).mov, volume 1.0, exact ffprobe duration!)
const outroStartUs = cursorUs;
const outroDurUs = outroInfo.durUs; // ~2,233,333 us
track0Segs.push(makeVideoSegment({
  materialId: addVideoMaterial(outroInfo, outroLocalId),
  srcStartUs: 0,
  srcDurUs: outroDurUs,
  tgtStartUs: outroStartUs,
  tgtDurUs: outroDurUs,
  volume: 1.0,
  renderIndex: 0,
  trackRenderIndex: 0,
  desc: 'huyk_official_outro',
}));
cursorUs += outroDurUs;
const TOTAL_DUR_US = cursorUs;

tracks.push({
  id: nextUuid(), type: 'video', segments: track0Segs,
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// --- Track 1 (Thumb Layer 2): Peony Gold Bangle Hero + "Tách" Linear Feather Mask ---
const heroScale = 1.0;
const heroTx = 0.08;
const heroTy = 0.36; // sits proudly above HuyK's head
const seamFrac = 0.44;
const maskCenterY = -((2 * seamFrac - (1 - heroTy)) / heroScale);
const heroMaskId = addTachMask(maskCenterY, 0.28);
const heroSegId = nextUuid();
segmentExtraInfo.push({ extra_mask_aspect_ratio_locked: false, extra_segmend_id: heroSegId });

tracks.push({
  id: nextUuid(), type: 'video',
  segments: [makeVideoSegment({
    segId: heroSegId,
    materialId: addVideoMaterial(thumbHeroInfo, thumbHeroLocalId),
    srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US,
    scale: heroScale, tx: heroTx, ty: heroTy,
    volume: 0.0, renderIndex: 1, trackRenderIndex: trackIdx,
    maskId: heroMaskId, desc: 'thumb_hero_bangle',
  })],
  flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// --- Track 2 (Thumb Layer 3): HuyK Cutout PNG strictly underneath Orange Sidebar ---
tracks.push({
  id: nextUuid(), type: 'video',
  segments: [makeVideoSegment({
    materialId: addVideoMaterial(cutoutInfo, cutoutLocalId),
    srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US,
    scale: 0.76, tx: 0.09, ty: -0.25,
    volume: 0.0, renderIndex: 2, trackRenderIndex: trackIdx, desc: 'thumb_huyk_cutout',
  })],
  flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// --- Track 3 (Thumb Layer 4): Official Orange Sidebar "@ Huyk kim hoàn & đá quý" ---
tracks.push({
  id: nextUuid(), type: 'video',
  segments: [makeVideoSegment({
    materialId: addVideoMaterial(barInfo, barLocalId),
    srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US,
    scale: 1.0, tx: 0.0, ty: 0.0,
    volume: 0.0, renderIndex: 3, trackRenderIndex: trackIdx, desc: 'thumb_orange_sidebar',
  })],
  flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// =========================================================================
// 2. TEXT TRACKS (Thumb Title + 92 Subtitles + 10 Editorial Badges + 10 Headlines)
// =========================================================================

// --- Text Track A (Thumb Layer 5): Official Neon Green #00FF18 UTM Bebas Title (frames 0..1) ---
{
  const { matId, animId } = addTextMaterialAndAnim({
    kind: 'text',
    text: 'ĐEO VÀNG BỊ NGỨA\nCÓ PHẢI VÀNG GIẢ?',
    colorHex: '#00FF18',
    fontSize: 13.0,
    fontPath: FONT_BEBAS,
    borderWidth: 0.10,
    hasShadow: false,
    lineSpacing: 0.04,
    lineMaxWidth: 0.78,
  });
  tracks.push({
    id: nextUuid(), type: 'text',
    segments: [makeTextSegment({
      matId, animId,
      startUs: 0, durUs: THUMB_DUR_US,
      tx: 0.14, ty: -0.365,
      renderIndex: 14000, trackRenderIndex: trackIdx, desc: 'thumb_title',
    })],
    flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
  });
  trackIdx += 1;
}

// --- Text Track B (Subtitles, flag: 1): 92 HuyK Standard UTM Bebas Subtitles ---
const rawSubs = JSON.parse(fs.readFileSync(SUBS_PATH, 'utf8'));
const subSegs = [];
for (let i = 0; i < rawSubs.length; i += 1) {
  const sub = rawSubs[i];
  const stUs = srcSecToTgtUs(sub.s);
  const enUs = srcSecToTgtUs(sub.e);
  const durUs = enUs - stUs;
  if (durUs <= 0) throw new Error(`Invalid subtitle #${i}: ${sub.text}`);
  const { matId, animId } = addTextMaterialAndAnim({
    kind: 'subtitle',
    text: sub.text.toUpperCase(),
    colorHex: '#FFFFFF',
    fontSize: 5.0,
    fontPath: FONT_BEBAS,
    borderWidth: 0.10,
    hasShadow: false,
    lineSpacing: 0.02,
    lineMaxWidth: 0.82,
  });
  subSegs.push(makeTextSegment({
    matId, animId,
    startUs: stUs, durUs,
    tx: 0.0, ty: -0.46875,
    renderIndex: 14001, trackRenderIndex: trackIdx, desc: `sub_${i + 1}`,
  }));
}
tracks.push({
  id: nextUuid(), type: 'text', segments: subSegs,
  flag: 1, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// --- Text Tracks C / D / E: 3-Tier Staggered Kinetic High-Contrast Display Cards (check_flag: 31) ---
const badgeSegs = [];
const line1Segs = [];
const line2Segs = [];
for (let i = 0; i < EDITORIAL_CALLOUTS.length; i += 1) {
  const c = EDITORIAL_CALLOUTS[i];
  const bStart = srcSecToTgtUs(c.s);
  const bEnd = srcSecToTgtUs(c.e);
  const bDur = bEnd - bStart;

  // Tier 1: Solid Accent Tag Pill (UTM AvoBold, y = +0.78)
  const badgeMat = addTextMaterialAndAnim({
    kind: 'text',
    text: c.badge,
    colorHex: c.badgeFg,
    fontSize: 4.6,
    fontPath: FONT_AVO_BOLD,
    borderWidth: 0.0,
    hasShadow: false,
    letterSpacing: 0.06,
    lineSpacing: 0.02,
    lineMaxWidth: 0.90,
    bg: { color: c.badgeBg, alpha: 0.96, roundRadius: 0.50, width: 0.22, height: 0.20 },
    animKey: c.badgeAnim,
    durUs: bDur,
  });
  badgeSegs.push(makeTextSegment({
    matId: badgeMat.matId, animId: badgeMat.animId,
    startUs: bStart, durUs: bDur,
    tx: 0.0, ty: 0.78,
    renderIndex: 14002, trackRenderIndex: trackIdx, desc: `tier1_badge_${i + 1}`,
  }));

  // Tier 2: Deep Obsidian Glass Card — Line 1 (UTM Swiss 721 Black Condensed, y = +0.65)
  const l1Start = srcSecToTgtUs(c.s + (c.line1DelaySec || 0.18));
  const l1Dur = bEnd - l1Start;
  const line1Mat = addTextMaterialAndAnim({
    kind: 'text',
    text: c.line1,
    colorHex: '#FFFFFF',
    spans: c.line1Spans || null,
    fontSize: 8.4,
    fontPath: FONT_SWISS_BLACK,
    borderWidth: 0.0,
    hasShadow: false,
    letterSpacing: 0.02,
    lineSpacing: 0.04,
    lineMaxWidth: 0.92,
    bg: { color: '#0D1017', alpha: 0.90, roundRadius: 0.24, width: 0.20, height: 0.16 },
    animKey: c.line1Anim,
    durUs: l1Dur,
  });
  line1Segs.push(makeTextSegment({
    matId: line1Mat.matId, animId: line1Mat.animId,
    startUs: l1Start, durUs: l1Dur,
    tx: 0.0, ty: 0.65,
    renderIndex: 14003, trackRenderIndex: trackIdx + 1, desc: `tier2_line1_${i + 1}`,
  }));

  // Tier 3: Vibrant Inverted Punch Bar — Line 2 (UTM Swiss 721 Black Condensed, y = +0.51)
  const l2Start = srcSecToTgtUs(c.s + (c.line2DelaySec || 0.42));
  const l2Dur = bEnd - l2Start;
  const line2Mat = addTextMaterialAndAnim({
    kind: 'text',
    text: c.line2,
    colorHex: c.line2Fg,
    fontSize: 8.8,
    fontPath: FONT_SWISS_BLACK,
    borderWidth: 0.0,
    hasShadow: false,
    letterSpacing: 0.02,
    lineSpacing: 0.04,
    lineMaxWidth: 0.92,
    bg: { color: c.line2Bg, alpha: 0.96, roundRadius: 0.24, width: 0.22, height: 0.16 },
    animKey: c.line2Anim,
    durUs: l2Dur,
  });
  line2Segs.push(makeTextSegment({
    matId: line2Mat.matId, animId: line2Mat.animId,
    startUs: l2Start, durUs: l2Dur,
    tx: 0.0, ty: 0.51,
    renderIndex: 14004, trackRenderIndex: trackIdx + 2, desc: `tier3_line2_${i + 1}`,
  }));
}

tracks.push({
  id: nextUuid(), type: 'text', segments: badgeSegs,
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

tracks.push({
  id: nextUuid(), type: 'text', segments: line1Segs,
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

tracks.push({
  id: nextUuid(), type: 'text', segments: line2Segs,
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// =========================================================================
// 3. AUDIO TRACKS (Original Voice+BGM 0ms Lip-Sync + Cached Whoosh SFX)
// =========================================================================

// Audio Track 1: Continuous Original Voice + Pre-Mixed BGM (0ms exact lip-sync with all 11 HuyK clips!)
tracks.push({
  id: nextUuid(), type: 'audio',
  segments: [addAudioSegment({
    uniqueId: md5Hex(origInfo.path),
    type: 'video_original_sound',
    name: origInfo.name,
    durUs: origInfo.durUs,
    path: origInfo.path,
    localMatId: origLocalId,
    srcStartUs: 33333,
    srcDurUs: BODY_DUR_US,
    tgtStartUs: THUMB_DUR_US,
    tgtDurUs: BODY_DUR_US,
    volume: 1.0,
    trackRenderIndex: trackIdx,
  })],
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// Audio Track 2: Cached WhooshCartoon SFX at Outro (volume 1.0) & subtle 4 chapter transitions (volume 0.25)
const sfxSegs = whooshEvents.map((ev) => addAudioSegment({
  uniqueId: '',
  type: 'sound',
  name: CACHED_WHOOSH.name,
  durUs: CACHED_WHOOSH.durUs,
  path: CACHED_WHOOSH.path,
  categoryName: 'sound_effect',
  categoryId: 'sound_effect',
  effectId: CACHED_WHOOSH.effect_id,
  resourceId: CACHED_WHOOSH.effect_id,
  sourcePlatform: 1,
  srcStartUs: 0,
  srcDurUs: CACHED_WHOOSH.durUs,
  tgtStartUs: ev.tgtStartUs,
  tgtDurUs: CACHED_WHOOSH.durUs,
  volume: ev.volume,
  trackRenderIndex: trackIdx,
}));
tracks.push({
  id: nextUuid(), type: 'audio', segments: sfxSegs,
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx += 1;

// =========================================================================
// 4. ASSEMBLE CAPCUT v10.0.0 ("197.0.0") DRAFT JSON FILES + CHUNKS
// =========================================================================
const draftContent = {
  id: DRAFT_CONTENT_ID,
  version: 360000,
  new_version: '197.0.0',
  name: '',
  duration: TOTAL_DUR_US,
  create_time: 0,
  update_time: 0,
  fps: 30.0,
  is_drop_frame_timecode: false,
  color_space: 0,
  config: {
    video_mute: false,
    record_audio_last_index: 1,
    extract_audio_last_index: 1,
    original_sound_last_index: 2,
    subtitle_recognition_id: '',
    subtitle_taskinfo: [],
    lyrics_recognition_id: '',
    lyrics_taskinfo: [],
    subtitle_sync: true,
    lyrics_sync: true,
    voice_change_sync: false,
    sticker_max_index: 1,
    adjust_max_index: 1,
    material_save_mode: 0,
    export_range: null,
    maintrack_adsorb: true,
    combination_max_index: 1,
    attachment_info: [],
    zoom_info_params: null,
    system_font_list: [],
    multi_language_mode: 'none',
    multi_language_main: 'none',
    multi_language_current: 'none',
    multi_language_list: [],
    subtitle_keywords_config: null,
    use_float_render: false,
    hdr_vivid: false,
  },
  canvas_config: { ratio: 'original', width: 1080, height: 1920, background: null },
  tracks,
  group_container: null,
  materials,
  keyframes: {
    videos: [], audios: [], texts: [], stickers: [],
    filters: [], adjusts: [], handwrites: [], effects: [],
  },
  keyframe_graph_list: [],
  platform: {
    os: 'windows', os_version: '10.0.26300', app_id: 359289, app_version: '10.0.0',
    app_source: 'cc', device_id: '1f4003f3da7a08de7ce424401dcc8baf',
    hard_disk_id: '', mac_address: '40a148d1d2eeaedfaee28c0078efd389',
  },
  last_modified_platform: {
    os: 'windows', os_version: '10.0.26300', app_id: 359289, app_version: '10.0.0',
    app_source: 'cc', device_id: '1f4003f3da7a08de7ce424401dcc8baf',
    hard_disk_id: '', mac_address: '40a148d1d2eeaedfaee28c0078efd389',
  },
  mutable_config: null,
  cover: null,
  retouch_cover: null,
  extra_info: null,
  relationships: [],
  mixed_track_mode_on: false,
  render_index_track_mode_on: true,
  free_render_index_mode_on: false,
  static_cover_image_path: '',
  source: 'default',
  time_marks: null,
  path: '',
  lyrics_effects: [],
  uneven_animation_template_info: {
    composition: '', content: '', order: '', sub_template_info_list: [],
  },
  draft_type: 'video',
  smart_ads_info: { page_from: '', routine: '', draft_url: '' },
  function_assistant_info: {
    smart_rec_applied: false, fixed_rec_applied: false, auto_adjust: false,
    auto_adjust_segid_list: [], color_correction: false, color_correction_segid_list: [],
    enhance_quality: false, smooth_slow_motion: false, deflicker_segid_list: [],
    video_noise_segid_list: [], enhance_quality_segid_list: [], smart_segid_list: [],
    retouch: false, retouch_segid_list: [], enhande_voice: false,
    enhance_voice_segid_list: [], audio_noise_segid_list: [], auto_caption: false,
    auto_caption_segid_list: [], auto_caption_template_id: '', caption_opt: false,
    caption_opt_segid_list: [], eye_correction: false, eye_correction_segid_list: [],
    normalize_loudness: false, normalize_loudness_segid_list: [],
    normalize_loudness_audio_denoise_segid_list: [], auto_adjust_fixed: false,
    auto_adjust_fixed_value: 50.0, color_correction_fixed: false,
    color_correction_fixed_value: 50.0, normalize_loudness_fixed: false,
    enhande_voice_fixed: false, retouch_fixed: false, enhance_quality_fixed: false,
    smooth_slow_motion_fixed: false, fps: { num: 0, den: 1 },
  },
};

const draftMeta = {
  cloud_draft_cover: false,
  cloud_draft_sync: false,
  cloud_package_completed_time: '',
  draft_cloud_capcut_purchase_info: '',
  draft_cloud_last_action_download: false,
  draft_cloud_package_type: '',
  draft_cloud_purchase_info: '',
  draft_cloud_template_id: '',
  draft_cloud_tutorial_info: '',
  draft_cloud_videocut_purchase_info: '',
  draft_cover: 'draft_cover.jpg',
  draft_deeplink_url: '',
  draft_enterprise_info: {
    draft_enterprise_extra: '', draft_enterprise_id: '',
    draft_enterprise_name: '', enterprise_material: [],
  },
  draft_fold_path: DRAFT_FOLD_PATH,
  draft_has_unfinished_aigc_video_effect: false,
  draft_id: DRAFT_ID,
  draft_is_ae_produce: false,
  draft_is_ai_packaging_used: false,
  draft_is_ai_shorts: false,
  draft_is_ai_translate: false,
  draft_is_article_video_draft: false,
  draft_is_cloud_temp_draft: false,
  draft_is_from_deeplink: 'false',
  draft_is_infinite_canvas_draft: false,
  draft_is_invisible: false,
  draft_is_pippit_draft: false,
  draft_is_web_article_video: false,
  draft_materials: [
    { type: 0, value: metaItems },
    { type: 1, value: [] },
    { type: 2, value: [] },
    { type: 3, value: [] },
    { type: 6, value: [] },
    { type: 7, value: [] },
    { type: 8, value: [] },
  ],
  draft_materials_copied_info: [],
  draft_name: DRAFT_NAME,
  draft_need_rename_folder: false,
  draft_new_version: '',
  draft_removable_storage_device: '',
  draft_root_path: 'C:\\Users\\dochu\\AppData\\Local\\CapCut\\User Data\\Projects\\com.lveditor.draft',
  draft_segment_extra_info: segmentExtraInfo,
  draft_timeline_materials_size_: totalMaterialsBytes,
  draft_type: '',
  draft_web_article_video_enter_from: '',
  pippit_avatar_url: '',
  pippit_extra_info: '',
  pippit_id: '',
  pippit_user_name: '',
  tm_draft_cloud_completed: '',
  tm_draft_cloud_entry_id: -1,
  tm_draft_cloud_modified: 0,
  tm_draft_cloud_parent_entry_id: -1,
  tm_draft_cloud_space_id: -1,
  tm_draft_cloud_user_id: -1,
  tm_draft_create: 1797174852220875,
  tm_draft_modified: nowUs,
  tm_draft_removed: 0,
  tm_duration: TOTAL_DUR_US,
};

const draftVirtualStore = {
  draft_materials: [],
  draft_virtual_store: [
    {
      type: 0,
      value: [{
        creation_time: 0, display_name: '', filter_type: 0, id: '',
        import_time: 0, import_time_us: 0, material_color_tag: '',
        sort_sub_type: 0, sort_type: 0, subdraft_filter_type: 0,
      }],
    },
    {
      type: 1,
      value: metaItems.map((m) => ({ child_id: m.id, parent_id: '' })),
    },
    { type: 2, value: [] },
  ],
};

// =========================================================================
// 5. SELF-VALIDATION & COMMA-SAFE <= 14.5 KB CHUNK SPLITTER
// =========================================================================
function splitJsonCommaSafe(jsonStr, maxBytes = 14500) {
  const chunks = [];
  let inStr = false;
  let esc = false;
  let start = 0;
  let lastSafeComma = -1;
  let chunkBytes = 0;

  for (let i = 0; i < jsonStr.length; i += 1) {
    const ch = jsonStr[i];
    const bLen = Buffer.byteLength(ch, 'utf8');
    if (esc) {
      esc = false;
    } else if (ch === '\\' && inStr) {
      esc = true;
    } else if (ch === '"') {
      inStr = !inStr;
    } else if (ch === ',' && !inStr) {
      lastSafeComma = i;
    }

    chunkBytes += bLen;
    if (chunkBytes >= maxBytes && lastSafeComma >= start) {
      chunks.push(jsonStr.slice(start, lastSafeComma + 1));
      start = lastSafeComma + 1;
      chunkBytes = Buffer.byteLength(jsonStr.slice(start, i + 1), 'utf8');
      lastSafeComma = -1;
    }
  }
  if (start < jsonStr.length) {
    chunks.push(jsonStr.slice(start));
  }
  return chunks;
}

// Validate Track 0 continuity
let prevEnd = 0;
for (let i = 0; i < track0Segs.length; i += 1) {
  const seg = track0Segs[i];
  if (seg.target_timerange.start !== prevEnd) {
    throw new Error(`Track 0 gap/overlap at seg #${i}: expected ${prevEnd}, got ${seg.target_timerange.start}`);
  }
  prevEnd += seg.target_timerange.duration;
}
if (prevEnd !== TOTAL_DUR_US) {
  throw new Error(`Track 0 total end ${prevEnd} !== TOTAL_DUR_US ${TOTAL_DUR_US}`);
}

// Validate every extra_material_ref resolves
const allHelperIds = new Set([
  ...materials.speeds.map((x) => x.id),
  ...materials.placeholder_infos.map((x) => x.id),
  ...materials.canvases.map((x) => x.id),
  ...materials.sound_channel_mappings.map((x) => x.id),
  ...materials.material_colors.map((x) => x.id),
  ...materials.loudnesses.map((x) => x.id),
  ...materials.vocal_separations.map((x) => x.id),
  ...materials.beats.map((x) => x.id),
  ...materials.common_mask.map((x) => x.id),
  ...materials.transitions.map((x) => x.id),
  ...materials.material_animations.map((x) => x.id),
]);
for (const tr of tracks) {
  for (const seg of tr.segments) {
    for (const ref of seg.extra_material_refs) {
      if (!allHelperIds.has(ref)) throw new Error(`Broken extra_material_ref: ${ref}`);
    }
  }
}

// Serialize & chunk
const dcJson = JSON.stringify(draftContent);
const dmJson = JSON.stringify(draftMeta);
const vsJson = JSON.stringify(draftVirtualStore);

const chunks = splitJsonCommaSafe(dcJson, 14500);
const reassembled = JSON.parse(chunks.join('\n'));
if (reassembled.duration !== TOTAL_DUR_US) throw new Error('Chunk reassembly duration mismatch!');
if (!chunks[chunks.length - 1].endsWith('"fps":{"num":0,"den":1}}}')) {
  throw new Error('Unexpected closing tail in last chunk!');
}
const maxChunkBytes = Math.max(...chunks.map((c) => Buffer.byteLength(c, 'utf8')));
if (maxChunkBytes > 15000) throw new Error(`Chunk exceeded 15KB limit: ${maxChunkBytes} bytes`);

// Clear old chunks & write outputs
for (const f of fs.readdirSync(CHUNKS_DIR)) {
  if (/^dc_part_\d+\.txt$/.test(f)) fs.unlinkSync(path.join(CHUNKS_DIR, f));
}
chunks.forEach((c, idx) => {
  fs.writeFileSync(path.join(CHUNKS_DIR, `dc_part_${idx + 1}.txt`), c, 'utf8');
});
const dmChunks = splitJsonCommaSafe(dmJson, 14500);
if (JSON.parse(dmChunks.join('\n')).draft_id !== DRAFT_ID) throw new Error('draft_meta_info chunk verify failed!');
for (const f of fs.readdirSync(CHUNKS_DIR)) {
  if (/^dm_part_\d+\.txt$/.test(f)) fs.unlinkSync(path.join(CHUNKS_DIR, f));
}
dmChunks.forEach((c, idx) => {
  fs.writeFileSync(path.join(CHUNKS_DIR, `dm_part_${idx + 1}.txt`), c, 'utf8');
});
fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), dcJson, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), dmJson, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'draft_virtual_store.json'), vsJson, 'utf8');

const summary = {
  draft_name: DRAFT_NAME,
  draft_id: DRAFT_ID,
  total_duration_sec: +(TOTAL_DUR_US / 1e6).toFixed(3),
  total_duration_us: TOTAL_DUR_US,
  tm_draft_modified: nowUs,
  broll_pct: +((brollUs / BODY_DUR_US) * 100).toFixed(1),
  huyk_pct: +((huykUs / BODY_DUR_US) * 100).toFixed(1),
  track_count: tracks.length,
  track0_segments: track0Segs.length,
  subtitles_count: subSegs.length,
  editorial_tier1_badges: badgeSegs.length,
  editorial_tier2_line1: line1Segs.length,
  editorial_tier3_line2: line2Segs.length,
  transitions_count: materials.transitions.length,
  sfx_count: sfxSegs.length,
  meta_media_count: metaItems.length,
  draft_content_bytes: Buffer.byteLength(dcJson, 'utf8'),
  chunk_count: chunks.length,
  max_chunk_bytes: maxChunkBytes,
  fonts: { FONT_BEBAS, FONT_AVO_BOLD, FONT_SWISS_BLACK },
};
fs.writeFileSync(path.join(OUT_DIR, 'build_summary.json'), JSON.stringify(summary, null, 2));
console.log('[PASS] Built & validated CapCut v10.0.0 draft package for "12 - dị ứng vàng":');
console.log(JSON.stringify(summary, null, 2));
