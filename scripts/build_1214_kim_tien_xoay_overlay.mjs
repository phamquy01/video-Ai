import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SCRATCH_DIR =
  'C:/Users/dochu/.gemini/antigravity/brain/8668c741-53c5-4439-93bb-f5737709d69d/scratch';
const ORIG_DIR = `${SCRATCH_DIR}/orig_1214`;
const OUT_DIR = `${SCRATCH_DIR}/build_1214_v1`;
const QC_GRID_PATH = `${SCRATCH_DIR}/qc_1214_overlay_14cuts.jpg`;
const QC_EDGES_PATH = `${SCRATCH_DIR}/qc_1214_edges_28.jpg`;

const TARGET_DURATION_US = 26033333;
const CHUNK_MAX_BYTES = 14500;
const SEED_LABEL = '1214-kim-tien-xoay-overlay-v1';
const MASK_EFFECT_PATH =
  'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/1068046536/4c6a0ef5de6a844342d40330e00c59eb';

// Verified ffprobe durations & resolutions (all pure 9:16 progressive bt709)
const MEDIA_CATALOG = {
  V1_ORIG: {
    path: 'D:/K4/T12/14/A4 - nh\u1eabn kim ti\u1ec1n xoay/Ch\u1ecb em \u0111\u00f4ng \u0111\u1ea3o qu\u00e1 \u0111\u00e2y m\u00e0 #T10031 #K101 #a4 #aa #m #vang #huykvienchibao #chetac #trangsuc #xuhuong.mp4',
    durUs: 27533333,
    width: 1080,
    height: 1920,
    hasAudio: true,
    existingPoolId: '74b92081-2f5f-4ccf-984e-b9319ebd5742',
  },
  V2: {
    path: 'D:/K4/T12/14/A4 - nh\u1eabn kim ti\u1ec1n xoay/\u597d\u7279\u522b\u7684\u6212\u6307\u9ec4\u91d1\u9f7f\u8f6e\u6212\u6307\u592a\u4e2a\u6027\u4e86@DOU+\u5c0f\u52a9\u624b @\u4f01\u4e1a\u53f7\u5c0f\u52a9\u624b #\u9ec4\u91d1\u6212\u6307 #\u7279\u522b\u7684\u7537\u58eb\u6212\u6307.mp4',
    durUs: 38242000,
    width: 720,
    height: 1280,
    hasAudio: true,
    existingPoolId: '23c27bd2-a52f-461f-aad5-7b22022637c2',
  },
  DT_01: {
    path: 'E:/Stock huyk/xem \u0111i\u1ec7n tho\u1ea1i/260826_ST_HK_HuyK-xem-dien-thoai_MDA04_01.mov',
    durUs: 12012000,
    width: 2160,
    height: 3840,
    hasAudio: true,
  },
  S_NGAM1: {
    path: 'E:/Stock huyk/260826_ST_HK_HuyK-ngam-nhan/260826_ST_HK_HuyK-ngam-nhan_MDA04_01.mov',
    durUs: 22455767,
    width: 2160,
    height: 3840,
    hasAudio: true,
  },
  H_NUNG1: {
    path: 'E:/Ch\u1ebf t\u00e1c c\u00f3 Huyk/ONLY HUYK/5. Nung/261010_ST_HK_Nung_DTA01_1.mp4',
    durUs: 10055000,
    width: 1080,
    height: 1920,
    hasAudio: true,
  },
  S_CAMTV4: {
    path: 'E:/Stock huyk/260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay/260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay_MDA04_04.mp4',
    durUs: 12075000,
    width: 2160,
    height: 3840,
    hasAudio: true,
  },
  H_CUA10: {
    path: 'E:/Ch\u1ebf t\u00e1c c\u00f3 Huyk/ONLY HUYK/6. Cua/261010_ST_HK_Cua_DTA01_10.mp4',
    durUs: 34067000,
    width: 1080,
    height: 1920,
    hasAudio: true,
  },
  S_THOCT2: {
    path: 'E:/Stock huyk/260826_ST_HK_Tho-che-tac/260826_ST_HK_Tho-che-tac_MDA04_02.mov',
    durUs: 19319300,
    width: 2160,
    height: 3840,
    hasAudio: true,
  },
  H_DUA1: {
    path: 'E:/Ch\u1ebf t\u00e1c c\u00f3 Huyk/ONLY HUYK/18. Dua/261010_ST_HK_Dua_DTA01_1.mp4',
    durUs: 67455000,
    width: 1440,
    height: 2560,
    hasAudio: true,
  },
  S_SAPXEP3: {
    path: 'E:/Stock huyk/260826_ST_HK_HuyK-sap-xep-do-trang-suc/260826_ST_HK_HuyK-sap-xep-do-trang-suc_MDA04_03.mp4',
    durUs: 18484000,
    width: 2160,
    height: 3840,
    hasAudio: true,
  },
};

