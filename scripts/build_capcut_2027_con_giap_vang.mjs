#!/usr/bin/env node
/**
 * Build CapCut Desktop v10.0.0 ("197.0.0") project:
 *   "17 con giáp hợp đoe vàng 2027" (A2 - Năm 2027 con giáp nào hợp đeo vàng)
 *
 * Brand-New Anti-Reup Style:
 *   "IMPERIAL CELESTIAL INDIGO & BURNISHED GOLD — SƠN MÀI ĐÔNG Á (THIÊN HÀ THỦY 2027)"
 *   (100% distinct from the original dark-brown/red 3D CGI statue video,
 *    100% distinct from "16 - mua vàng sáng hay tối" Ivory & Emerald Wealth Briefing,
 *    100% distinct from "16 -đo ni vòng bàn tay" Blush Porcelain & Royal Burgundy Lookbook,
 *    100% distinct from "12 - dị ứng vàng" dark 3-tier obsidian pills.)
 *
 *  - Keeps ALL 4 HuyK talking-head cuts (f595..620, f1024..1043, f1352..1376, f1827..1921,
 *    exact single-pass frame-index trim, 0ms lip-sync, 0 flash frames, 0 old badges/subtitles!)
 *    framed inside custom deep sapphire-indigo Sơn Mài gold-leaf cutout windows (octagonal arch
 *    for HuyK #1 excluding old top-left NGỌ badge; wide 1000x700 window for HuyK #2/#3/#4).
 *  - Replaces 100% of visual sources with 32 brand-new unique 1080x1920 @ 30fps clips
 *    (9 bespoke Vietnamese Sơn Mài / High-Jewelry 30fps Ken-Burns artworks — including authentic
 *     Vietnamese Cat for Tuổi Mão, NOT rabbit! — + 23 real live-action 4K/1080p Pixabay/Mixkit
 *     clips; <= 1 use per source file, ZERO cross-project recycling).
 *  - Signature visual components (strictly inside TikTok/Reels/Shorts safe zone y=244..1628):
 *      1) 3-Stop Celestial Constellation Tracker (2027 ĐINH MÙI | THIÊN HÀ THỦY | I NGỌ · II HỢI · III MÃO)
 *         with tasteful "THEO QUAN NIỆM DÂN GIAN · CHỈ MANG TÍNH THAM KHẢO" subtitle
 *      2) 3 Custom Gold-Leaf Astrolabe Medallion Diagrams: LỤC HỢP (NGỌ⇄MÙI), TAM HỢP (HỢI△MÃO△MÙI),
 *         THỦY TƯƠNG SINH MỘC (THỦY→MỘC)
 *      3) Octagonal frosted sapphire-indigo glass highlight cards + lower Zodiac Reveal Plaques
 *      4) Brand-new Typography & Animations:
 *         UTM Trajan Pro Bold (imperial serif titles) + UTM AvoBold (tracked kickers) +
 *         UTM Bebas 5.0pt (crisp single-line ALL CAPS subtitles, y=-0.618, clear of right rail),
 *         animated via cached Dòng chảy rực sáng, Mờ dâng hiện ra, Thu nhỏ 2, Trượt lên.
 *  - Official 5-layer HuyK Thumbnail on frames 0..2 (0..100,000 us) + draft_cover.jpg.
 *  - Official HuyK Outro: E:/Outtro/0716 (1).mov (2.233s, volume 1.0) via "Kéo vào" + Whoosh.
 *  - Continuous original MP4 voice+BGM audio (f3..f1953, volume 0.90 -> peak <= -0.9 dB, 0ms drift).
 */

import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const FFPROBE = 'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';

const PROJECT_DIR = 'D:/K4/T12/17/A2 - năm 2027 con giáp nào hợp đeo vàng';
const ORIG_MP4 = `${PROJECT_DIR}/Năm 2027 con giáp nào hợp đeo vàng #K501 #a2 #M #huyk #vienchibao #chetac #trangsuc #xuhuong #vang.mp4`;
const HUYK_DIR = `${PROJECT_DIR}/huyk_clean`;
const BROLL_DIR = `${PROJECT_DIR}/broll_clean`;
const GFX_DIR = `${PROJECT_DIR}/gfx`;
const THUMB_DIR = `${PROJECT_DIR}/thumb`;
const OUTRO_MOV = 'E:/Outtro/0716 (1).mov';
const HUYK_CUTOUT = 'E:/Ảnh THUM OK/na5f4zw1qhrmr0czkbmsx665zw_preview_0.png';
const ORANGE_BAR = 'E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png';

const SCRATCH = 'C:/Users/dochu/.gemini/antigravity/brain/f7a33b9b-84c4-4ba7-8c5b-01ee20d26a5f/scratch/a2_2027';
const OUT_DIR = `${SCRATCH}/generated_2027`;
fs.mkdirSync(OUT_DIR, { recursive: true });

// Exact IDs from CapCut draft "17 con giáp hợp đoe vàng 2027"
const DRAFT_ID = '44093C58-26AA-4bab-8EF9-62AE41FDDCCC';
const DRAFT_CONTENT_ID = '24FE61D9-D232-427f-BD70-17D607C7DB0C';
const DRAFT_NAME = '17 con giáp hợp đoe vàng 2027';
const DRAFT_FOLD_PATH = `C:/Users/dochu/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft/${DRAFT_NAME}`;
const ORIG_LOCAL_MAT_ID = '066545cc-4f84-424a-a5e7-33c7685d15b1';
const ORIG_TM_CREATE = 1797499545620411;

function reqFont(name) {
  const p = `C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/${name}`;
  if (!fs.existsSync(p)) throw new Error(`Missing font: ${p}`);
  return p;
}
const FONT_BEBAS = reqFont('UTM Bebas.ttf');
const FONT_TRAJAN = reqFont('UTM Trajan Pro Bold.ttf');
const FONT_PENUMBRA = reqFont('UTM PenumbraBold.ttf');
const FONT_AVO_BOLD = reqFont('UTM AvoBold.ttf');

const ANIMS = {
  glowFlow: {
    name: 'Dòng chảy rực sáng',
    id: '7620773559870229773', resource_id: '7620773559870229773', third_resource_id: '0',
    duration: 700000,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7620773559870229773/819812b4245a370666bc6cab69eee25e',
  },
  fadeRise: {
    name: 'Mờ dâng hiện ra',
    id: '7629344963611872528', resource_id: '7629344963611872528', third_resource_id: '0',
    duration: 500000,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7629344963611872528/e890c356eb0cbe2263ea43d827b57fc1',
  },
  zoomDown: {
    name: 'Thu nhỏ 2',
    id: '7054480742507614722', resource_id: '7054480742507614722', third_resource_id: '7054480742507614722',
    duration: 333333,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7054480742507614722/d57145a34871f239c1512d7c748e3131',
  },
  slideUp: {
    name: 'Trượt lên',
    id: '6763470111253729803', resource_id: '6763470111253729803', third_resource_id: '6763470111253729803',
    duration: 433333,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6763470111253729803/7369b47c2bd5267948b0422f69f686c0',
  },
  lightBounce: {
    name: 'Nhảy nhẹ',
    id: '7563492361758690577', resource_id: '7563492361758690577', third_resource_id: '0',
    duration: 433333,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7563492361758690577/de0c512c1d5b2b33eacdb1761686af35',
  },
};

