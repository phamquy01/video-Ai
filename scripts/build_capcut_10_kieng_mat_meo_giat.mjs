#!/usr/bin/env node
/**
 * Build CapCut Desktop v9.9.0 beat-synced & voice-synced "giật giật" draft
 * for project: "10 - kiềng mắt mèo"
 *
 * Uses ONLY the 3 pre-imported product videos + the existing 17.5s audio track.
 * Preserves original draft_id, draft_content.id, audio track, and local_material_ids.
 * Applies verified clean non-dissolve non-Chinese-text source windows,
 * native CapCut v9.9.0 multi-axis common_keyframes (KFTypeScaleX/Y, KFTypePositionX/Y,
 * KFTypeRotation), 4 cached "Kéo vào" drop transitions, and audio user_beats markers.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const SCRATCH_DIR =
  'C:/Users/dochu/.gemini/antigravity/brain/c9512a20-88b2-497f-9bf4-b426bdbf2c30/scratch';
const ORIG_DIR = path.join(SCRATCH_DIR, 'orig_10_kieng_mat_meo');
const OUT_DIR = path.join(SCRATCH_DIR, 'generated_10_kieng_mat_meo');
const CHUNKS_DIR = path.join(OUT_DIR, 'chunks');

fs.mkdirSync(CHUNKS_DIR, { recursive: true });

// Deterministic UUID generator (fresh seed)
const SEED_LABEL = 'capcut-10-kieng-mat-meo-giat-v1';
let uuidCounter = 0;
function nextUuid() {
  uuidCounter += 1;
  const hash = crypto
    .createHash('sha256')
    .update(`${SEED_LABEL}:${uuidCounter}`)
    .digest('hex');
  return [
    hash.slice(0, 8).toUpperCase(),
    hash.slice(8, 12).toUpperCase(),
    `4${hash.slice(13, 16).toLowerCase()}`,
    `8${hash.slice(17, 20).toUpperCase()}`,
    hash.slice(20, 32).toUpperCase(),
  ].join('-');
}

// Frame -> microsecond exact 30fps grid (matches CapCut's exact frame math)
function frameToUs(f) {
  return Math.round((f * 1_000_000) / 30);
}

// Exact geometric minimum uniform scale to cover 1080x1920 with zero black corners
function minCoverScale(rotDeg, tx, ty) {
  const rad = (Math.abs(rotDeg) * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const uNeed = c + (16 / 9) * s + Math.abs(tx) * c + (16 / 9) * Math.abs(ty) * s;
  const vNeed = (9 / 16) * s + c + (9 / 16) * Math.abs(tx) * s + Math.abs(ty) * c;
  return Math.max(uNeed, vNeed) + 0.015;
}

// Source media specs (exact ffprobe + draft_meta_info.json local_material_id + 0.1s micro-QC safe ranges)
const MEDIA = {
  V1: {
    key: 'V1',
    name: '旋转克拉恋人耳饰精致小巧洋气时尚款#网红饰品 #精致女人必备 #小众首饰.mp4',
    path: 'D:/K4/T12/2/A4 - bông tai giọt trăng/旋转克拉恋人耳饰精致小巧洋气时尚款#网红饰品 #精致女人必备 #小众首饰.mp4',
    localMaterialId: '0fb01680-508f-44f3-9139-5716eeb08e14',
    durationUs: 13_433_333,
    width: 1080,
    height: 1920,
    fps: 30,
    size: 2_952_887,
    // 100% single continuous shot, clean everywhere (avoiding finger-blocked 5.7..10.5s)
    safeWindowsSec: [
      [0.0, 5.65],
      [10.55, 13.4],
    ],
  },
  V2: {
    key: 'V2',
    name: '就喜欢这样有个性的耳环戴出门超有范儿#高端饰品 #耳饰 #耳环控 #高端轻奢 #高级感.mp4',
    path: 'D:/K4/T12/2/A4 - bông tai giọt trăng/就喜欢这样有个性的耳环戴出门超有范儿#高端饰品 #耳饰 #耳环控 #高端轻奢 #高级感.mp4',
    localMaterialId: '0833da7b-ac16-4138-bf44-585965cf3650',
    durationUs: 8_566_667,
    width: 1440,
    height: 2560,
    fps: 60,
    size: 1_224_676,
    // Verified at 0.1s micro-QC: excludes dissolve + "可旋转" text (3.3..5.15s) & mid dissolve (6.55..6.85s)
    safeWindowsSec: [
      [0.0, 2.25],
      [5.2, 6.5],
      [6.9, 8.52],
    ],
  },
  V3: {
    key: 'V3',
    name: '新款旋转耳环真的不挑人不挑衣服谁戴谁好看#耳环 #美出高级感 #时尚饰品 #女神必备.mp4',
    path: 'D:/K4/T12/2/A4 - bông tai giọt trăng/新款旋转耳环真的不挑人不挑衣服谁戴谁好看#耳环 #美出高级感 #时尚饰品 #女神必备.mp4',
    localMaterialId: '3fa975f0-2e5f-4c86-94ba-3ce7a68fdbe1',
    durationUs: 8_766_667,
    width: 1440,
    height: 2560,
    fps: 60,
    size: 1_231_919,
    // Verified at 0.1s micro-QC: excludes all dissolves (1.32..1.75s, 3.25..4.15s, 4.85..5.15s, 6.65..6.98s)
    safeWindowsSec: [
      [0.0, 1.3],
      [4.2, 4.82],
      [5.2, 6.6],
      [7.05, 8.72],
    ],
  },
};

const AUDIO_SIZE = 280_075;

// Verified local cached CapCut transition: "Kéo vào"
const KEO_VAO_CACHE = {
  name: 'Kéo vào',
  effect_id: '6724226861666144779',
  resource_id: '6724226861666144779',
  third_resource_id: '6724226861666144779',
  path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32',
};

// Beat-synced & voice-synced 33-segment choreography covering frames 0..525 (0..17,500,000 us exact)
const PLAN = [
  // === ACT 1: VOICEOVER HOOK (0.000s - 3.867s) ===
  // "Mày cứ làm độc, đẹp, long lanh cho chị. Tiền nong không cần biết!"
  {
    id: 'S01',
    fStart: 0,
    fEnd: 33, // 0.000s - 1.100s (1.100s)
    src: 'V3',
    srcStartSec: 0.18,
    speed: 1.0,
    flipH: false,
    motion: { kind: 'voice_box_open', hitsMs: [533, 733] },
    note: 'Mở hộp nhung kem -> giật nhẹ "Mày cứ làm" (0.53s) -> lộ đôi bông tai lấp lánh',
  },
  {
    id: 'S02',
    fStart: 33,
    fEnd: 42, // 1.100s - 1.400s (0.300s)
    src: 'V2',
    srcStartSec: 0.05,
    speed: 1.0,
    flipH: false,
    motion: { kind: 'voice_snap', dir: 1, peak: 1.27, rot: 2.5 },
    note: 'Voice "độc" (1.09s) — macro 2K tia sáng lấp lánh',
  },
  {
    id: 'S03',
    fStart: 42,
    fEnd: 51, // 1.400s - 1.700s (0.300s)
    src: 'V1',
    srcStartSec: 0.15,
    speed: 1.0,
    flipH: false,
    motion: { kind: 'voice_snap', dir: -1, peak: 1.27, rot: 2.5 },
    note: 'Voice "đẹp" (1.39s) — cận đôi bông tai sóng đôi lấp lánh',
  },
  {
    id: 'S04',
    fStart: 51,
    fEnd: 71, // 1.700s - 2.367s (0.667s)
    src: 'V2',
    srcStartSec: 6.0,
    speed: 0.75, // uses 0.50s -> 6.00..6.50s (blazing star flare at 6.3-6.4s!)
    flipH: false,
    motion: { kind: 'voice_double', dir: 1, subHitMs: 300, peak: 1.26, rot: 2.3 },
    note: 'Voice "long" (1.70s) + "lanh" (2.00s) — 2K tia sao sáng rực slow-mo',
  },
  {
    id: 'S05',
    fStart: 71,
    fEnd: 87, // 2.367s - 2.900s (0.533s)
    src: 'V3',
    srcStartSec: 7.35,
    speed: 1.0, // 7.35..7.88s (star flare at 7.6s!)
    flipH: false,
    motion: { kind: 'voice_snap', dir: -1, peak: 1.29, rot: 2.7 },
    note: 'Voice "cho chị" (2.39s, onset cực mạnh) — xoay đá lóe tia 2K',
  },
  {
    id: 'S06',
    fStart: 87,
    fEnd: 104, // 2.900s - 3.467s (0.567s)
    src: 'V1',
    srcStartSec: 1.2,
    speed: 1.0, // 1.20..1.77s
    flipH: false,
    motion: { kind: 'voice_snap', dir: 1, peak: 1.26, rot: 2.3 },
    note: 'Voice "Tiền nong" (2.90s) — cầm đôi bông tai xoay sáng',
  },
  {
    id: 'S07',
    fStart: 104,
    fEnd: 116, // 3.467s - 3.867s (0.400s)
    src: 'V2',
    srcStartSec: 0.35,
    speed: 1.0, // 0.35..0.75s — blazing macro star-flare unobstructed!
    flipH: true,
    motion: { kind: 'voice_triple_buildup', dir: 1 },
    transitionOutUs: 166_666,
    note: 'Voice "không - cần - biết!" (3.47/3.60/3.73s) — giật 3 nấc lao vào drop!',
  },

  // === ACT 2: FIRST BASS DROP (3.867s - 5.867s) ===
  {
    id: 'S08',
    fStart: 116,
    fEnd: 124, // 3.867s - 4.133s (0.267s)
    src: 'V3',
    srcStartSec: 4.53,
    speed: 1.0, // 4.53..4.80s
    flipH: false,
    motion: { kind: 'beat_pickup', dir: -1, peak: 1.26, rot: 2.3 },
    note: 'Pre-drop pickup bass (3.86s) — vừa đeo lên tai sáng bừng',
  },
  {
    id: 'S09',
    fStart: 124,
    fEnd: 138, // 4.133s - 4.600s (0.467s)
    src: 'V2',
    srcStartSec: 7.0,
    speed: 1.0, // 7.00..7.47s (star flare 7.2s)
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: -1, climax: true },
    note: 'DROP KICK 1 (4.12s, onset 0.872) — giật mạnh 2K vuốt má lóe tia',
  },
  {
    id: 'S10',
    fStart: 138,
    fEnd: 151, // 4.600s - 5.033s (0.433s)
    src: 'V3',
    srcStartSec: 5.2,
    speed: 1.0, // 5.20..5.63s
    flipH: false,
    motion: { kind: 'beat_slam', dir: -1, yDir: 1, climax: false },
    note: 'DROP KICK 2 (4.59s) — góc tai phải 2K sắc nét',
  },
  {
    id: 'S11',
    fStart: 151,
    fEnd: 164, // 5.033s - 5.467s (0.433s)
    src: 'V1',
    srcStartSec: 3.55,
    speed: 1.0, // 3.55..3.98s
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: -1, climax: false },
    note: 'DROP KICK 3 (5.02s) — cận mở khóa vòng vàng',
  },
  {
    id: 'S12',
    fStart: 164,
    fEnd: 176, // 5.467s - 5.867s (0.400s)
    src: 'V2',
    srcStartSec: 0.0,
    speed: 1.0, // 0.00..0.40s — blazing macro star-flare diamond fire (mirrored)
    flipH: true,
    motion: { kind: 'beat_slam', dir: -1, yDir: 1, climax: false },
    note: 'DROP KICK 4 (5.45s) — macro 2K tia sao sáng rực cực nét',
  },

  // === ACT 3: SYNCOPATED MELODIC BRIDGE (5.867s - 7.600s) ===
  {
    id: 'S13',
    fStart: 176,
    fEnd: 195, // 5.867s - 6.500s (0.633s)
    src: 'V1',
    srcStartSec: 4.75,
    speed: 1.0, // 4.75..5.38s
    flipH: false,
    motion: {
      kind: 'beat_groove',
      dir: 1,
      entryPeak: 1.22,
      entryRot: 2.0,
      subBeats: [{ ms: 233, peak: 1.2, rot: -1.8 }], // 6.10s syncopated peak
    },
    note: 'Bridge syncopation (5.87s + 6.10s) — động tác đeo lên tai',
  },
  {
    id: 'S14',
    fStart: 195,
    fEnd: 208, // 6.500s - 6.933s (0.433s)
    src: 'V3',
    srcStartSec: 5.65,
    speed: 1.0, // 5.65..6.08s
    flipH: false,
    motion: { kind: 'beat_slam', dir: -1, yDir: -1, climax: false },
    note: 'Syncopated hit (6.50s) — góc tai 2K lấp lánh',
  },
  {
    id: 'S15',
    fStart: 208,
    fEnd: 221, // 6.933s - 7.367s (0.433s)
    src: 'V2',
    srcStartSec: 5.25,
    speed: 1.0, // 5.25..5.68s
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: 1, climax: false },
    note: 'Syncopated hit (6.93s) — bàn tay lướt nhẹ tôn dáng bông tai',
  },
  {
    id: 'S16',
    fStart: 221,
    fEnd: 228, // 7.367s - 7.600s (0.233s)
    src: 'V1',
    srcStartSec: 10.6,
    speed: 1.0, // 10.60..10.83s
    flipH: false,
    motion: { kind: 'beat_pickup', dir: -1, peak: 1.27, rot: 2.4 },
    transitionOutUs: 166_666,
    note: 'Pre-main-drop snare snap (7.36s) -> Kéo vào nổ Main Drop!',
  },

  // === ACT 4: MAIN 139.53 BPM DROP (7.600s - 17.500s) ===
  // --- Bar 1: 4 Rapid 1-Beat Slams (7.600s - 9.300s) ---
  {
    id: 'S17',
    fStart: 228,
    fEnd: 241, // 7.600s - 8.033s (0.433s)
    src: 'V3',
    srcStartSec: 7.9,
    speed: 1.0, // 7.90..8.33s
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: -1, climax: true },
    note: 'MAIN DROP B10 (7.60s, bass 0.221) — giật cực mạnh 2K trên tai',
  },
  {
    id: 'S18',
    fStart: 241,
    fEnd: 254, // 8.033s - 8.467s (0.433s)
    src: 'V2',
    srcStartSec: 7.5,
    speed: 1.0, // 7.50..7.93s (blazing star flare at 7.7s!)
    flipH: false,
    motion: { kind: 'beat_slam', dir: -1, yDir: 1, climax: false },
    note: 'Beat 11 (8.02s) — 2K tai trái lóe tia sáng mạnh',
  },
  {
    id: 'S19',
    fStart: 254,
    fEnd: 267, // 8.467s - 8.900s (0.433s)
    src: 'V1',
    srcStartSec: 2.1,
    speed: 1.0, // 2.10..2.53s
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: -1, climax: false },
    note: 'Beat 12 (8.45s) — cận cả đôi bông tai xoay sáng',
  },
  {
    id: 'S20',
    fStart: 267,
    fEnd: 279, // 8.900s - 9.300s (0.400s)
    src: 'V3',
    srcStartSec: 6.12,
    speed: 1.0, // 6.12..6.52s
    flipH: true,
    motion: { kind: 'beat_slam', dir: -1, yDir: 1, climax: false },
    note: 'Beat 13 (8.88s) — góc nghiêng 2K sắc nét',
  },

  // --- Bar 2: 2-Beat Luxury Groove with Mid-Beat In-Clip Giật (9.300s - 11.467s) ---
  {
    id: 'S21',
    fStart: 279,
    fEnd: 305, // 9.300s - 10.167s (0.867s)
    src: 'V1',
    srcStartSec: 11.1,
    speed: 1.0, // 11.10..11.97s
    flipH: false,
    motion: {
      kind: 'beat_groove',
      dir: 1,
      entryPeak: 1.27,
      entryRot: 2.5,
      subBeats: [{ ms: 433, peak: 1.24, rot: -2.2 }], // Beat 15 (9.74s)
    },
    note: 'Beat 14 (9.31s) + Beat 15 (9.74s) — hero trên tai rõ nét, giật đôi theo nhịp',
  },
  {
    id: 'S22',
    fStart: 305,
    fEnd: 331, // 10.167s - 11.033s (0.867s)
    src: 'V2',
    srcStartSec: 7.93,
    speed: 0.658, // 0.57s -> 7.93..8.50s (60fps -> 39.5fps silky luxury slow-mo!)
    flipH: true,
    motion: {
      kind: 'beat_groove',
      dir: -1,
      entryPeak: 1.27,
      entryRot: -2.5,
      subBeats: [{ ms: 433, peak: 1.24, rot: 2.2 }], // Beat 17 (10.60s)
    },
    note: 'Beat 16 (10.17s) + Beat 17 (10.60s) — slow-mo 2K tia sáng lấp lánh',
  },
  {
    id: 'S23',
    fStart: 331,
    fEnd: 344, // 11.033s - 11.467s (0.433s)
    src: 'V1',
    srcStartSec: 4.05,
    speed: 1.0, // 4.05..4.48s
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: -1, climax: false, endPull: 1.18 },
    transitionOutUs: 200_000,
    note: 'Beat 18 (11.03s) — lấy đà Kéo vào cao trào Bar 3!',
  },

  // --- Bar 3: High-Energy Climax Burst (11.467s - 14.033s) ---
  {
    id: 'S24',
    fStart: 344,
    fEnd: 357, // 11.467s - 11.900s (0.433s)
    src: 'V2',
    srcStartSec: 5.68,
    speed: 0.74, // 0.32s -> 5.68..6.00s (60fps -> 44fps)
    flipH: false,
    motion: { kind: 'beat_slam', dir: -1, yDir: -1, climax: true },
    note: 'CLIMAX B19 (11.45s, onset 0.720) — giật cực mạnh 2K trên tai',
  },
  {
    id: 'S25',
    fStart: 357,
    fEnd: 370, // 11.900s - 12.333s (0.433s)
    src: 'V3',
    srcStartSec: 7.05,
    speed: 0.69, // 0.30s -> 7.05..7.35s (60fps -> 41fps)
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: 1, climax: false },
    note: 'Beat 20 (11.88s) — tay chạm xoay đá 2K',
  },
  {
    id: 'S26',
    fStart: 370,
    fEnd: 383, // 12.333s - 12.767s (0.433s)
    src: 'V1',
    srcStartSec: 2.6,
    speed: 1.0, // 2.60..3.03s
    flipH: true,
    motion: { kind: 'beat_slam', dir: -1, yDir: -1, climax: false },
    note: 'Beat 21 (12.31s) — cận đôi bông tai xoay góc đối xứng',
  },
  {
    id: 'S27',
    fStart: 383,
    fEnd: 395, // 12.767s - 13.167s (0.400s)
    src: 'V2',
    srcStartSec: 6.15,
    speed: 0.875, // 0.35s -> 6.15..6.50s (blazing 2K star flare!)
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: 1, climax: false },
    note: 'Beat 22 (12.74s) — 2K tia sao sáng rực trên tai',
  },
  {
    id: 'S28',
    fStart: 395,
    fEnd: 421, // 13.167s - 14.033s (0.867s)
    src: 'V1',
    srcStartSec: 12.0,
    speed: 1.0, // 12.00..12.87s
    flipH: false,
    motion: {
      kind: 'beat_groove',
      dir: -1,
      entryPeak: 1.26,
      entryRot: -2.4,
      subBeats: [{ ms: 433, peak: 1.25, rot: 2.3 }], // Beat 24 (13.59s)
      endPull: 1.18,
    },
    transitionOutUs: 200_000,
    note: 'Beat 23 (13.16s) + Beat 24 (13.59s) -> Kéo vào cao trào cuối!',
  },

  // --- Bar 4: Grand Finale Climax & Smooth Rhythmic Fade (14.033s - 17.500s) ---
  {
    id: 'S29',
    fStart: 421,
    fEnd: 434, // 14.033s - 14.467s (0.433s)
    src: 'V3',
    srcStartSec: 8.33,
    speed: 0.854, // 0.37s -> 8.33..8.70s
    flipH: false,
    motion: { kind: 'beat_slam', dir: 1, yDir: -1, climax: true },
    note: 'FINAL CLIMAX B25 (14.02s, onset 0.794) — 2K hero sáng rực cực nét',
  },
  {
    id: 'S30',
    fStart: 434,
    fEnd: 447, // 14.467s - 14.900s (0.433s)
    src: 'V1',
    srcStartSec: 0.55,
    speed: 1.0, // 0.55..0.98s
    flipH: true,
    motion: { kind: 'beat_slam', dir: -1, yDir: 1, climax: false },
    note: 'Beat 26 (14.45s) — cận đôi bông tai lấp lánh',
  },
  {
    id: 'S31',
    fStart: 447,
    fEnd: 460, // 14.900s - 15.333s (0.433s)
    src: 'V3',
    srcStartSec: 0.85,
    speed: 1.0, // 0.85..1.28s
    flipH: true,
    motion: { kind: 'beat_slam', dir: 1, yDir: -1, climax: false },
    note: 'Beat 27 (14.88s) — callback đôi bông tai lung linh trong hộp nhung',
  },
  {
    id: 'S32',
    fStart: 460,
    fEnd: 485, // 15.333s - 16.167s (0.833s)
    src: 'V2',
    srcStartSec: 6.05,
    speed: 0.54, // 0.45s -> 6.05..6.50s (60fps -> 32.4fps dreamy star flare!)
    flipH: true,
    motion: {
      kind: 'beat_groove',
      dir: -1,
      entryPeak: 1.24,
      entryRot: -2.2,
      subBeats: [{ ms: 400, peak: 1.18, rot: 1.5 }], // Beat 29 (15.74s) softer
    },
    note: 'Beat 28 (15.31s) + Beat 29 (15.74s) — slow-mo 2K tia sao giảm dần theo nhạc',
  },
  {
    id: 'S33',
    fStart: 485,
    fEnd: 525, // 16.167s - 17.500s (1.333s)
    src: 'V3',
    srcStartSec: 7.95,
    speed: 0.5625, // 0.75s -> 7.95..8.70s (60fps -> 33.75fps hero sparkle finish!)
    flipH: true,
    motion: {
      kind: 'finale_fade',
      dir: 1,
      subBeats: [
        { ms: 433, peak: 1.15, rot: -1.1 }, // Beat 31 (16.59s)
        { ms: 867, peak: 1.1, rot: 0.6 }, // Beat 32 (17.02s)
      ],
    },
    note: 'Beats 30-32 (16.17/16.59/17.02s -> 17.50s) — nhịp giật êm dần chốt cảnh sang trọng',
  },
];

// All voice + music beat markers (in us) for CapCut's yellow beat-dot ruler on the audio track
const USER_BEATS_US = [
  533_333, // "Mày cứ làm"
  733_333,
  1_100_000, // "độc"
  1_400_000, // "đẹp"
  1_700_000, // "long"
  2_000_000, // "lanh"
  2_366_667, // "cho chị"
  2_900_000, // "Tiền nong"
  3_466_667, // "không"
  3_600_000, // "cần"
  3_733_333, // "biết!"
  3_866_667, // Pre-drop pickup
  4_133_333, // Drop Kick 1
  4_600_000, // Drop Kick 2
  5_033_333, // Drop Kick 3
  5_466_667, // Drop Kick 4
  5_866_667, // Bridge 1
  6_100_000, // Bridge syncopation
  6_500_000, // Bridge 2
  6_933_333, // Bridge 3
  7_366_667, // Pre-drop snare
  7_600_000, // Main Drop B10
  8_033_333, // B11
  8_466_667, // B12
  8_900_000, // B13
  9_300_000, // B14
  9_733_333, // B15
  10_166_667, // B16
  10_600_000, // B17
  11_033_333, // B18
  11_466_667, // Climax B19
  11_900_000, // B20
  12_333_333, // B21
  12_766_667, // B22
  13_166_667, // B23
  13_600_000, // B24
  14_033_333, // Final Climax B25
  14_466_667, // B26
  14_900_000, // B27
  15_333_333, // B28
  15_733_333, // B29
  16_166_667, // B30
  16_600_000, // B31
  17_033_333, // B32
];

// Build synchronized keyframe tracks for a segment: returns array of { tUs, s, rot, tx, ty }
function buildMotionPoints(durUs, cfg) {
  const clampT = (ms) => Math.max(0, Math.min(durUs, Math.round(ms * 1000)));
  const raw = [];
  const push = (ms, s, rot = 0, tx = 0, ty = 0) => {
    const tUs = clampT(ms);
    const safeS = Math.max(s, minCoverScale(rot, tx, ty));
    raw.push({
      tUs,
      s: Number(safeS.toFixed(4)),
      rot: Number(rot.toFixed(3)),
      tx: Number(tx.toFixed(4)),
      ty: Number(ty.toFixed(4)),
    });
  };

  const durMs = durUs / 1000;
  const dir = cfg.dir ?? 1;
  const yDir = cfg.yDir ?? -1;

  if (cfg.kind === 'voice_box_open') {
    push(0, 1.04, 0, 0, 0);
    push(467, 1.07, 0, 0, 0);
    push(533, 1.18, 1.5, 0.016, -0.014); // "Mày cứ làm"
    push(600, 1.1, -0.5, -0.008, 0.006);
    push(700, 1.08, 0, 0, 0);
    push(733, 1.16, -1.2, -0.014, -0.01); // "cứ làm"
    push(800, 1.09, 0.4, 0.006, 0.004);
    push(933, 1.09, 0, 0, 0);
    push(durMs, 1.19, 0, 0, 0);
  } else if (cfg.kind === 'voice_snap') {
    const pk = cfg.peak ?? 1.27;
    const rt = cfg.rot ?? 2.5;
    push(0, pk, dir * rt, dir * 0.032, -0.022);
    push(67, 1.12, -dir * rt * 0.36, -dir * 0.012, 0.009);
    if (durMs >= 360) {
      push(167, 1.06, 0, 0, 0);
      if (durMs > 300) push(durMs - 67, 1.07, 0, 0, 0);
    } else if (durMs > 200) {
      push(167, 1.07, 0, 0, 0);
    }
    push(durMs, 1.14, 0, 0, 0);
  } else if (cfg.kind === 'voice_double') {
    const pk = cfg.peak ?? 1.26;
    const rt = cfg.rot ?? 2.3;
    const sub = cfg.subHitMs ?? 300;
    push(0, pk, -dir * rt, -dir * 0.03, -0.02);
    push(67, 1.12, dir * rt * 0.35, dir * 0.012, 0.008);
    push(167, 1.06, 0, 0, 0);
    push(sub - 33, 1.06, 0, 0, 0);
    push(sub, pk - 0.01, dir * rt, dir * 0.03, -0.02);
    push(sub + 67, 1.11, -dir * rt * 0.35, -dir * 0.012, 0.008);
    push(sub + 167, 1.06, 0, 0, 0);
    push(durMs - 67, 1.07, 0, 0, 0);
    push(durMs, 1.15, 0, 0, 0);
  } else if (cfg.kind === 'voice_triple_buildup') {
    // Staircase triple punch on "không" (0ms), "cần" (133ms), "biết!" (267ms)
    push(0, 1.18, dir * 1.9, dir * 0.022, -0.016);
    push(67, 1.1, -dir * 0.6, -dir * 0.008, 0.006);
    push(133, 1.24, -dir * 2.3, -dir * 0.026, -0.018);
    push(200, 1.15, dir * 0.8, dir * 0.01, 0.008);
    push(267, 1.31, dir * 2.7, dir * 0.032, -0.022);
    push(333, 1.22, -dir * 0.9, -dir * 0.01, 0.008);
    push(durMs, 1.34, 0, 0, 0);
  } else if (cfg.kind === 'beat_pickup') {
    const pk = cfg.peak ?? 1.26;
    const rt = cfg.rot ?? 2.3;
    push(0, pk, dir * rt, dir * 0.028, -0.02);
    push(67, 1.11, -dir * rt * 0.35, -dir * 0.012, 0.008);
    push(133, 1.1, 0, 0, 0);
    push(durMs, 1.24, 0, 0, 0);
  } else if (cfg.kind === 'beat_slam') {
    const climax = Boolean(cfg.climax);
    const pk = climax ? 1.32 : 1.27;
    const rt = climax ? 3.0 : 2.5;
    const xA = climax ? 0.036 : 0.03;
    const yA = climax ? 0.028 : 0.023;
    push(0, pk, dir * rt, dir * xA, yDir * yA);
    push(67, 1.12, -dir * rt * 0.38, -dir * xA * 0.42, -yDir * yA * 0.35);
    push(167, 1.05, 0, 0, 0);
    push(durMs - 100, 1.06, 0, 0, 0);
    push(durMs, cfg.endPull ?? 1.15, 0, 0, 0);
  } else if (cfg.kind === 'beat_groove') {
    const pk = cfg.entryPeak ?? 1.26;
    const rt = cfg.entryRot ?? 2.4;
    push(0, pk, rt, Math.sign(rt || 1) * 0.03, -0.022);
    push(67, 1.11, -rt * 0.36, -Math.sign(rt || 1) * 0.012, 0.008);
    push(167, 1.06, 0, 0, 0);
    for (const sb of cfg.subBeats || []) {
      const sSign = Math.sign(sb.rot || -1);
      push(sb.ms - 33, 1.05, 0, 0, 0);
      push(sb.ms, sb.peak, sb.rot, sSign * 0.026, -0.02);
      push(sb.ms + 67, 1.1, -sb.rot * 0.32, -sSign * 0.01, 0.007);
      push(sb.ms + 167, 1.06, 0, 0, 0);
    }
    if (durMs - 100 > (cfg.subBeats?.at(-1)?.ms ?? 0) + 180) {
      push(durMs - 100, 1.06, 0, 0, 0);
    }
    push(durMs, cfg.endPull ?? 1.15, 0, 0, 0);
  } else if (cfg.kind === 'finale_fade') {
    push(0, 1.22, 2.0, 0.024, -0.018);
    push(67, 1.09, -0.6, -0.008, 0.006);
    push(167, 1.06, 0, 0, 0);
    for (const sb of cfg.subBeats || []) {
      const sSign = Math.sign(sb.rot || -1);
      push(sb.ms - 33, 1.05, 0, 0, 0);
      push(sb.ms, sb.peak, sb.rot, sSign * 0.016, -0.012);
      push(sb.ms + 67, 1.08, -sb.rot * 0.3, -sSign * 0.006, 0.004);
      push(sb.ms + 200, 1.05, 0, 0, 0);
    }
    push(durMs, 1.02, 0, 0, 0);
  }

  // Deduplicate identical timestamps (keep last) and sort strictly ascending
  const byT = new Map();
  for (const pt of raw) byT.set(pt.tUs, pt);
  const sorted = [...byT.values()].sort((a, b) => a.tUs - b.tUs);
  return sorted;
}

// Prune strictly redundant constant-value keyframes while preserving exact piecewise-linear curve
function pruneChannelPoints(rawPts) {
  if (rawPts.length <= 2) return rawPts;
  // Step 1: Drop strictly interior points equal to both prev and next
  const mid = [rawPts[0]];
  for (let i = 1; i < rawPts.length - 1; i += 1) {
    const prev = mid[mid.length - 1];
    const cur = rawPts[i];
    const next = rawPts[i + 1];
    if (Math.abs(prev.v - cur.v) < 1e-6 && Math.abs(cur.v - next.v) < 1e-6) continue;
    mid.push(cur);
  }
  mid.push(rawPts[rawPts.length - 1]);
  // Step 2: Drop redundant constant trailing tail (CapCut holds last keyframe value to clip end)
  while (mid.length >= 2 && Math.abs(mid[mid.length - 1].v - mid[mid.length - 2].v) < 1e-6) {
    mid.pop();
  }
  return mid;
}

// Convert motion points into exact CapCut v9.9.0 common_keyframes array
function buildCommonKeyframes(points) {
  const makeTrack = (propType, getter) => {
    const chPts = pruneChannelPoints(points.map((p) => ({ tUs: p.tUs, v: getter(p) })));
    return {
      id: nextUuid(),
      material_id: '',
      property_type: propType,
      keyframe_list: chPts.map((p) => ({
        id: nextUuid(),
        curveType: 'Line',
        time_offset: p.tUs,
        left_control: { x: 0.0, y: 0.0 },
        right_control: { x: 0.0, y: 0.0 },
        values: [p.v],
        string_value: '',
        graphID: '',
      })),
    };
  };

  const kfs = [
    makeTrack('KFTypeScaleX', (p) => p.s),
    makeTrack('KFTypeScaleY', (p) => p.s),
  ];
  if (points.some((p) => Math.abs(p.tx) > 1e-5)) {
    kfs.push(makeTrack('KFTypePositionX', (p) => p.tx));
  }
  if (points.some((p) => Math.abs(p.ty) > 1e-5)) {
    kfs.push(makeTrack('KFTypePositionY', (p) => p.ty));
  }
  if (points.some((p) => Math.abs(p.rot) > 1e-5)) {
    kfs.push(makeTrack('KFTypeRotation', (p) => p.rot));
  }
  return kfs;
}

function makeVideoMaterial(m) {
  const id = nextUuid();
  return {
    id,
    unique_id: crypto.createHash('md5').update(`${m.path}:${id}`).digest('hex'),
    type: 'video',
    duration: m.durationUs,
    path: m.path,
    media_path: '',
    local_id: '',
    has_audio: true,
    reverse_path: '',
    intensifies_path: '',
    reverse_intensifies_path: '',
    intensifies_audio_path: '',
    cartoon_path: '',
    width: m.width,
    height: m.height,
    category_id: '',
    category_name: 'local',
    material_id: '',
    material_name: m.name,
    material_url: '',
    crop: {
      upper_left_x: 0.0,
      upper_left_y: 0.0,
      upper_right_x: 1.0,
      upper_right_y: 0.0,
      lower_left_x: 0.0,
      lower_left_y: 1.0,
      lower_right_x: 1.0,
      lower_right_y: 1.0,
    },
    crop_ratio: 'free',
    audio_fade: null,
    crop_scale: 1.0,
    extra_type_option: 0,
    stable: {
      stable_level: 0,
      matrix_path: '',
      time_range: { start: 0, duration: 0 },
    },
    matting: {
      flag: 0,
      path: '',
      interactiveTime: [],
      has_use_quick_brush: false,
      strokes: [],
      has_use_quick_eraser: false,
      expansion: 0,
      feather: 0,
      reverse: false,
      custom_matting_id: '',
      enable_matting_stroke: false,
      is_clould: false,
      mask_video_path: '',
      cloud_product_fps: 0.0,
      usage: '',
    },
    source: 0,
    source_platform: 0,
    formula_id: '',
    check_flag: 62978047,
    video_algorithm: {
      algorithms: [],
      time_range: null,
      path: '',
      gameplay_configs: [],
      ai_in_painting_config: [],
      complement_frame_config: null,
      motion_blur_config: null,
      deflicker: null,
      noise_reduction: null,
      quality_enhance: null,
      super_resolution: null,
      ai_background_configs: [],
      smart_complement_frame: null,
      aigc_generate: null,
      aigc_generate_list: [],
      mouth_shape_driver: null,
      ai_expression_driven: null,
      ai_motion_driven: null,
      image_interpretation: null,
      story_video_modify_video_config: {
        task_id: '',
        is_overwrite_last_video: false,
        tracker_task_id: '',
        generate_id: '',
        generate_card_id: '',
      },
      skip_algorithm_index: [],
    },
    is_unified_beauty_mode: false,
    is_set_beauty_mode: false,
    object_locked: null,
    smart_motion: null,
    multi_camera_info: null,
    freeze: null,
    picture_from: 'none',
    picture_set_category_id: '',
    picture_set_category_name: '',
    team_id: '',
    local_material_id: m.localMaterialId,
    origin_material_id: '',
    request_id: '',
    has_sound_separated: false,
    is_text_edit_overdub: false,
    is_ai_generate_content: false,
    is_video_copilot_aigc_content: false,
    aigc_type: 'none',
    is_copyright: false,
    aigc_history_id: '',
    aigc_item_id: '',
    local_material_from: '',
    smart_match_info: null,
    beauty_face_preset_infos: [],
    beauty_body_preset_id: '',
    beauty_face_auto_preset: { preset_id: '', name: '', rate_map: '', scene: '' },
    beauty_face_auto_preset_infos: [],
    beauty_body_auto_preset: null,
    live_photo_timestamp: -1,
    live_photo_cover_path: '',
    content_feature_info: null,
    corner_pin: null,
    surface_trackings: [],
    video_mask_stroke: {
      resource_id: '',
      path: '',
      type: '',
      color: '',
      size: 0.0,
      alpha: 0.0,
      distance: 0.0,
      texture: 0.0,
      horizontal_shift: 0.0,
      vertical_shift: 0.0,
    },
    video_mask_shadow: {
      resource_id: '',
      path: '',
      color: '',
      alpha: 0.0,
      blur: 0.0,
      distance: 0.0,
      angle: 0.0,
    },
    pre_applied_vip_materials: [],
    workflow_node_id: '',
  };
}

function addVideoHelperRefs(materials, speedVal, transitionDurUs) {
  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const canvasId = nextUuid();
  const channelId = nextUuid();
  const colorId = nextUuid();
  const loudnessId = nextUuid();
  const vocalId = nextUuid();

  materials.speeds.push({
    id: speedId,
    type: 'speed',
    mode: 0,
    speed: speedVal,
    curve_speed: null,
  });
  materials.placeholder_infos.push({
    id: placeholderId,
    type: 'placeholder_info',
    meta_type: 'none',
    res_path: '',
    res_text: '',
    error_path: '',
    error_text: '',
  });
  materials.canvases.push({
    id: canvasId,
    type: 'canvas_color',
    color: '',
    blur: 0.0,
    image: '',
    album_image: '',
    image_id: '',
    image_name: '',
    source_platform: 0,
    team_id: '',
  });
  materials.sound_channel_mappings.push({
    id: channelId,
    type: 'none',
    audio_channel_mapping: 0,
    is_config_open: false,
  });
  materials.material_colors.push({
    id: colorId,
    is_color_clip: false,
    is_gradient: false,
    solid_color: '',
    gradient_colors: [],
    gradient_percents: [],
    gradient_angle: 90.0,
    width: 0.0,
    height: 0.0,
  });
  materials.loudnesses.push({
    id: loudnessId,
    enable: false,
    time_range: null,
    file_id: '',
    target_loudness: 0.0,
    loudness_param: null,
  });
  materials.vocal_separations.push({
    id: vocalId,
    type: 'vocal_separation',
    choice: 0,
    removed_sounds: [],
    time_range: null,
    production_path: '',
    final_algorithm: '',
    enter_from: '',
  });

  const refs = [speedId, placeholderId, canvasId, channelId, colorId, loudnessId, vocalId];

  if (transitionDurUs && transitionDurUs > 0) {
    const transId = nextUuid();
    materials.transitions.push({
      id: transId,
      type: 'transition',
      name: KEO_VAO_CACHE.name,
      effect_id: KEO_VAO_CACHE.effect_id,
      resource_id: KEO_VAO_CACHE.resource_id,
      third_resource_id: KEO_VAO_CACHE.third_resource_id,
      source_platform: 1,
      sub_type: 0,
      adjust_params: [],
      path: KEO_VAO_CACHE.path,
      duration: transitionDurUs,
      is_overlap: false,
      platform: 'all',
      category_id: '100000',
      category_name: '',
      request_id: '',
      is_ai_transition: false,
      video_path: '',
      task_id: '',
    });
    refs.push(transId);
  }
  return refs;
}

// Comma-safe JSON chunk splitter (<= 14,500 bytes per chunk)
function splitJsonCommaSafe(jsonStr, maxBytes = 14_500) {
  const chunks = [];
  let inStr = false;
  let escaped = false;
  let chunkStart = 0;
  let lastSafeComma = -1;

  for (let i = 0; i < jsonStr.length; i += 1) {
    const ch = jsonStr[i];
    if (inStr) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inStr = false;
    } else {
      if (ch === '"') inStr = true;
      else if (ch === ',') lastSafeComma = i + 1;
    }

    const curByteLen = Buffer.byteLength(jsonStr.slice(chunkStart, i + 1), 'utf8');
    if (curByteLen >= maxBytes) {
      if (lastSafeComma <= chunkStart) {
        throw new Error(`No safe comma found within ${maxBytes} bytes at offset ${chunkStart}`);
      }
      chunks.push(jsonStr.slice(chunkStart, lastSafeComma));
      chunkStart = lastSafeComma;
      lastSafeComma = -1;
    }
  }
  if (chunkStart < jsonStr.length) {
    chunks.push(jsonStr.slice(chunkStart));
  }
  return chunks;
}

// Linear interpolation helper for 525-frame black-corner QC verification
function interpAt(kfList, tUs) {
  if (tUs <= kfList[0].time_offset) return kfList[0].values[0];
  const last = kfList[kfList.length - 1];
  if (tUs >= last.time_offset) return last.values[0];
  for (let i = 0; i < kfList.length - 1; i += 1) {
    const a = kfList[i];
    const b = kfList[i + 1];
    if (tUs >= a.time_offset && tUs <= b.time_offset) {
      const span = b.time_offset - a.time_offset;
      if (span <= 0) return b.values[0];
      const frac = (tUs - a.time_offset) / span;
      return a.values[0] + (b.values[0] - a.values[0]) * frac;
    }
  }
  return last.values[0];
}

// --- MAIN BUILD ---
const origDc = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_content.json'), 'utf8'));
const origMeta = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_meta_info.json'), 'utf8'));

// Deep clone untouched original draft_content so audio track, IDs, platform, config stay 100% native
const dc = JSON.parse(JSON.stringify(origDc));
dc.duration = 17_500_000;
dc.render_index_track_mode_on = true;
dc.canvas_config = { ratio: 'original', width: 1080, height: 1920, background: null };

// Inject yellow beat markers onto the existing audio beat material
if (!dc.materials.beats || dc.materials.beats.length === 0) {
  throw new Error('Expected existing audio beats material in orig draft_content.json');
}
dc.materials.beats[0].user_beats = USER_BEATS_US;

const videoTrack = dc.tracks.find((t) => t.type === 'video');
if (!videoTrack) throw new Error('Expected video track in orig draft_content.json');
videoTrack.segments = [];

const summaryRows = [];

for (let idx = 0; idx < PLAN.length; idx += 1) {
  const item = PLAN[idx];
  const media = MEDIA[item.src];
  const tgtStartUs = frameToUs(item.fStart);
  const tgtEndUs = frameToUs(item.fEnd);
  const tgtDurUs = tgtEndUs - tgtStartUs;

  const srcStartUs = Math.round(item.srcStartSec * 1_000_000);
  const srcDurUs = Math.round(tgtDurUs * item.speed);
  const srcEndSec = (srcStartUs + srcDurUs) / 1_000_000;

  // Enforce verified clean window check (zero dissolves, zero Chinese text!)
  const inCleanWindow = media.safeWindowsSec.some(
    ([wStart, wEnd]) => item.srcStartSec >= wStart - 1e-6 && srcEndSec <= wEnd + 1e-6
  );
  if (!inCleanWindow) {
    throw new Error(
      `[QC FAIL] ${item.id} (${item.src}) [${item.srcStartSec.toFixed(3)}s..${srcEndSec.toFixed(3)}s] is OUTSIDE verified clean windows ${JSON.stringify(media.safeWindowsSec)}`
    );
  }
  if (srcStartUs + srcDurUs > media.durationUs) {
    throw new Error(`[QC FAIL] ${item.id} exceeds video duration ${media.durationUs}`);
  }

  const videoMat = makeVideoMaterial(media);
  dc.materials.videos.push(videoMat);

  const extraRefs = addVideoHelperRefs(dc.materials, item.speed, item.transitionOutUs || 0);
  const points = buildMotionPoints(tgtDurUs, item.motion);
  const commonKeyframes = buildCommonKeyframes(points);
  const p0 = points[0];

  const seg = {
    id: nextUuid(),
    source_timerange: { start: srcStartUs, duration: srcDurUs },
    target_timerange: { start: tgtStartUs, duration: tgtDurUs },
    render_timerange: { start: 0, duration: 0 },
    desc: `${item.id}_${item.src}`,
    state: 0,
    speed: item.speed,
    is_loop: false,
    is_tone_modify: false,
    reverse: false,
    intensifies_audio: false,
    cartoon: false,
    volume: 0.0,
    last_nonzero_volume: 1.0,
    clip: {
      scale: { x: p0.s, y: p0.s },
      rotation: p0.rot,
      rotation3d: [],
      transform: { x: p0.tx, y: p0.ty },
      flip: { vertical: false, horizontal: Boolean(item.flipH) },
      alpha: 1.0,
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: videoMat.id,
    extra_material_refs: extraRefs,
    render_index: 0,
    keyframe_refs: [],
    enable_lut: true,
    enable_adjust: true,
    enable_hsl: false,
    visible: true,
    group_id: '',
    enable_color_curves: true,
    enable_hsl_curves: true,
    track_render_index: 0,
    hdr_settings: { mode: 1, intensity: 1.0, nits: 1000 },
    hdr_vivid_settings: null,
    enable_color_wheels: true,
    track_attribute: 0,
    is_placeholder: false,
    template_id: '',
    enable_smart_color_adjust: false,
    template_scene: 'default',
    common_keyframes: commonKeyframes,
    caption_info: null,
    responsive_layout: {
      enable: false,
      target_follow: '',
      size_layout: 0,
      horizontal_pos_layout: 0,
      vertical_pos_layout: 0,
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

  videoTrack.segments.push(seg);
  summaryRows.push({
    id: item.id,
    tgtStartSec: Number((tgtStartUs / 1e6).toFixed(3)),
    tgtEndSec: Number((tgtEndUs / 1e6).toFixed(3)),
    tgtDurMs: Math.round(tgtDurUs / 1000),
    src: item.src,
    srcStartSec: item.srcStartSec,
    srcEndSec: Number(srcEndSec.toFixed(3)),
    speed: item.speed,
    flipH: Boolean(item.flipH),
    transitionOutMs: Math.round((item.transitionOutUs || 0) / 1000),
    kfCount: points.length,
    points,
    note: item.note,
  });
}

// === STRICT AUTOMATED VALIDATOR ===
console.log('=== VALIDATING CAPCUT DRAFT ===');
let cursor = 0;
let blackCornerViolations = 0;
let totalSampledFrames = 0;

// Build material lookup set
const allMatIds = new Set();
for (const [k, v] of Object.entries(dc.materials)) {
  if (Array.isArray(v)) {
    for (const entry of v) {
      if (entry && entry.id) allMatIds.add(entry.id);
    }
  }
}

for (const seg of videoTrack.segments) {
  if (seg.target_timerange.start !== cursor) {
    throw new Error(
      `Timeline discontinuity at ${seg.desc}: expected ${cursor}, got ${seg.target_timerange.start}`
    );
  }
  cursor += seg.target_timerange.duration;

  if (!allMatIds.has(seg.material_id)) {
    throw new Error(`Missing video material_id ${seg.material_id} in ${seg.desc}`);
  }
  if (seg.extra_material_refs.length < 7) {
    throw new Error(`Expected >= 7 helper refs in ${seg.desc}, got ${seg.extra_material_refs.length}`);
  }
  for (const r of seg.extra_material_refs) {
    if (!allMatIds.has(r)) throw new Error(`Unresolved extra_material_ref ${r} in ${seg.desc}`);
  }
  if (seg.volume !== 0.0) throw new Error(`Segment ${seg.desc} is not muted!`);

  const kfMap = new Map(seg.common_keyframes.map((k) => [k.property_type, k.keyframe_list]));
  const sx = kfMap.get('KFTypeScaleX');
  const sy = kfMap.get('KFTypeScaleY');
  const px = kfMap.get('KFTypePositionX');
  const py = kfMap.get('KFTypePositionY');
  const rot = kfMap.get('KFTypeRotation');
  if (!sx || !sy || sx.length !== sy.length) {
    throw new Error(`Unpaired scale keyframes in ${seg.desc}`);
  }
  for (const kf of seg.common_keyframes) {
    let prevT = -1;
    for (const pt of kf.keyframe_list) {
      if (pt.time_offset < 0 || pt.time_offset > seg.target_timerange.duration) {
        throw new Error(
          `Keyframe out of bounds in ${seg.desc} (${kf.property_type}): ${pt.time_offset} > ${seg.target_timerange.duration}`
        );
      }
      if (pt.time_offset <= prevT) {
        throw new Error(`Non-ascending keyframe time in ${seg.desc}: ${pt.time_offset} <= ${prevT}`);
      }
      prevT = pt.time_offset;
    }
  }

  // Sample every 30fps frame inside the segment and verify ZERO black corners!
  const nFrames = Math.max(1, Math.round((seg.target_timerange.duration * 30) / 1_000_000));
  for (let f = 0; f <= nFrames; f += 1) {
    const tUs = Math.min(seg.target_timerange.duration, Math.round((f * 1_000_000) / 30));
    const sVal = interpAt(sx, tUs);
    const rVal = rot ? interpAt(rot, tUs) : 0;
    const xVal = px ? interpAt(px, tUs) : 0;
    const yVal = py ? interpAt(py, tUs) : 0;
    const needed = minCoverScale(rVal, xVal, yVal) - 0.014; // true geometric minimum
    totalSampledFrames += 1;
    if (sVal < needed) {
      blackCornerViolations += 1;
      console.error(
        `[BLACK CORNER] ${seg.desc} t=${tUs}us: scale=${sVal.toFixed(4)} < needed=${needed.toFixed(4)} (rot=${rVal.toFixed(2)}, tx=${xVal.toFixed(3)}, ty=${yVal.toFixed(3)})`
      );
    }
  }
}

if (cursor !== 17_500_000) {
  throw new Error(`Total video track duration ${cursor} != 17500000`);
}
if (blackCornerViolations > 0) {
  throw new Error(`Found ${blackCornerViolations} frames with potential black corners!`);
}

// Verify audio track intact
const audioTrack = dc.tracks.find((t) => t.type === 'audio');
if (!audioTrack || audioTrack.segments.length !== 1) {
  throw new Error('Original audio track missing or altered!');
}
if (audioTrack.segments[0].target_timerange.duration !== 17_500_000) {
  throw new Error('Audio track duration mismatch!');
}

// Update draft_meta_info.json safely
const nowUs = Date.now() * 1000;
const meta = JSON.parse(JSON.stringify(origMeta));
meta.tm_draft_modified = nowUs;
meta.tm_duration = 17_500_000;
meta.draft_timeline_materials_size_ =
  AUDIO_SIZE + MEDIA.V1.size + MEDIA.V2.size + MEDIA.V3.size;

const dcStr = JSON.stringify(dc);
const metaStr = JSON.stringify(meta);

// Verify comma-safe <= 14,800 byte chunking
const chunks = splitJsonCommaSafe(dcStr, 14_800);
const reparsed = JSON.parse(chunks.join('\n'));
if (
  reparsed.tracks[0].segments.length !== PLAN.length ||
  reparsed.tracks[1].segments.length !== 1 ||
  !dcStr.endsWith('"fps":{"num":0,"den":1}}}')
) {
  throw new Error('Chunked JSON round-trip integrity check failed!');
}

// Write outputs
fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), dcStr, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), metaStr, 'utf8');
fs.writeFileSync(
  path.join(OUT_DIR, 'root_meta_patch.json'),
  JSON.stringify(
    {
      draft_id: meta.draft_id,
      tm_draft_modified: nowUs,
      tm_duration: 17_500_000,
      draft_timeline_materials_size: meta.draft_timeline_materials_size_,
    },
    null,
    2
  ),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'edit_summary.json'),
  JSON.stringify({ totalUs: cursor, segments: summaryRows, userBeatsUs: USER_BEATS_US }, null, 2),
  'utf8'
);

// Clean old chunk files & write new dc_part_1..N.txt
for (const f of fs.readdirSync(CHUNKS_DIR)) {
  fs.unlinkSync(path.join(CHUNKS_DIR, f));
}
chunks.forEach((c, idx) => {
  fs.writeFileSync(path.join(CHUNKS_DIR, `dc_part_${idx + 1}.txt`), c, 'utf8');
});

console.log(`PASS: ${PLAN.length} video segments covering 0..${cursor} us (${(cursor / 1e6).toFixed(3)}s)`);
console.log(`PASS: 0 gaps, 0 overlaps, 0 black-corner violations across ${totalSampledFrames} sampled frames`);
console.log(`PASS: 100% clean non-dissolve non-Chinese-text source windows verified`);
console.log(`PASS: ${USER_BEATS_US.length} user_beats markers added to audio track`);
console.log(`PASS: 4 "Kéo vào" transitions linked at major drops (3.87s, 7.60s, 11.47s, 14.03s)`);
console.log(
  `PASS: draft_content.json = ${Buffer.byteLength(dcStr, 'utf8')} bytes -> ${chunks.length} comma-safe chunks (max ${Math.max(...chunks.map((c) => Buffer.byteLength(c, 'utf8')))} bytes)`
);
console.log(`Output written to: ${OUT_DIR}`);