// Exact CapCut linear Tách mask centerY for top-down canvas seamFrac
function maskCenterY(seamFrac, transformY, scale) {
  return -((2 * seamFrac - (1 - transformY)) / scale);
}

// 14 Track-1 overlay cuts aligned 100% cleanly to Track 0's 8 segment boundaries:
// Seg 0: 0 -> 4,466,666         (Split top masked remixed ring; Track 0 HuyK lip-sync bottom preserved!)
// Seg 1: 4,466,666 -> 7,666,666 (Fresh HuyK phone + inspecting ring)
// Seg 2: 7,666,666 -> 9,966,666 (Remixed single ring macro)
// Seg 3: 9,966,666 -> 12,100,000 (HuyK crafting #1: Nung torch)
// Seg 4: 12,100,000 -> 15,966,666 (Busy showroom female customers + HuyK crafting #2: Cua)
// Seg 5: 15,966,666 -> 17,866,666 (Workshop craftsman close-up)
// Seg 6: 17,866,666 -> 19,566,666 (HuyK crafting #3: Dua filing)
// Seg 7: 19,566,666 -> 26,033,333 (HuyK showroom ring tray + 3 remixed spinning gold ring cuts)
const OVERLAY_CUTS = [
  // Seg 0 (0 -> 4,466,666): Top half masked remixed live-spinning gold ring over untouched Track 0 HuyK lip-sync
  {
    t0Seg: 0,
    key: 'V2',
    label: 'Ring Spin Top1 (Tach)',
    srcStartUs: 17200000,
    durUs: 2233333,
    scale: 1.08,
    tx: 0.0,
    ty: 0.30,
    flipH: true,
    mask: { seamFrac: 0.53, feather: 0.26 },
  },
  {
    t0Seg: 0,
    key: 'V2',
    label: 'Ring Spin Top2 (Tach)',
    srcStartUs: 22600000,
    durUs: 2233333,
    scale: 1.08,
    tx: 0.0,
    ty: 0.30,
    flipH: true,
    mask: { seamFrac: 0.53, feather: 0.26 },
  },

  // Seg 1 (4,466,666 -> 7,666,666): Fresh showroom/phone + ring inspection
  {
    t0Seg: 1,
    key: 'DT_01',
    label: 'HuyK Phone Sofa',
    srcStartUs: 1000000,
    durUs: 1666667,
    scale: 1.04,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    t0Seg: 1,
    key: 'S_NGAM1',
    label: 'HuyK Inspect Ring',
    srcStartUs: 1500000,
    durUs: 1533333,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },

  // Seg 2 (7,666,666 -> 9,966,666): Remixed crisp macro single gold ring
  {
    t0Seg: 2,
    key: 'V2',
    label: 'Ring Macro Remix',
    srcStartUs: 11600000,
    durUs: 2300000,
    scale: 1.08,
    tx: 0.0,
    ty: 0.0,
    flipH: true,
  },

  // Seg 3 (9,966,666 -> 12,100,000): HuyK Crafting #1 — Nung (blue torch, dark green shirt)
  {
    t0Seg: 3,
    key: 'H_NUNG1',
    label: 'HuyK Craft1 Nung',
    srcStartUs: 500000,
    durUs: 2133334,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },

  // Seg 4 (12,100,000 -> 15,966,666): Busy female customers showroom + HuyK Crafting #2 — Cua (black shirt)
  {
    t0Seg: 4,
    key: 'S_CAMTV4',
    label: 'Showroom Busy Female',
    srcStartUs: 1500000,
    durUs: 1866666,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    t0Seg: 4,
    key: 'H_CUA10',
    label: 'HuyK Craft2 Cua',
    srcStartUs: 2000000,
    durUs: 2000000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },

  // Seg 5 (15,966,666 -> 17,866,666): Workshop craftsman close-up
  {
    t0Seg: 5,
    key: 'S_THOCT2',
    label: 'Craftsman Bench 4K',
    srcStartUs: 1500000,
    durUs: 1900000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },

  // Seg 6 (17,866,666 -> 19,566,666): HuyK Crafting #3 — Dua (white shirt side profile)
  {
    t0Seg: 6,
    key: 'H_DUA1',
    label: 'HuyK Craft3 Dua',
    srcStartUs: 1500000,
    durUs: 1700000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },

  // Seg 7 (19,566,666 -> 26,033,333): Men's ring tray + 3 dynamic remixed gold spinning ring cuts
  {
    t0Seg: 7,
    key: 'S_SAPXEP3',
    label: 'HuyK Ring Tray',
    srcStartUs: 2000000,
    durUs: 1566667,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    t0Seg: 7,
    key: 'V2',
    label: 'Ring Spin Unused',
    srcStartUs: 20500000,
    durUs: 1566667,
    scale: 1.07,
    tx: 0.0,
    ty: 0.0,
    flipH: true,
  },
  {
    t0Seg: 7,
    key: 'V2',
    label: 'Ring Double Shimmer',
    srcStartUs: 5000000,
    durUs: 1633333,
    scale: 1.07,
    tx: 0.0,
    ty: 0.0,
    flipH: true,
  },
  {
    t0Seg: 7,
    key: 'V2',
    label: 'Ring Macro Finale',
    srcStartUs: 32800000,
    durUs: 1700000,
    scale: 1.09,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
];

function createUuidGenerator(seedLabel, existingIds) {
  let counter = 1;
  return () => {
    while (true) {
      const hash = crypto
        .createHash('sha256')
        .update(`${seedLabel}:${counter++}`)
        .digest('hex')
        .toUpperCase();
      // CapCut mixed-case 3rd group (4xxx lowercase)
      const uuid = `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16).toLowerCase()}-A${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
      if (!existingIds.has(uuid)) {
        existingIds.add(uuid);
        return uuid;
      }
    }
  };
}

function collectAllIds(obj, out = new Set()) {
  if (!obj || typeof obj !== 'object') return out;
  if (Array.isArray(obj)) {
    for (const item of obj) collectAllIds(item, out);
    return out;
  }
  if (typeof obj.id === 'string' && obj.id) out.add(obj.id);
  for (const val of Object.values(obj)) {
    if (val && typeof val === 'object') collectAllIds(val, out);
  }
  return out;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function md5Hex(str) {
  return crypto.createHash('md5').update(str).digest('hex');
}

function normPath(p) {
  return String(p || '').replace(/\\/g, '/').toLowerCase();
}

function splitJsonAtSafeCommas(jsonStr, maxBytes) {
  const chunks = [];
  let start = 0;
  let lastSafeSplit = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < jsonStr.length; i++) {
    const ch = jsonStr[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\' && inString) {
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (!inString && ch === ',') {
      const candidateLen = Buffer.byteLength(jsonStr.slice(start, i + 1), 'utf8');
      if (candidateLen <= maxBytes) {
        lastSafeSplit = i + 1;
      } else {
        if (lastSafeSplit <= start) {
          throw new Error(`Single JSON token exceeds maxBytes=${maxBytes} near offset ${start}`);
        }
        chunks.push(jsonStr.slice(start, lastSafeSplit));
        start = lastSafeSplit;
        lastSafeSplit = Buffer.byteLength(jsonStr.slice(start, i + 1), 'utf8') <= maxBytes ? i + 1 : -1;
      }
    }
  }

  if (start < jsonStr.length) {
    const tail = jsonStr.slice(start);
    if (Buffer.byteLength(tail, 'utf8') > maxBytes) {
      if (lastSafeSplit > start) {
        chunks.push(jsonStr.slice(start, lastSafeSplit));
        chunks.push(jsonStr.slice(lastSafeSplit));
      } else {
        throw new Error(`Final JSON chunk exceeds maxBytes=${maxBytes} (${Buffer.byteLength(tail, 'utf8')} bytes)`);
      }
    } else {
      chunks.push(tail);
    }
  }
  return chunks;
}

function resolveFfmpegBin() {
  const candidates = [
    'd:/video AI/huyk-vien-chi-bao/video-studio/node_modules/ffmpeg-static/ffmpeg.exe',
    'd:/video AI/huyk-vien-chi-bao/node_modules/ffmpeg-static/ffmpeg.exe',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return 'ffmpeg';
}

function renderQcPrevs() {
  const ffmpeg = resolveFfmpegBin();
  const tmpDir = path.join(OUT_DIR, 'qc_frames');
  fs.mkdirSync(tmpDir, { recursive: true });

  let cursorUs = 0;
  const midFrames = [];
  const edgeFrames = [];

  for (let i = 0; i < OVERLAY_CUTS.length; i++) {
    const cut = OVERLAY_CUTS[i];
    const media = MEDIA_CATALOG[cut.key];
    const midSrcSec = (cut.srcStartUs + cut.durUs / 2) / 1_000_000;
    const startSrcSec = (cut.srcStartUs + 40000) / 1_000_000;
    const endSrcSec = (cut.srcStartUs + cut.durUs - 50000) / 1_000_000;
    const tlStartSec = (cursorUs / 1_000_000).toFixed(2);
    const tlEndSec = ((cursorUs + cut.durUs) / 1_000_000).toFixed(2);
    const tlMidSec = ((cursorUs + cut.durUs / 2) / 1_000_000).toFixed(2);
    cursorUs += cut.durUs;

    const tag = `#${String(i + 1).padStart(2, '0')} ${cut.label} (${tlStartSec}-${tlEndSec}s)`.replace(/[:'\\]/g, '');
    const framePath = path.join(tmpDir, `mid_${String(i + 1).padStart(2, '0')}.jpg`);

    if (cut.mask) {
      // Simulate CapCut Tách top overlay composited over Track 0 (HuyK talking head) at matching timeline time
      const w = 270;
      const h = 480;
      const s = cut.scale || 1.0;
      const ty = cut.ty || 0.0;
      const sw = Math.round(w * s);
      const sh = Math.round(h * s);
      // CapCut transform.y > 0 shifts image UP by (ty * h / 2)
      const cropX = Math.max(0, Math.round((sw - w) / 2));
      const cropY = Math.max(0, Math.min(sh - h, Math.round((sh - h) / 2 + (ty * h) / 2)));
      const seamPx = Math.round(cut.mask.seamFrac * h);
      const featherPx = Math.round(cut.mask.feather * h * 0.25);
      const flipStr = cut.flipH ? 'hflip,' : '';
      const flt = [
        `[0:v]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},format=rgba[bg]`,
        `[1:v]${flipStr}scale=${sw}:${sh}:force_original_aspect_ratio=increase,crop=${w}:${h}:${cropX}:${cropY},format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='clip(255*(${seamPx + featherPx}-Y)/${Math.max(1, 2 * featherPx)},0,255)'[fg]`,
        `[bg][fg]overlay=0:0:format=auto,format=yuv420p,drawbox=x=0:y=0:w=${w}:h=32:color=black@0.8:t=fill,drawtext=text='${tag}':fontcolor=yellow:fontsize=13:x=6:y=9[out]`,
      ].join(';');
      execFileSync(
        ffmpeg,
        [
          '-y',
          '-ss', tlMidSec, '-i', MEDIA_CATALOG.V1_ORIG.path,
          '-ss', midSrcSec.toFixed(3), '-i', media.path,
          '-filter_complex', flt,
          '-map', '[out]', '-frames:v', '1', '-q:v', '3', framePath,
        ],
        { stdio: 'pipe' },
      );
    } else {
      const s = cut.scale || 1.0;
      const w = 270;
      const h = 480;
      const sw = Math.round(w * s);
      const sh = Math.round(h * s);
      const flipStr = cut.flipH ? 'hflip,' : '';
      const vf = `${flipStr}scale=${sw}:${sh}:force_original_aspect_ratio=increase,crop=${w}:${h},format=yuv420p,drawbox=x=0:y=0:w=${w}:h=32:color=black@0.8:t=fill,drawtext=text='${tag}':fontcolor=yellow:fontsize=13:x=6:y=9`;
      execFileSync(
        ffmpeg,
        ['-y', '-ss', midSrcSec.toFixed(3), '-i', media.path, '-frames:v', '1', '-vf', vf, '-q:v', '3', framePath],
        { stdio: 'pipe' },
      );
    }
    midFrames.push(framePath);

    // Start & End frames for edge cleanliness audit
    for (const [kind, sec] of [['S', startSrcSec], ['E', endSrcSec]]) {
      const ef = path.join(tmpDir, `edge_${String(i + 1).padStart(2, '0')}_${kind}.jpg`);
      const flipStr = cut.flipH ? 'hflip,' : '';
      const eTag = `#${String(i + 1).padStart(2, '0')}${kind} ${cut.key} ${sec.toFixed(2)}s`.replace(/[:'\\]/g, '');
      const vf = `${flipStr}scale=180:320:force_original_aspect_ratio=increase,crop=180:320,format=yuv420p,drawbox=x=0:y=0:w=180:h=24:color=black@0.8:t=fill,drawtext=text='${eTag}':fontcolor=cyan:fontsize=12:x=4:y=6`;
      execFileSync(
        ffmpeg,
        ['-y', '-ss', sec.toFixed(3), '-i', media.path, '-frames:v', '1', '-vf', vf, '-q:v', '4', ef],
        { stdio: 'pipe' },
      );
      edgeFrames.push(ef);
    }
  }

  // Tile 14 mid frames (7x2)
  {
    const inputs = [];
    for (const fp of midFrames) inputs.push('-i', fp);
    const norm = midFrames.map((_, idx) => `[${idx}:v]format=yuv420p,setsar=1[v${idx}];`).join('');
    const concat = midFrames.map((_, idx) => `[v${idx}]`).join('');
    execFileSync(
      ffmpeg,
      ['-y', ...inputs, '-filter_complex', `${norm}${concat}concat=n=${midFrames.length}:v=1:a=0,tile=7x2:padding=6:color=181818[out]`, '-map', '[out]', '-q:v', '3', QC_GRID_PATH],
      { stdio: 'pipe' },
    );
  }

  // Tile 28 edge frames (7x4)
  {
    const inputs = [];
    for (const fp of edgeFrames) inputs.push('-i', fp);
    const norm = edgeFrames.map((_, idx) => `[${idx}:v]format=yuv420p,setsar=1[v${idx}];`).join('');
    const concat = edgeFrames.map((_, idx) => `[v${idx}]`).join('');
    execFileSync(
      ffmpeg,
      ['-y', ...inputs, '-filter_complex', `${norm}${concat}concat=n=${edgeFrames.length}:v=1:a=0,tile=7x4:padding=4:color=151515[out]`, '-map', '[out]', '-q:v', '3', QC_EDGES_PATH],
      { stdio: 'pipe' },
    );
  }

  console.log(`Rendered QC grids:\n  ${QC_GRID_PATH}\n  ${QC_EDGES_PATH}`);
}

function main() {
  const wantQc = process.argv.includes('--qc');
  const origDraft = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_content.json'), 'utf8'));
  const origMeta = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_meta_info.json'), 'utf8'));
  const origVirtual = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_virtual_store.json'), 'utf8'));

  // 1. Validate inputs, file existence, bounds, non-overlapping V2 ranges, and <= 1 Drive E reuse
  let sumUs = 0;
  const v2Ranges = [];
  const driveEUsed = new Set();

  for (let i = 0; i < OVERLAY_CUTS.length; i++) {
    const c = OVERLAY_CUTS[i];
    const m = MEDIA_CATALOG[c.key];
    if (!m) throw new Error(`Missing MEDIA_CATALOG key: ${c.key}`);
    if (!fs.existsSync(m.path)) throw new Error(`Missing source file on disk: ${m.path}`);
    if (c.srcStartUs < 0 || c.srcStartUs + c.durUs > m.durUs) {
      throw new Error(`Cut #${i + 1} (${c.key}) out of bounds: [${c.srcStartUs}, ${c.srcStartUs + c.durUs}] > ${m.durUs}`);
    }
    if (c.key === 'V2') {
      const s = c.srcStartUs;
      const e = c.srcStartUs + c.durUs;
      for (const prev of v2Ranges) {
        if (Math.max(s, prev.s) < Math.min(e, prev.e)) {
          throw new Error(`Overlapping V2 range on cut #${i + 1} vs cut #${prev.idx}: [${s},${e}] vs [${prev.s},${prev.e}]`);
        }
      }
      v2Ranges.push({ idx: i + 1, s, e });
    } else {
      if (driveEUsed.has(c.key)) {
        throw new Error(`Duplicate Drive E source clip reused: ${c.key}`);
      }
      driveEUsed.add(c.key);
    }
    sumUs += c.durUs;
  }

  if (sumUs !== TARGET_DURATION_US) {
    throw new Error(`Overlay sum mismatch: ${sumUs} !== ${TARGET_DURATION_US}`);
  }
  if (origDraft.duration !== TARGET_DURATION_US || origDraft.tracks.length !== 1 || origDraft.tracks[0].segments.length !== 8) {
    throw new Error('Unexpected orig_1214 structure; refusing to build.');
  }

  // Verify exact alignment to all 8 Track 0 segment boundaries
  const t0Ends = origDraft.tracks[0].segments.map((s) => s.target_timerange.start + s.target_timerange.duration);
  let checkCursor = 0;
  const t1Ends = new Set();
  for (const c of OVERLAY_CUTS) {
    checkCursor += c.durUs;
    t1Ends.add(checkCursor);
  }
  for (let i = 0; i < t0Ends.length; i++) {
    if (!t1Ends.has(t0Ends[i])) {
      throw new Error(`Track 1 does not align cleanly with Track 0 seg[${i}] end (${t0Ends[i]} us)`);
    }
  }

  // 2. Collect all existing IDs so brand-new Track 1 IDs never collide
  const existingIds = collectAllIds(origDraft);
  collectAllIds(origMeta, existingIds);
  const nextUuid = createUuidGenerator(SEED_LABEL, existingIds);

  const nextDraft = deepClone(origDraft);
  const nextMeta = deepClone(origMeta);
  const nextVirtual = deepClone(origVirtual);

  const tplSeg = origDraft.tracks[0].segments[0];
  const tplMat = origDraft.materials.videos[0];

  // 3. Register all new Drive E clips into draft_meta_info.json (type=0) & draft_virtual_store.json (type=1)
  const metaPoolBlock = nextMeta.draft_materials.find((b) => b.type === 0);
  if (!metaPoolBlock || !Array.isArray(metaPoolBlock.value)) {
    throw new Error('Missing type=0 block in orig draft_meta_info.json.');
  }
  // Ensure type=6 is empty and type=8 exists (CapCut v9.9.0 / v10.0.0 openability guard)
  const block6 = nextMeta.draft_materials.find((b) => b.type === 6);
  if (block6) block6.value = [];
  if (!nextMeta.draft_materials.find((b) => b.type === 8)) {
    nextMeta.draft_materials.push({ type: 8, value: [] });
  }

  const tplMetaEntry = metaPoolBlock.value.find((e) => e.metetype === 'video') || metaPoolBlock.value[1];
  const vsType1 = nextVirtual.draft_virtual_store.find((b) => b.type === 1);
  const existingVsIds = new Set((vsType1?.value || []).map((v) => v.child_id));

  const poolIdByPath = new Map();
  for (const entry of metaPoolBlock.value) {
    if (entry.file_Path) poolIdByPath.set(normPath(entry.file_Path), entry.id);
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const nowUs = Date.now() * 1000;
  const uniqueKeysUsed = [...new Set(OVERLAY_CUTS.map((c) => c.key))];

  for (const key of uniqueKeysUsed) {
    const m = MEDIA_CATALOG[key];
    const norm = normPath(m.path);
    let poolId = poolIdByPath.get(norm);
    if (!poolId) {
      poolId = crypto.randomUUID();
      while (existingIds.has(poolId)) poolId = crypto.randomUUID();
      existingIds.add(poolId);

      const entry = deepClone(tplMetaEntry);
      entry.id = poolId;
      entry.file_Path = m.path; // forward slashes matching orig_1214
      entry.extra_info = path.basename(m.path);
      entry.duration = m.durUs;
      entry.width = m.width;
      entry.height = m.height;
      entry.metetype = 'video';
      entry.type = 0;
      entry.create_time = nowSec;
      entry.import_time = nowSec;
      entry.import_time_ms = nowUs;
      entry.roughcut_time_range = { duration: m.durUs, start: 0 };
      entry.sub_time_range = { duration: -1, start: -1 };
      metaPoolBlock.value.push(entry);
      poolIdByPath.set(norm, poolId);
    }
    if (vsType1 && !existingVsIds.has(poolId)) {
      vsType1.value.push({ child_id: poolId, parent_id: '' });
      existingVsIds.add(poolId);
    }
  }

  // Ensure draft_segment_extra_info exists
  if (!Array.isArray(nextMeta.draft_segment_extra_info)) {
    nextMeta.draft_segment_extra_info = [];
  }

  // 4. Build Track 1 overlay segments (preserving Track 0 100% untouched!)
  const overlaySegments = [];
  let cursorUs = 0;

  for (let i = 0; i < OVERLAY_CUTS.length; i++) {
    const cut = OVERLAY_CUTS[i];
    const media = MEDIA_CATALOG[cut.key];
    const poolId = poolIdByPath.get(normPath(media.path));
    const matId = nextUuid();
    const segId = nextUuid();

    // Clone video material
    const mat = deepClone(tplMat);
    mat.id = matId;
    mat.unique_id = md5Hex(media.path);
    mat.local_material_id = poolId || '';
    mat.path = media.path;
    mat.material_name = path.basename(media.path);
    mat.width = media.width;
    mat.height = media.height;
    mat.duration = media.durUs;
    mat.has_audio = media.hasAudio;
    mat.extra_type_option = 8;
    mat.crop = {
      upper_left_x: 0.0,
      upper_left_y: 0.0,
      upper_right_x: 1.0,
      upper_right_y: 0.0,
      lower_left_x: 0.0,
      lower_left_y: 1.0,
      lower_right_x: 1.0,
      lower_right_y: 1.0,
    };
    nextDraft.materials.videos.push(mat);

    // Build all 7 CapCut v9.9.0 / v10.0.0 video helper refs (+ optional Tách mask)
    const speedId = nextUuid();
    nextDraft.materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });

    const placeholderId = nextUuid();
    nextDraft.materials.placeholder_infos.push({
      id: placeholderId,
      type: 'placeholder_info',
      meta_type: 'none',
      res_path: '',
      res_text: '',
      error_path: '',
      error_text: '',
    });

    const canvasId = nextUuid();
    nextDraft.materials.canvases.push({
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

    const soundMapId = nextUuid();
    nextDraft.materials.sound_channel_mappings.push({
      id: soundMapId,
      type: 'none',
      audio_channel_mapping: 0,
      is_config_open: false,
    });

    const colorId = nextUuid();
    nextDraft.materials.material_colors.push({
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

    const loudnessId = nextUuid();
    nextDraft.materials.loudnesses.push({
      id: loudnessId,
      enable: false,
      time_range: null,
      file_id: '',
      target_loudness: 0.0,
      loudness_param: null,
    });

    const vocalSepId = nextUuid();
    nextDraft.materials.vocal_separations.push({
      id: vocalSepId,
      type: 'vocal_separation',
      choice: 0,
      removed_sounds: [],
      time_range: null,
      production_path: '',
      final_algorithm: '',
      enter_from: '',
    });

    const extraRefs = [speedId, placeholderId, canvasId, soundMapId, colorId, loudnessId, vocalSepId];

    const scale = cut.scale ?? 1.0;
    const tx = cut.tx ?? 0.0;
    const ty = cut.ty ?? 0.0;

    if (cut.mask) {
      const maskId = nextUuid();
      const cY = maskCenterY(cut.mask.seamFrac, ty, scale);
      nextDraft.materials.common_mask.push({
        id: maskId,
        type: 'mask',
        category: 'video',
        category_name: '',
        category_id: '',
        panel: '',
        is_old_version: false,
        resource_id: '7374020197990011409',
        constant_material_id: nextUuid(),
        name: 'T\u00e1ch',
        resource_type: 'line',
        path: MASK_EFFECT_PATH,
        position_info: '',
        config: {
          width: 0.28,
          height: 0.0,
          centerX: 0.0,
          centerY: cY,
          rotation: 0.0,
          feather: cut.mask.feather,
          expansion: 0.0,
          roundCorner: 0.0,
          invert: false,
          aspectRatio: 1.0,
        },
        text_config: {
          content: '',
          font_name: '',
          font_path: '',
          font_resource_id: '',
          font_size: 15.0,
          bold_width: 0.0,
          italic_degree: 0,
          has_underline: false,
          line_gap: 0.0,
          char_spacing: 0.0,
          align_type: 15,
          scale: 1.0,
        },
        platform: 'all',
        loader_work_space: '',
        track_segment: '',
        contour_path: null,
        source_platform: 0,
      });
      extraRefs.push(maskId);
      // Register exact CapCut typo key in draft_meta_info.json -> draft_segment_extra_info
      nextMeta.draft_segment_extra_info.push({
        extra_mask_aspect_ratio_locked: false,
        extra_segmend_id: segId,
      });
    }

    const seg = deepClone(tplSeg);
    seg.id = segId;
    seg.material_id = matId;
    seg.extra_material_refs = extraRefs;
    seg.source_timerange = { start: cut.srcStartUs, duration: cut.durUs };
    seg.target_timerange = { start: cursorUs, duration: cut.durUs };
    seg.volume = 0.0;
    seg.last_nonzero_volume = 1.0;
    seg.speed = 1.0;
    seg.reverse = false;
    seg.visible = true;
    seg.render_index = 1;
    seg.track_render_index = 1;
    seg.common_keyframes = [];
    seg.keyframe_refs = [];
    seg.clip = {
      scale: { x: scale, y: scale },
      rotation: 0.0,
      rotation3d: [],
      transform: { x: tx, y: ty },
      flip: { vertical: false, horizontal: Boolean(cut.flipH) },
      alpha: 1.0,
    };
    seg.uniform_scale = { on: true, value: 1.0 };

    overlaySegments.push(seg);
    cursorUs += cut.durUs;
  }

  // Append Track 1 cleanly above untouched Track 0
  const track1 = {
    id: nextUuid(),
    type: 'video',
    segments: overlaySegments,
    flag: 2,
    attribute: 0,
    name: '',
    is_default_name: true,
    track_color_tag: '',
  };
  nextDraft.tracks.push(track1);
  nextDraft.render_index_track_mode_on = true;
  nextDraft.duration = TARGET_DURATION_US;

  // Update metadata timestamps cleanly
  nextMeta.tm_duration = TARGET_DURATION_US;
  nextMeta.tm_draft_modified = nowUs;

  // 5. Write compact outputs + safe comma-split chunks
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (/^dc_part_\d+\.txt$/.test(f)) fs.unlinkSync(path.join(OUT_DIR, f));
  }

  const draftStr = JSON.stringify(nextDraft);
  const metaStr = JSON.stringify(nextMeta);
  const virtualStr = JSON.stringify(nextVirtual);
  const chunks = splitJsonAtSafeCommas(draftStr, CHUNK_MAX_BYTES);

  fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), draftStr, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), metaStr, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'draft_virtual_store.json'), virtualStr, 'utf8');
  chunks.forEach((chunk, idx) => {
    fs.writeFileSync(path.join(OUT_DIR, `dc_part_${idx + 1}.txt`), chunk, 'utf8');
  });

  // 6. Strict verification on re-parsed joined chunks
  const parsed = JSON.parse(chunks.join('\n'));
  const t0End = parsed.tracks[0].segments.reduce((acc, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  const t1End = parsed.tracks[1].segments.reduce((acc, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  if (t0End !== TARGET_DURATION_US || t1End !== TARGET_DURATION_US) {
    throw new Error(`Track end parity failed: t0=${t0End}, t1=${t1End}`);
  }
  if (JSON.stringify(parsed.tracks[0]) !== JSON.stringify(origDraft.tracks[0])) {
    throw new Error('Track 0 was modified! Aborting.');
  }

  // Verify every material_id and extra_material_ref resolves
  const allVideoIds = new Set(parsed.materials.videos.map((v) => v.id));
  const allHelperIds = new Set();
  for (const [k, arr] of Object.entries(parsed.materials)) {
    if (k === 'videos' || !Array.isArray(arr)) continue;
    for (const item of arr) {
      if (item && item.id) allHelperIds.add(item.id);
    }
  }
  for (const tr of parsed.tracks) {
    for (const s of tr.segments) {
      if (!allVideoIds.has(s.material_id)) throw new Error(`Broken video material_id: ${s.material_id}`);
      for (const r of s.extra_material_refs || []) {
        if (!allHelperIds.has(r)) throw new Error(`Broken extra_material_ref: ${r}`);
      }
    }
  }

  console.log(
    JSON.stringify(
      {
        status: 'ok',
        draftBytes: Buffer.byteLength(draftStr, 'utf8'),
        metaBytes: Buffer.byteLength(metaStr, 'utf8'),
        virtualBytes: Buffer.byteLength(virtualStr, 'utf8'),
        chunkCount: chunks.length,
        chunkBytes: chunks.map((c) => Buffer.byteLength(c, 'utf8')),
        track0Untouched: true,
        track0Segments: parsed.tracks[0].segments.length,
        track0EndUs: t0End,
        track1Segments: parsed.tracks[1].segments.length,
        track1EndUs: t1End,
        maskedSegments: nextMeta.draft_segment_extra_info.length,
        mediaPoolCount: metaPoolBlock.value.length,
        virtualStoreCount: vsType1?.value.length || 0,
        endsWithFps: draftStr.endsWith('"fps":{"num":0,"den":1}}}'),
      },
      null,
      2,
    ),
  );

  if (wantQc) renderQcPrevs();
}

main();