const TRANS = {
  keoVao: {
    name: 'Kéo vào',
    effect_id: '6724226861666144779', resource_id: '6724226861666144779', third_resource_id: '6724226861666144779',
    category_id: '100000',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32',
  },
  ketHop: {
    name: 'Kết hợp',
    effect_id: '6724845717472416269', resource_id: '6724845717472416269', third_resource_id: '6724845717472416269',
    category_id: '100000',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724845717472416269/7b53f4c008c4c684fccf8c7d4d46cc92',
  },
  quetBong: {
    name: 'Quét bóng',
    effect_id: '7534622590535503165', resource_id: '7534622590535503165', third_resource_id: '7534622590535503165',
    category_id: '100000',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7534622590535503165/ee101296855110b321385b0d16972f5f',
  },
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
    durUs: 1100000,
  },
};

for (const obj of [...Object.values(ANIMS), ...Object.values(TRANS), ...Object.values(SFX)]) {
  if (!fs.existsSync(obj.path)) throw new Error(`Missing cached CapCut asset: ${obj.path}`);
}

const SEED = 'capcut-2027-con-giap-vang-son-mai-indigo-v1';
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
const fToUs = (frame) => Math.round((frame * 1_000_000) / 30);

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
    path: filePath.replace(/\\/g, '/'), name: path.basename(filePath),
    type: isImage ? 'photo' : 'video', width: v?.width || 1080, height: v?.height || 1920,
    hasAudio: Boolean(a), durUs, size: stat.size,
  };
  probeCache.set(filePath, info);
  return info;
}

// =========================================================================
// 1. TIMELINE PLAN (exact 30fps frame-indexed, 1:1 with source MP4!)
// =========================================================================
// f0..f3 (0..100,000 us): Official 5-layer HuyK Thumbnail (matches user's 0.100s head trim!)
// f3..f1953 (100,000..65,100,000 us): Contiguous Body (36 cuts: 32 unique B-roll + 4 HuyK)
// f1953..f2020 (65,100,000..67,333,333 us): Official HuyK Outro (0716 (1).mov)
const THUMB_FRAMES = 3;
const THUMB_DUR_US = fToUs(THUMB_FRAMES); // 100000
const BODY_END_FRAME = 1953;
const BODY_END_US = fToUs(BODY_END_FRAME); // 65100000

// HuyK window geometry in 1080x1920:
// - huyk_01.mp4 is 608x710 (aspect 0.856 > 0.5625 -> fits width 1080, height 1261.18 at scale=1.0)
//   Target window x=240..840 (w=600, cx=540 -> tx=0), y=660..1360 (h=700, cy=1010 -> ty=-0.052083)
//   scale = 612/1080 = 0.566667 -> displayed 612x715 (+6px overscan!)
// - huyk_02/03/04.mp4 are 1008x706 (aspect 1.428 -> fits width 1080, height 756.4 at scale=1.0)
//   Target window x=40..1040 (w=1000, cx=540 -> tx=0), y=660..1360 (h=700, cy=1010 -> ty=-0.052083)
//   scale = 1012/1080 = 0.937037 -> displayed 1012x709 (+6px overscan!)
const TRACK0_PLAN = [
  { kind: 'broll', file: `${BROLL_DIR}/b01_hook_hands.mp4`,    f0: 3,    f1: 91,   transOut: ['ketHop', 266667] },
  { kind: 'broll', file: `${BROLL_DIR}/b02_fireworks.mp4`,     f0: 91,   f1: 127 },
  { kind: 'broll', file: `${BROLL_DIR}/b03_ring_water.mp4`,    f0: 127,  f1: 216,  transOut: ['quetBong', 300000] },
  { kind: 'broll', file: `${BROLL_DIR}/b04_milkyway_4k.mp4`,   f0: 216,  f1: 270 },
  { kind: 'broll', file: `${BROLL_DIR}/b05_waterfall.mp4`,     f0: 270,  f1: 355,  transOut: ['ketHop', 266667] },
  { kind: 'broll', file: `${BROLL_DIR}/b06_sonmai_river.mp4`,  f0: 355,  f1: 423,  transOut: ['quetBong', 300000], whoosh: 0.14 },
  // I. TUỔI NGỌ
  { kind: 'broll', file: `${BROLL_DIR}/b07_zodiac_ngo.mp4`,    f0: 423,  f1: 472,  frame: 'zodiac' },
  { kind: 'broll', file: `${BROLL_DIR}/b08_starry_sky.mp4`,    f0: 472,  f1: 539 },
  { kind: 'broll', file: `${BROLL_DIR}/b09_ngo_jewelry.mp4`,   f0: 539,  f1: 595 },
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_01.mp4`,            f0: 595,  f1: 620,  scale: 0.566667, ty: -0.052083, frame: 'huyk_oct' },
  { kind: 'broll', file: `${BROLL_DIR}/b10_cash_hands.mp4`,    f0: 620,  f1: 666 },
  { kind: 'broll', file: `${BROLL_DIR}/b11_banknotes.mp4`,     f0: 666,  f1: 714,  transOut: ['quetBong', 300000], whoosh: 0.14 },
  // II. TUỔI HỢI
  { kind: 'broll', file: `${BROLL_DIR}/b12_zodiac_hoi.mp4`,    f0: 714,  f1: 748,  frame: 'zodiac' },
  { kind: 'broll', file: `${BROLL_DIR}/b13_river_rapids.mp4`,  f0: 748,  f1: 792 },
  { kind: 'broll', file: `${BROLL_DIR}/b14_key_deal.mp4`,      f0: 792,  f1: 818 },
  { kind: 'broll', file: `${BROLL_DIR}/b15_handshake.mp4`,     f0: 818,  f1: 864 },
  { kind: 'broll', file: `${BROLL_DIR}/b16_hoi_pendant.mp4`,   f0: 864,  f1: 966,  transOut: ['ketHop', 266667] },
  { kind: 'broll', file: `${BROLL_DIR}/b17_incense_mist.mp4`,  f0: 966,  f1: 1024 },
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_02.mp4`,            f0: 1024, f1: 1043, scale: 0.937037, ty: -0.052083, frame: 'huyk_wide' },
  // III. TUỔI MÃO
  { kind: 'broll', file: `${BROLL_DIR}/b18_zodiac_mao.mp4`,    f0: 1043, f1: 1081, frame: 'zodiac' },
  { kind: 'broll', file: `${BROLL_DIR}/b19_bamboo_water.mp4`,  f0: 1081, f1: 1150, transOut: ['ketHop', 266667] },
  { kind: 'broll', file: `${BROLL_DIR}/b20_gold_waves.mp4`,    f0: 1150, f1: 1215 },
  { kind: 'broll', file: `${BROLL_DIR}/b21_zen_stones.mp4`,    f0: 1215, f1: 1274 },
  { kind: 'broll', file: `${BROLL_DIR}/b22_gold_bars.mp4`,     f0: 1274, f1: 1352 },
  // CÁC TUỔI KHÁC
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_03.mp4`,            f0: 1352, f1: 1376, scale: 0.937037, ty: -0.052083, frame: 'huyk_wide' },
  { kind: 'broll', file: `${BROLL_DIR}/b23_min_gold.mp4`,      f0: 1376, f1: 1462 },
  { kind: 'broll', file: `${BROLL_DIR}/b24_slip_ring.mp4`,     f0: 1462, f1: 1491 },
  { kind: 'broll', file: `${BROLL_DIR}/b25_gold_pendant.mp4`,  f0: 1491, f1: 1547, transOut: ['ketHop', 266667] },
  // NHẪN KIM TIỀN THẬT (5 nguồn video thực tế từ D:\K4\T12\10\A4 - nhẫn kim tiền đính moissanite, <= 1 lần/nguồn) & CTA
  // Cut 1 & 2 placed under card_gold (y=410..622) — ring sits low/centered 100% unobstructed;
  // Cut 5 (F0 high hero macro) lands right on "chấm mẫu này mấy điểm?" with card_gold already gone!
  { kind: 'broll', file: `${BROLL_DIR}/b30_kt_hero_f6.mp4`,    f0: 1547, f1: 1584 },
  { kind: 'broll', file: `${BROLL_DIR}/b27_kt_tet_f7.mp4`,     f0: 1584, f1: 1640 },
  { kind: 'broll', file: `${BROLL_DIR}/b28_kt_daily_f4.mp4`,   f0: 1640, f1: 1706 },
  { kind: 'broll', file: `${BROLL_DIR}/b29_kt_sparkle_f3.mp4`, f0: 1706, f1: 1768 },
  { kind: 'broll', file: `${BROLL_DIR}/b26_kt_macro_f0.mp4`,   f0: 1768, f1: 1827 },
  { kind: 'huyk',  file: `${HUYK_DIR}/huyk_04.mp4`,            f0: 1827, f1: 1921, scale: 0.937037, ty: -0.052083, frame: 'huyk_wide' },
  { kind: 'broll', file: `${BROLL_DIR}/b31_gold_bokeh.mp4`,    f0: 1921, f1: 1953, transOut: ['keoVao', 466666], whoosh: 0.22 },
];

// Track 3: Spoiler-Free Progressive Celestial Tracker Bar (y=244..326, TikTok-safe!)
// Unrevealed zodiacs stay locked as "I ?", "II ?", "III ?" and unlock at the exact reveal frame!
const TRACKERS = [
  { file: 'track_intro.png',      f0: 3,    f1: 270 },
  { file: 'track_intro_disc.png', f0: 270,  f1: 423 },
  { file: 'track_1_ngo.png',      f0: 423,  f1: 714 },
  { file: 'track_2_hoi.png',      f0: 714,  f1: 1024 },
  { file: 'track_2_pre_mao.png',  f0: 1024, f1: 1043 }, // "Cuối cùng là..." — keeps III locked in suspense until f1043!
  { file: 'track_3_mao.png',      f0: 1043, f1: 1352 },
  { file: 'track_all_disc.png',   f0: 1352, f1: 1547 },
  { file: 'track_all.png',        f0: 1547, f1: 1953 },
];

// Track 4: Sparse High-Impact Frosted Cards, Astrolabe Diagrams & Zodiac Reveal Plaques
// (Kept intentionally sparse ~48% of runtime so bright B-roll shines uncluttered!)
const CARDS = [
  { file: 'card_hook_2027.png',      f0: 3,    f1: 90 },   // Hook: 2027 con giáp nào hợp đeo vàng?
  { file: 'card_gold.png',           f0: 129,  f1: 214 },  // Đeo 1 chỉ vàng = cả năm cầu may
  { file: 'card_aqua.png',           f0: 270,  f1: 353 },  // Nạp âm Thiên Hà Thủy
  { file: 'card_gold.png',           f0: 356,  f1: 421 },  // Kích tài 3 con giáp sau đây
  // I. NGỌ
  { file: 'zod_banner_ngo.png',      f0: 423,  f1: 472 },  // Lower plaque beneath Sơn Mài Horse!
  { file: 'diag_luc_hop.png',        f0: 474,  f1: 538 },  // Lục Hợp astrolabe (NGỌ ⇄ MÙI)
  { file: 'card_amber.png',          f0: 622,  f1: 710 },  // Chốt đơn hanh thông - Tiền về đều đặn
  // II. HỢI
  { file: 'zod_banner_hoi.png',      f0: 714,  f1: 748 },  // Lower plaque beneath Sơn Mài Pig!
  { file: 'diag_tam_hop.png',        f0: 749,  f1: 792 },  // Tam Hợp astrolabe (HỢI △ MÃO △ MÙI)
  { file: 'card_teal.png',           f0: 968,  f1: 1022 }, // Gặp hung hóa cát
  // III. MÃO
  { file: 'zod_banner_mao.png',      f0: 1043, f1: 1081 }, // Lower plaque beneath Sơn Mài Cat!
  { file: 'diag_thuy_sinh_moc.png',  f0: 1082, f1: 1149 }, // Thủy tương sinh Mộc astrolabe
  { file: 'card_emerald.png',        f0: 1276, f1: 1350 }, // Giữ chặt lộc lá - Tránh thất thoát
  // CÁC TUỔI KHÁC
  { file: 'card_gold.png',           f0: 1378, f1: 1460 }, // Thiết kế tinh gọn - Đeo đúng ngón
  // NHẪN KIM TIỀN & CTA
  { file: 'card_gold.png',           f0: 1548, f1: 1639 }, // Nhẫn Kim Tiền - Cháy hàng gần Tết (exits cleanly before F4 daily wear)
  { file: 'card_cta_h4.png',         f0: 1829, f1: 1951 }, // Above HUYK #4: Tư vấn tuổi mình!
];

// Native Animated CapCut Headlines (strictly ASCII punctuation — ZERO —–·•…!)
// Card_gold/aqua/amber/teal/emerald span y=410..622 (cx=540 -> tx=0):
//   Kicker py=476 (ty=+0.504), Head py=552 (ty=+0.425)
// Card_hook_2027 spans y=392..652:
//   Kicker py=456 (ty=+0.525), Head py=558 (ty=+0.419)
// Zod_banner spans x=68..928 (cx=498 -> tx=-0.0778), y=1218..1442:
//   Head py=1312 (ty=-0.3667)
// Card_cta_h4 spans y=386..626 (cx=540 -> tx=0):
//   Kicker py=450 (ty=+0.531), Head py=526 (ty=+0.452)
const HEADLINES = [
  { f0: 4, f1: 89, tx: 0, ky: 0.525, hy: 0.422,
    kicker: 'GỢI Ý PHONG THỦY ĐINH MÙI', kColor: '#67E8F9', kSize: 4.4, kAnim: 'fadeRise',
    head: 'CON GIÁP NÀO\nHỢP ĐEO VÀNG?', hColor: '#FFF0C2', hSize: 9.8, hFont: 'trajan', hAnim: 'glowFlow' },
  { f0: 130, f1: 213, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'LỜI DẶN ÔNG BÀ XƯA', kColor: '#F4CF7B', kSize: 4.4, kAnim: 'fadeRise',
    head: '1 CHỈ VÀNG | CẢ NĂM MAY', hColor: '#FFFFFF', hSize: 7.4, hFont: 'trajan', hAnim: 'slideUp' },
  { f0: 271, f1: 352, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'NẠP ÂM NĂM 2027', kColor: '#67E8F9', kSize: 4.6, kAnim: 'fadeRise',
    head: 'THIÊN HÀ THỦY', hColor: '#E0F7FA', hSize: 11.4, hFont: 'trajan', hAnim: 'glowFlow' },
  { f0: 357, f1: 420, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'VÀNG KÍCH TÀI CỰC MẠNH', kColor: '#F4CF7B', kSize: 4.4, kAnim: 'fadeRise',
    head: '3 CON GIÁP MAY MẮN', hColor: '#FFF0C2', hSize: 8.6, hFont: 'trajan', hAnim: 'zoomDown' },
  // Zodiac reveals (lower plaque, no kicker needed — pill already says CON GIÁP THỨ NHẤT/HAI/BA!)
  { f0: 424, f1: 471, tx: -0.0778, hy: -0.3667, stagger: 0,
    head: 'TUỔI NGỌ', hColor: '#FFF0C2', hSize: 13.8, hFont: 'trajan', hAnim: 'glowFlow', bell: 0.14 },
  { f0: 623, f1: 709, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'ĐEO NHẪN HOẶC LẮC TAY VÀNG', kColor: '#F59E0B', kSize: 4.2, kAnim: 'fadeRise',
    head: 'CHỐT ĐƠN HANH THÔNG', hColor: '#FFFFFF', hSize: 7.2, hFont: 'trajan', hAnim: 'slideUp' },
  { f0: 715, f1: 747, tx: -0.0778, hy: -0.3667, stagger: 0,
    head: 'TUỔI HỢI', hColor: '#E0F7FA', hSize: 13.8, hFont: 'trajan', hAnim: 'glowFlow', bell: 0.14 },
  { f0: 969, f1: 1021, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'VÀNG ĐÁ SÁNG | CHARM KIM TIỀN', kColor: '#5EEAD4', kSize: 4.2, kAnim: 'fadeRise',
    head: 'GẶP HUNG HÓA CÁT', hColor: '#FFFFFF', hSize: 9.0, hFont: 'trajan', hAnim: 'zoomDown' },
  { f0: 1044, f1: 1080, tx: -0.0778, hy: -0.3667, stagger: 0,
    head: 'TUỔI MÃO', hColor: '#DCFCE7', hSize: 13.8, hFont: 'trajan', hAnim: 'glowFlow', bell: 0.14 },
  { f0: 1277, f1: 1349, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'CÂN BẰNG NĂNG LƯỢNG', kColor: '#4ADE80', kSize: 4.4, kAnim: 'fadeRise',
    head: 'GIỮ CHẶT LỘC LÁ', hColor: '#FFFFFF', hSize: 9.4, hFont: 'trajan', hAnim: 'slideUp' },
  { f0: 1379, f1: 1459, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'CÒN CÁC TUỔI KHÁC', kColor: '#F4CF7B', kSize: 4.4, kAnim: 'fadeRise',
    head: 'TINH GỌN | ĐÚNG NGÓN', hColor: '#FFF0C2', hSize: 8.2, hFont: 'trajan', hAnim: 'fadeRise' },
  { f0: 1549, f1: 1638, tx: 0, ky: 0.504, hy: 0.425,
    kicker: 'MẪU CHÁY HÀNG GẦN TẾT', kColor: '#F4CF7B', kSize: 4.4, kAnim: 'fadeRise',
    head: 'NHẪN KIM TIỀN', hColor: '#FFF0C2', hSize: 10.4, hFont: 'trajan', hAnim: 'glowFlow', bell: 0.12 },
  // Above HUYK #4 CTA
  { f0: 1830, f1: 1950, tx: 0, ky: 0.531, hy: 0.452,
    kicker: 'CẦN HUYK TƯ VẤN THEO TUỔI?', kColor: '#67E8F9', kSize: 4.4, kAnim: 'fadeRise',
    head: 'BÌNH LUẬN BÊN DƯỚI!', hColor: '#FFF0C2', hSize: 8.8, hFont: 'trajan', hAnim: 'lightBounce' },
];

// Clean concise native CapCut subtitles (UTM Bebas 5.0pt, ALL CAPS, <= 8 words, y=-0.618, clear of right rail!)
const SUBTITLES = [
  { f0: 5,    f1: 50,   text: 'SANG NĂM 2027, CON GIÁP NÀO' },
  { f0: 50,   f1: 91,   text: 'ĐEO VÀNG HỢP NHẤT?' },
  { f0: 91,   f1: 127,  text: 'CÙNG HUYK TÌM HIỂU NHÉ.' },
  { f0: 127,  f1: 170,  text: 'ÔNG BÀ XƯA NÓI, ĐEO MỘT CHỈ VÀNG' },
  { f0: 170,  f1: 216,  text: 'BẰNG CẢ NĂM CẦU MAY.' },
  { f0: 216,  f1: 270,  text: 'BƯỚC SANG NĂM 2027,' },
  { f0: 270,  f1: 305,  text: 'THUỘC NẠP ÂM THIÊN HÀ THỦY,' },
  { f0: 305,  f1: 355,  text: 'NÊN VÀNG LÀ NGUỒN NĂNG LƯỢNG' },
  { f0: 355,  f1: 423,  text: 'KÍCH TÀI MẠNH CHO 3 CON GIÁP SAU.' },
  { f0: 423,  f1: 472,  text: 'ĐẦU TIÊN LÀ TUỔI NGỌ.' },
  { f0: 472,  f1: 539,  text: 'NGỌ VÀ MÙI TẠO CỤC DIỆN LỤC HỢP.' },
  { f0: 539,  f1: 595,  text: 'ĐEO NHẪN HOẶC LẮC TAY VÀNG,' },
  { f0: 595,  f1: 620,  text: 'SẼ GIÚP TUỔI NGỌ' },
  { f0: 620,  f1: 666,  text: 'CHỐT ĐƠN HANH THÔNG,' },
  { f0: 666,  f1: 714,  text: 'TIỀN BẠC VỀ TAY ĐỀU ĐẶN.' },
  { f0: 714,  f1: 748,  text: 'THỨ HAI LÀ TUỔI HỢI.' },
  { f0: 748,  f1: 792,  text: 'NẰM TRONG BỘ TAM HỢP 2027,' },
  { f0: 792,  f1: 864,  text: 'MỞ RA NHIỀU CƠ HỘI LÀM ĂN MỚI.' },
  { f0: 864,  f1: 916,  text: 'TRANG SỨC VÀNG ĐÍNH ĐÁ SÁNG' },
  { f0: 916,  f1: 966,  text: 'HOẶC CHARM KIM TIỀN,' },
  { f0: 966,  f1: 1024, text: 'SẼ GIÚP BẢN MỆNH GẶP HUNG HÓA CÁT.' },
  { f0: 1024, f1: 1043, text: 'CUỐI CÙNG LÀ' },
  { f0: 1043, f1: 1081, text: 'TUỔI MÃO.' },
  { f0: 1081, f1: 1150, text: 'MANG HÀNH MỘC, ĐƯỢC THỦY TƯƠNG SINH' },
  { f0: 1150, f1: 1215, text: 'NÊN VẬN TRÌNH KHỞI SẮC RÕ RỆT.' },
  { f0: 1215, f1: 1274, text: 'ĐEO VÀNG GIÚP CÂN BẰNG NĂNG LƯỢNG,' },
  { f0: 1274, f1: 1352, text: 'GIỮ CHẶT LỘC LÁ, TRÁNH THẤT THOÁT.' },
  { f0: 1352, f1: 1376, text: 'CÒN CÁC TUỔI KHÁC' },
  { f0: 1376, f1: 1462, text: 'ƯU TIÊN THIẾT KẾ TINH GỌN,' },
  { f0: 1462, f1: 1491, text: 'ĐEO ĐÚNG NGÓN TAY' },
  { f0: 1491, f1: 1547, text: 'LÀ ĐỦ GIỮ VÍA BÌNH AN RỒI.' },
  { f0: 1547, f1: 1587, text: 'NHƯ CHIẾC NHẪN KIM TIỀN NÀY,' },
  { f0: 1587, f1: 1660, text: 'NHÀ HUYK GẦN TẾT LÀ CHÁY HÀNG.' },
  { f0: 1660, f1: 1712, text: 'THIẾT KẾ VỪA DỄ ĐEO HÀNG NGÀY,' },
  { f0: 1712, f1: 1786, text: 'VỪA GỬI LỜI CHÚC CHIÊU TÀI ĐẦU NĂM.' },
  { f0: 1786, f1: 1827, text: 'CHỊ EM CHẤM MẪU NÀY MẤY ĐIỂM?' },
  { f0: 1827, f1: 1878, text: 'HOẶC CẦN HUYK TƯ VẤN CHO TUỔI MÌNH' },
  { f0: 1878, f1: 1928, text: 'THÌ BÌNH LUẬN BÊN DƯỚI NHÉ.' },
];

// =========================================================================
// 2. MATERIALS & HELPERS (CapCut v10.0.0 "197.0.0" schema)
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
    ai_group_type: '', create_time: nowSec,
    duration: info.type === 'photo' ? 33333 : info.durUs,
    enter_from: 0, extra_info: info.name, file_Path: info.path,
    height: info.height, id, import_time: nowSec, import_time_ms: nowUs,
    item_source: 1, material_color_tag: '', md5: '', metetype: info.type,
    roughcut_time_range: { duration: info.type === 'photo' ? -1 : info.durUs, start: info.type === 'photo' ? -1 : 0 },
    sub_time_range: { duration: -1, start: -1 }, type: 0, width: info.width,
  });
  return id;
}

const videoMatByPath = new Map();
function addVideoMat(info, localMatId, allowReuse = false) {
  if (allowReuse && videoMatByPath.has(info.path)) return videoMatByPath.get(info.path);
  const id = nextUuid();
  const isPhoto = info.type === 'photo';
  materials.videos.push({
    id, unique_id: md5Hex(`${info.path}:${info.type}:${info.width}x${info.height}:${id}`),
    type: info.type, duration: isPhoto ? 10800000000 : info.durUs,
    path: info.path, media_path: '', local_id: '', has_audio: isPhoto ? false : info.hasAudio,
    reverse_path: '', intensifies_path: '', reverse_intensifies_path: '',
    intensifies_audio_path: '', cartoon_path: '', width: info.width, height: info.height,
    category_id: '', category_name: 'local', material_id: '', material_name: info.name, material_url: '',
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

function makeVideoSeg(o) {
  const refs = addVideoHelpers(o.speed ?? 1.0);
  if (o.transId) refs.push(o.transId);
  return {
    id: nextUuid(),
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
      flip: { vertical: false, horizontal: false }, alpha: 1.0,
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: o.materialId, extra_material_refs: refs,
    render_index: o.renderIndex, keyframe_refs: [], enable_lut: true, enable_adjust: true, enable_hsl: false, visible: true,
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
  if (/[—–·•…]/.test(o.text)) throw new Error(`Forbidden Unicode glyph in native text: "${o.text}"`);
  const id = nextUuid(), animId = nextUuid();
  const isSub = o.kind === 'subtitle';
  const styleEntry = {
    fill: { content: { render_type: 'solid', solid: { color: hexToRgb(o.colorHex) } } },
    font: { path: o.fontPath, id: '' }, size: o.fontSize, useLetterColor: true, range: [0, o.text.length],
  };
  if (o.borderWidth > 0) {
    styleEntry.strokes = [{ content: { render_type: 'solid', solid: { color: [0, 0, 0] } }, width: o.borderWidth, mode: 0 }];
  }
  const useShadow = Boolean(o.hasShadow);
  materials.texts.push({
    recognize_task_id: '', id, name: '', recognize_text: '', recognize_model: '', punc_model: '',
    type: isSub ? 'subtitle' : 'text',
    content: JSON.stringify({ text: o.text, styles: [styleEntry] }), base_content: '',
    words: { start_time: [], end_time: [], text: [] }, current_words: { start_time: [], end_time: [], text: [] },
    global_alpha: 1.0, combo_info: { text_templates: [] },
    caption_template_info: { resource_id: '', third_resource_id: '', resource_name: '', category_id: '', category_name: '', effect_id: '', request_id: '', path: '', is_new: false, source_platform: 0 },
    layer_weight: 1, letter_spacing: o.letterSpacing ?? 0.0, text_curve: null, text_loop_on_path: false,
    offset_on_path: 0.0, enable_path_typesetting: false, text_exceeds_path_process_type: 0,
    text_typesetting_paths: null, text_typesetting_paths_file: '', text_typesetting_path_index: 0,
    line_spacing: o.lineSpacing ?? 0.02, has_shadow: useShadow, shadow_color: useShadow ? '#000000' : '',
    shadow_alpha: useShadow ? 0.55 : 0.9, shadow_smoothing: useShadow ? 0.5 : 0.45,
    shadow_distance: useShadow ? 4.0 : 5.0, shadow_point: { x: 0.6363961030678928, y: -0.6363961030678928 },
    shadow_angle: -45.0, shadow_thickness_projection_enable: false, shadow_thickness_projection_angle: 0,
    shadow_thickness_projection_distance: 0, border_alpha: o.borderWidth > 0 ? 1.0 : 0.0,
    border_color: '#000000', border_width: o.borderWidth ?? 0.0, border_mode: 0, style_name: '',
    text_color: o.colorHex, text_alpha: 1.0, font_name: '', font_title: 'none', font_size: o.fontSize,
    font_path: o.fontPath, font_id: '', font_resource_id: '', initial_scale: 1.0, font_url: '',
    typesetting: 0, alignment: o.alignment ?? 1, line_feed: 1, use_effect_default_color: true,
    is_rich_text: false, shape_clip_x: false, shape_clip_y: false, ktv_color: '', text_to_audio_ids: [],
    bold_width: 0.0, italic_degree: 0, underline: false, underline_width: 0.05, underline_offset: 0.22,
    sub_type: 0, check_flag: 15, text_size: 30, font_category_name: '', font_source_platform: 0,
    font_third_resource_id: '', font_category_id: '', add_type: isSub ? 1 : 0, operation_type: 0,
    recognize_type: 0, fonts: [], background_color: '#000000', background_alpha: 0.0, background_style: 0,
    background_round_radius: 0.0, background_width: 0.14, background_height: 0.14,
    background_vertical_offset: 0.0, background_horizontal_offset: 0.0, background_fill: '',
    single_char_bg_enable: false, single_char_bg_color: '', single_char_bg_alpha: 1.0,
    single_char_bg_round_radius: 0.3, single_char_bg_width: 0, single_char_bg_height: 0,
    single_char_bg_vertical_offset: 0, single_char_bg_horizontal_offset: 0, font_team_id: '',
    tts_auto_update: false, text_preset_resource_id: '', group_id: '', preset_id: '', preset_name: '',
    preset_category: '', preset_category_id: '', preset_index: 0, preset_has_set_alignment: false,
    force_apply_line_max_width: false, language: '', relevance_segment: [], original_size: [],
    fixed_width: -1.0, fixed_height: -1.0, autoAdaptCanvasEnabled: false,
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
      duration: Math.min(a.duration, Math.floor((o.durUs || 600000) * 0.48)),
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
    target_timerange: { start: o.startUs, duration: o.durUs }, render_timerange: { start: 0, duration: 0 },
    desc: o.desc || '', state: 0, speed: 1.0, is_loop: false, is_tone_modify: false,
    reverse: false, intensifies_audio: false, cartoon: false, volume: 1.0, last_nonzero_volume: 1.0,
    clip: { scale: { x: 1.0, y: 1.0 }, rotation: 0.0, rotation3d: [], transform: { x: o.tx ?? 0, y: o.ty ?? 0 }, flip: { vertical: false, horizontal: false }, alpha: 1.0 },
    uniform_scale: { on: true, value: 1.0 }, material_id: o.matId, extra_material_refs: [o.animId],
    render_index: o.renderIndex, keyframe_refs: [], enable_lut: false, enable_adjust: false,
    enable_hsl: false, visible: true, group_id: '', enable_color_curves: true, enable_hsl_curves: true,
    track_render_index: o.trackRenderIndex, hdr_settings: null, hdr_vivid_settings: null,
    enable_color_wheels: true, track_attribute: 0, is_placeholder: false, template_id: '',
    enable_smart_color_adjust: false, template_scene: 'default', common_keyframes: [],
    caption_info: null, responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
    enable_color_match_adjust: false, enable_color_correct_adjust: false, enable_adjust_mask: false,
    raw_segment_id: '', lyric_keyframes: null, enable_video_mask: true, digital_human_template_group_id: '',
    color_correct_alg_result: '', source: 'segmentsourcenormal', enable_mask_stroke: false,
    enable_mask_shadow: false, enable_color_adjust_pro: false, segment_color_tag: '', lumi_occlusion: null,
  };
}

function addAudioSeg(o) {
  const matId = nextUuid();
  materials.audios.push({
    id: matId, unique_id: md5Hex(`${o.path}:${matId}`), type: o.type, name: o.name,
    duration: o.durUs, path: o.path, category_name: o.categoryName || '', wave_points: [],
    music_id: '', app_id: o.appId ?? 0, text_id: '', tone_type: '', source_platform: o.sourcePlatform ?? 0,
    video_id: '', effect_id: o.effectId || '', resource_id: o.resourceId || '', third_resource_id: '',
    category_id: o.categoryId || '', intensifies_path: '', formula_id: '', check_flag: 1, team_id: '',
    local_material_id: o.localMatId || '', tone_speaker: '', mock_tone_speaker: '', tone_effect_id: '',
    tone_effect_name: '', tone_platform: '', cloned_model_type: '', tone_category_id: '',
    tone_category_name: '', tone_second_category_id: '', tone_second_category_name: '',
    tone_emotion_name_key: '', tone_emotion_style: '', tone_emotion_role: '', tone_emotion_selection: '',
    tone_emotion_scale: 0, moyin_emotion: '', request_id: '', query: '', search_id: '',
    sound_separate_type: '', is_text_edit_overdub: false, is_ugc: false, is_ai_clone_tone: false,
    is_ai_clone_tone_post: false, source_from: '', copyright_limit_type: 'none', aigc_history_id: '',
    aigc_item_id: '', music_source: '', pgc_id: '', pgc_name: '',
    similiar_music_info: { original_song_id: '', original_song_name: '' }, ai_music_type: 0,
    ai_music_enter_from: '', lyric_type: 0, tts_task_id: '', tts_generate_scene: '',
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
    id: nextUuid(), source_timerange: { start: o.srcStartUs, duration: o.srcDurUs },
    target_timerange: { start: o.tgtStartUs, duration: o.tgtDurUs }, render_timerange: { start: 0, duration: 0 },
    desc: o.desc || '', state: 0, speed: 1.0, is_loop: false, is_tone_modify: false,
    reverse: false, intensifies_audio: false, cartoon: false, volume: o.volume ?? 1.0, last_nonzero_volume: 1.0,
    clip: null, uniform_scale: null, material_id: matId, extra_material_refs: [sId, pId, bId, chId, vId],
    render_index: 0, keyframe_refs: [], enable_lut: false, enable_adjust: false, enable_hsl: false,
    visible: true, group_id: '', enable_color_curves: true, enable_hsl_curves: true,
    track_render_index: o.trackRenderIndex, hdr_settings: null, hdr_vivid_settings: null,
    enable_color_wheels: true, track_attribute: 0, is_placeholder: false, template_id: '',
    enable_smart_color_adjust: false, template_scene: 'default', common_keyframes: [],
    caption_info: null, responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
    enable_color_match_adjust: false, enable_color_correct_adjust: false, enable_adjust_mask: false,
    raw_segment_id: '', lyric_keyframes: null, enable_video_mask: true, digital_human_template_group_id: '',
    color_correct_alg_result: '', source: 'segmentsourcenormal', enable_mask_stroke: false,
    enable_mask_shadow: false, enable_color_adjust_pro: false, segment_color_tag: '', lumi_occlusion: null,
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
const sfxEvents = [];
let trackIdx = 0;

// --- TRACK 0 (Main Video): Thumb BG + 36 Body Cuts + Official Outro ---
const t0Segs = [];
const tBg = addMedia(`${THUMB_DIR}/thumb_bg_seamless.jpg`);
t0Segs.push(makeVideoSeg({
  materialId: tBg.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
  tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, renderIndex: 0, trackRenderIndex: 0, desc: 'thumb_bg',
}));

const usedFiles = new Set();
let brollUs = 0, huykUs = 0;
for (let i = 0; i < TRACK0_PLAN.length; i++) {
  const item = TRACK0_PLAN[i];
  if (usedFiles.has(item.file)) throw new Error(`Duplicate Track 0 file: ${item.file}`);
  usedFiles.add(item.file);
  const { info, matId } = addMedia(item.file);
  const stUs = fToUs(item.f0), enUs = fToUs(item.f1), durUs = enUs - stUs;
  if (durUs - info.durUs > 35000) throw new Error(`Clip too short #${i}: ${info.name} need ${durUs} > ${info.durUs}`);
  let transId = null;
  if (item.transOut) {
    transId = addTransition(item.transOut[0], item.transOut[1]);
    if (item.whoosh) sfxEvents.push({ key: 'whoosh', startUs: enUs - Math.round(item.transOut[1] * 0.5), vol: item.whoosh });
  }
  t0Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: Math.min(durUs, info.durUs),
    tgtStartUs: stUs, tgtDurUs: durUs,
    scale: item.scale ?? 1.0, tx: item.tx ?? 0.0, ty: item.ty ?? 0.0,
    volume: 0.0, renderIndex: 0, trackRenderIndex: 0, transId,
    desc: `${item.kind}_${String(i + 1).padStart(2, '0')}_${path.basename(item.file, '.mp4')}`,
  }));
  if (item.kind === 'broll') brollUs += durUs; else huykUs += durUs;
}

const OUTRO_DUR_US = Math.min(outroInfo.durUs, 2233333);
t0Segs.push(makeVideoSeg({
  materialId: addVideoMat(outroInfo, outroLocalId), srcStartUs: 0, srcDurUs: OUTRO_DUR_US,
  tgtStartUs: BODY_END_US, tgtDurUs: OUTRO_DUR_US,
  volume: 1.0, renderIndex: 0, trackRenderIndex: 0, desc: 'huyk_official_outro',
}));
const TOTAL_DUR_US = BODY_END_US + OUTRO_DUR_US;
tracks.push({ id: nextUuid(), type: 'video', segments: t0Segs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 1: Thumb Hero Layer 2 RGBA ---
{
  const hero = addMedia(`${THUMB_DIR}/thumb_hero_2027_rgba.png`);
  tracks.push({
    id: nextUuid(), type: 'video',
    segments: [makeVideoSeg({
      materialId: hero.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
      tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, renderIndex: 1, trackRenderIndex: trackIdx, desc: 'thumb_hero_rgba',
    })],
    flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
  });
  trackIdx++;
}

// --- TRACK 2: Thumb HuyK Cutout Layer 3 + Contiguous Scrim / Zodiac Plaque / HuyK Lacquer Frames ---
const t2Segs = [];
{
  const cut = addMedia(HUYK_CUTOUT);
  t2Segs.push(makeVideoSeg({
    materialId: cut.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, scale: 0.77, tx: 0.06, ty: -0.25,
    renderIndex: 2, trackRenderIndex: trackIdx, desc: 'thumb_huyk_cutout',
  }));
}
// Coalesce consecutive identical frame types from TRACK0_PLAN
const frameRuns = [];
for (const item of TRACK0_PLAN) {
  const fn = item.frame === 'zodiac' ? 'frame_zodiac_plate.png'
    : item.frame === 'huyk_oct' ? 'frame_huyk_arch_ngo.png'
    : item.frame === 'huyk_wide' ? 'frame_huyk_wide.png'
    : 'scrim_celestial.png';
  if (frameRuns.length && frameRuns[frameRuns.length - 1].fn === fn) {
    frameRuns[frameRuns.length - 1].f1 = item.f1;
  } else {
    frameRuns.push({ fn, f0: item.f0, f1: item.f1 });
  }
}
for (const r of frameRuns) {
  const { matId } = addMedia(`${GFX_DIR}/${r.fn}`, true);
  const stUs = fToUs(r.f0), durUs = fToUs(r.f1) - stUs;
  t2Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs, tgtStartUs: stUs, tgtDurUs: durUs,
    renderIndex: 2, trackRenderIndex: trackIdx, desc: path.basename(r.fn, '.png'),
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t2Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 3: Thumb Orange Sidebar Layer 4 + Celestial 3-Zodiac Tracker Bar ---
const t3Segs = [];
{
  const bar = addMedia(ORANGE_BAR);
  t3Segs.push(makeVideoSeg({
    materialId: bar.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, renderIndex: 3, trackRenderIndex: trackIdx, desc: 'thumb_orange_sidebar',
  }));
}
for (const trk of TRACKERS) {
  const { matId } = addMedia(`${GFX_DIR}/${trk.file}`, true);
  const stUs = fToUs(trk.f0), durUs = fToUs(trk.f1) - stUs;
  t3Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs, tgtStartUs: stUs, tgtDurUs: durUs,
    renderIndex: 3, trackRenderIndex: trackIdx, desc: path.basename(trk.file, '.png'),
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t3Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 4: Frosted Highlight Cards, Astrolabe Diagrams & Zodiac Reveal Plaques ---
const t4Segs = [];
for (const cd of CARDS) {
  const { matId } = addMedia(`${GFX_DIR}/${cd.file}`, true);
  const stUs = fToUs(cd.f0), durUs = fToUs(cd.f1) - stUs;
  t4Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs, tgtStartUs: stUs, tgtDurUs: durUs,
    renderIndex: 4, trackRenderIndex: trackIdx, desc: path.basename(cd.file, '.png'),
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t4Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACK A: Thumb Layer 5 Neon Green Title (f0..f3) ---
{
  const { matId, animId } = addTextMat({
    kind: 'text', text: '2027 CON GIÁP NÀO\nHỢP ĐEO VÀNG?', colorHex: '#00FF18',
    fontSize: 12.6, fontPath: FONT_BEBAS, borderWidth: 0.11, hasShadow: false,
    lineSpacing: 0.02, lineMaxWidth: 0.78,
  });
  tracks.push({
    id: nextUuid(), type: 'text',
    segments: [makeTextSeg({
      matId, animId, startUs: 0, durUs: THUMB_DUR_US, tx: 0.175, ty: -0.345,
      renderIndex: 14000, trackRenderIndex: trackIdx, desc: 'thumb_title',
    })],
    flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
  });
  trackIdx++;
}

// --- TEXT TRACK B: 38 Clean Single-Line Subtitles (UTM Bebas 5.0pt, ALL CAPS, y=-0.618, clear of right rail!) ---
const subSegs = [];
for (let i = 0; i < SUBTITLES.length; i++) {
  const s = SUBTITLES[i];
  const stUs = fToUs(s.f0), durUs = fToUs(s.f1) - stUs;
  const { matId, animId } = addTextMat({
    kind: 'subtitle', text: s.text, colorHex: '#FFFFFF',
    fontSize: 5.0, fontPath: FONT_BEBAS, borderWidth: 0.10, hasShadow: true,
    lineSpacing: 0.02, lineMaxWidth: 0.76,
  });
  subSegs.push(makeTextSeg({
    matId, animId, startUs: stUs, durUs, tx: -0.075, ty: -0.618,
    renderIndex: 14001, trackRenderIndex: trackIdx, desc: `sub_${i + 1}`,
  }));
}
tracks.push({ id: nextUuid(), type: 'text', segments: subSegs, flag: 1, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACKS C & D: Imperial Serif Staggered Kickers & Headlines ---
const kickerSegs = [], headSegs = [];
for (let i = 0; i < HEADLINES.length; i++) {
  const h = HEADLINES[i];
  const stUs = fToUs(h.f0), enUs = fToUs(h.f1), durUs = enUs - stUs;
  if (h.kicker) {
    const k = addTextMat({
      kind: 'text', text: h.kicker, colorHex: h.kColor,
      fontSize: h.kSize, fontPath: FONT_AVO_BOLD, borderWidth: 0.0, hasShadow: false,
      letterSpacing: 0.10, lineMaxWidth: 0.84, animKey: h.kAnim, durUs,
    });
    kickerSegs.push(makeTextSeg({
      matId: k.matId, animId: k.animId, startUs: stUs, durUs, tx: h.tx, ty: h.ky,
      renderIndex: 14002, trackRenderIndex: trackIdx, desc: `kicker_${i + 1}`,
    }));
  }
  const stag = h.stagger !== undefined ? h.stagger : 3;
  const hStUs = stUs + fToUs(stag), hDurUs = enUs - hStUs;
  const hd = addTextMat({
    kind: 'text', text: h.head, colorHex: h.hColor,
    fontSize: h.hSize, fontPath: h.hFont === 'penumbra' ? FONT_PENUMBRA : FONT_TRAJAN,
    borderWidth: 0.0, hasShadow: true, letterSpacing: 0.04, lineSpacing: 0.08,
    lineMaxWidth: 0.84, animKey: h.hAnim, durUs: hDurUs,
  });
  headSegs.push(makeTextSeg({
    matId: hd.matId, animId: hd.animId, startUs: hStUs, durUs: hDurUs, tx: h.tx, ty: h.hy,
    renderIndex: 14003, trackRenderIndex: trackIdx + 1, desc: `head_${i + 1}`,
  }));
  if (h.bell) sfxEvents.push({ key: 'bell', startUs: stUs, vol: h.bell });
}
tracks.push({ id: nextUuid(), type: 'text', segments: kickerSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;
tracks.push({ id: nextUuid(), type: 'text', segments: headSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- AUDIO TRACK 1: Continuous Original Voice+BGM (f3..f1953, volume 0.90 -> peak <= -0.9 dB) ---
const bodyAudioDurUs = BODY_END_US - THUMB_DUR_US; // 65,000,000 us
tracks.push({
  id: nextUuid(), type: 'audio',
  segments: [addAudioSeg({
    type: 'video_original_sound', name: origInfo.name, path: origInfo.path,
    durUs: origInfo.durUs, localMatId: origLocalId, categoryName: 'local',
    srcStartUs: THUMB_DUR_US, srcDurUs: bodyAudioDurUs,
    tgtStartUs: THUMB_DUR_US, tgtDurUs: bodyAudioDurUs,
    volume: 0.90, trackRenderIndex: trackIdx, desc: 'orig_voice_bgm_continuous',
  })],
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx++;

// --- AUDIO TRACK 2: Subtle Cached SFX (Bell on zodiac reveals & Kim Tiền, Whoosh on chapter pivots & Outro) ---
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
// 4. ASSEMBLE DRAFT JSONs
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
  draft_segment_extra_info: [], draft_timeline_materials_size_: totalMaterialsBytes,
  draft_type: '', draft_web_article_video_enter_from: '', pippit_avatar_url: '', pippit_extra_info: '',
  pippit_id: '', pippit_user_name: '', tm_draft_cloud_completed: '', tm_draft_cloud_entry_id: -1,
  tm_draft_cloud_modified: 0, tm_draft_cloud_parent_entry_id: -1, tm_draft_cloud_space_id: -1,
  tm_draft_cloud_user_id: -1, tm_draft_create: ORIG_TM_CREATE, tm_draft_modified: nowUs,
  tm_draft_removed: 0, tm_duration: TOTAL_DUR_US,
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

for (let ti = 1; ti < tracks.length; ti++) {
  const segs = tracks[ti].segments;
  for (let i = 1; i < segs.length; i++) {
    const a = segs[i - 1].target_timerange, b = segs[i].target_timerange;
    if (b.start < a.start + a.duration) {
      throw new Error(`Overlap on track ${ti} (${tracks[ti].type}) between ${segs[i - 1].desc} and ${segs[i].desc}`);
    }
  }
}

const allHelpers = new Set([
  ...materials.speeds, ...materials.placeholder_infos, ...materials.canvases,
  ...materials.sound_channel_mappings, ...materials.material_colors, ...materials.loudnesses,
  ...materials.vocal_separations, ...materials.beats, ...materials.transitions,
  ...materials.material_animations,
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
for (const v of materials.videos) if (!fs.existsSync(v.path)) throw new Error(`Missing video on disk: ${v.path}`);
for (const a of materials.audios) if (!fs.existsSync(a.path)) throw new Error(`Missing audio on disk: ${a.path}`);
for (const t of materials.texts) {
  const parsed = JSON.parse(t.content);
  if (/[—–·•…]/.test(parsed.text)) throw new Error(`Forbidden glyph: ${parsed.text}`);
  if (!fs.existsSync(t.font_path)) throw new Error(`Missing font: ${t.font_path}`);
}

const dcStr = JSON.stringify(draftContent);
if (!dcStr.endsWith('"fps":{"num":0,"den":1}}}')) throw new Error('Unexpected closing tail!');
fs.writeFileSync(`${OUT_DIR}/draft_content.json`, dcStr, 'utf8');
fs.writeFileSync(`${OUT_DIR}/draft_meta_info.json`, JSON.stringify(draftMeta), 'utf8');
fs.writeFileSync(`${OUT_DIR}/draft_virtual_store.json`, JSON.stringify(draftVirtual), 'utf8');

const summary = {
  status: 'PASS',
  draft_name: DRAFT_NAME,
  style: 'Imperial Celestial Indigo & Burnished Gold — Sơn Mài Đông Á',
  total_dur_sec: +(TOTAL_DUR_US / 1e6).toFixed(3),
  total_dur_us: TOTAL_DUR_US,
  broll_pct: +((brollUs / (brollUs + huykUs)) * 100).toFixed(1),
  huyk_pct: +((huykUs / (brollUs + huykUs)) * 100).toFixed(1),
  track_count: tracks.length,
  track0_segments: t0Segs.length,
  unique_body_files: usedFiles.size,
  subtitles: subSegs.length,
  headlines: HEADLINES.length,
  cards_and_diagrams: CARDS.length,
  transitions: materials.transitions.length,
  sfx: sfxSegs.length,
  meta_items: metaItems.length,
  materials_bytes: totalMaterialsBytes,
  draft_content_bytes: Buffer.byteLength(dcStr, 'utf8'),
};
fs.writeFileSync(`${OUT_DIR}/summary.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
