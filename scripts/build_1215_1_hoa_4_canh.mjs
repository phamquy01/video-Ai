import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SCRATCH_DIR =
  'C:/Users/dochu/.gemini/antigravity/brain/cf4e1096-48ef-4039-bcb3-a0f161e0d80f/scratch';
const ORIG_DIR = `${SCRATCH_DIR}/orig_1215_1`;
const OUT_DIR = `${SCRATCH_DIR}/build_1215_1_v1`;
const QC_GRID_PATH = `${SCRATCH_DIR}/qc_1215_1_15cuts_mid.jpg`;
const QC_EDGES_PATH = `${SCRATCH_DIR}/qc_1215_1_30edges.jpg`;
const PREVIEW_MP4_PATH = `${SCRATCH_DIR}/preview_1215_1.mp4`;
const PREVIEW_1FPS_PATH = `${SCRATCH_DIR}/qc_1215_1_preview_1fps.jpg`;

const DRAFT_DURATION_US = 22400000;
const OVERLAY_END_US = 19533333; // Exact frame where original HuyK Outro begins (frame 586 @ 30fps)
const CHUNK_MAX_BYTES = 14500;
const SEED_LABEL = '1215-1-hoa-4-canh-overlay-v1';

// Exact ffprobe-verified durations & resolutions (all progressive 30fps bt709 rot=0)
const MEDIA_CATALOG = {
  ORIG: {
    path: 'D:/K4/T12/15/A4 -  dây chuyền hoa 4 cánh/Dây chuyền hoa 4 cánh #AD102 #D0009 #A4 #C #moissanite #huykvienchibao.mp4',
    durUs: 22400000,
    width: 1080,
    height: 1920,
    hasAudio: true,
    existingPoolId: 'f2200667-dc57-4987-b440-c94d60414d5b',
  },
  V1: {
    path: 'D:/K4/T12/15/A4 -  dây chuyền hoa 4 cánh/坠链均足银莫桑石 莫桑钻银项链女款999纯银四叶草幸运草吊坠女生#项链 #莫桑钻 #四叶草项链 #纯银项链 #高级感饰品 @DOU+上热门.mp4',
    durUs: 12333000,
    width: 720,
    height: 1280,
    hasAudio: true,
    existingPoolId: '81373e9a-ebe0-4c44-9c68-09bdb15de166',
  },
  V2: {
    path: 'D:/K4/T12/15/A4 -  dây chuyền hoa 4 cánh/幸运四叶草项链女生七夕情人节礼物男友送女朋友浪漫告白首饰.mp4',
    durUs: 29966000,
    width: 720,
    height: 1280,
    hasAudio: true,
    existingPoolId: '2e55745b-1bdc-47a6-b755-df1e1de18a67',
  },
  V3: {
    path: 'D:/K4/T12/15/A4 -  dây chuyền hoa 4 cánh/_四叶草银项链送女友的完美选择 今天是你的生日收到这份惊喜礼物你会开心吗快来看看吧.#项链 #银饰 #时尚饰品 #送朋友礼物讲究个实用性.mp4',
    durUs: 9566000,
    width: 720,
    height: 1280,
    hasAudio: true,
    existingPoolId: '17469ef1-6ac8-4f72-b65b-cefe6ce515e5',
  },
  C_HK_KHO: {
    path: 'E:/Chế tác có Huyk/ONLY HUYK/21. Kho/261010_ST_HK_Kho_DTA01_5.mp4',
    durUs: 21666667,
    width: 1440,
    height: 2560,
    hasAudio: true,
    isDriveE: true,
  },
  C_DOKHUON: {
    path: 'E:/Chế tác VCB VN/Dây chuyền/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_DTA06/3. Do khuon/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_Do-khuon_DTA06_01.mp4',
    durUs: 13700000,
    width: 1080,
    height: 1920,
    hasAudio: true,
    isDriveE: true,
  },
  C_HANNOI2: {
    path: 'E:/Chế tác VCB VN/Dây chuyền/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_DTA06/10. Han noi/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_Han-noi_DTA06_02.mp4',
    durUs: 5433333,
    width: 1080,
    height: 1920,
    hasAudio: true,
    isDriveE: true,
  },
  C_HK_MICRO: {
    path: 'E:/Chế tác có Huyk/ONLY HUYK/15. Gan da/261010_ST_HK_Gan-da_DTA01_5.mp4',
    durUs: 19066667,
    width: 1440,
    height: 2560,
    hasAudio: true,
    isDriveE: true,
  },
  C_GANDACHU: {
    path: 'E:/Chế tác VCB VN/Dây chuyền/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_DTA06/27. Gan da chu/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_Gan-da-chu_DTA06_02.mp4',
    durUs: 6400000,
    width: 1080,
    height: 1920,
    hasAudio: true,
    isDriveE: true,
  },
  C_BAMCHAU: {
    path: 'E:/Chế tác VCB VN/Dây chuyền/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_DTA06/28. Bam chan chau da chu/260702_CT_HK_D0008_Day-chuyen-da-nhay-dinh-Moissanite-6,5li_Bam-chan-chau-da-chu_DTA06_01.mp4',
    durUs: 13366667,
    width: 1080,
    height: 1920,
    hasAudio: true,
    isDriveE: true,
  },
};

// 15 full-screen Track-1 overlay cuts (0 .. 19,533,333 us), followed by preserved Track-0 HuyK Outro (19,533,333 .. 22,400,000 us)
// ACT I  (0.000s - 6.667s): Sharpest 4-petal Moissanite necklace beauty shots right up front (all 3 user videos: V2, V3, V1)
// ACT II (6.667s - 13.800s): Strict chronological Drive E silver Moissanite crafting + HuyK workshop (6 unique Drive E files)
// ACT III (13.800s - 19.533s): Finished sparkling 4-petal Moissanite payoff showcase (V1, V2, V3) -> preserved HuyK Outro
const OVERLAY_CUTS = [
  // === ACT I: SHARPEST NECKLACE HOOK (0.000s -> 6.667s, exact Voiceover arc) ===
  {
    key: 'V2',
    label: 'V2 Front Hero Macro',
    srcStartUs: 4666667,
    durUs: 1733333,
    scale: 1.35, // Eliminates 160px top/bottom black letterbox bars (720x960 -> full 9:16)
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'V3',
    label: 'V3 Collarbone Lift',
    srcStartUs: 133333,
    durUs: 1600000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'V1',
    label: 'V1 BlackBG Sparkle',
    srcStartUs: 2466667,
    durUs: 800000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'V1',
    label: 'V1 Lace Wearing',
    srcStartUs: 4333333,
    durUs: 833333,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'V2',
    label: 'V2 Sunlit Acrylic Macro',
    srcStartUs: 14800000,
    durUs: 1700000,
    scale: 1.35,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },

  // === ACT II: CHRONOLOGICAL DRIVE E SILVER MOISSANITE CRAFT (6.667s -> 13.800s) ===
  {
    key: 'C_HK_KHO',
    label: 'HuyK Torch WhiteShirt',
    srcStartUs: 2500000,
    durUs: 1233334,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'C_DOKHUON',
    label: 'D0008 Molten Silver',
    srcStartUs: 3000000,
    durUs: 1100000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'C_HANNOI2',
    label: 'D0008 Solder Silver',
    srcStartUs: 500000,
    durUs: 1100000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'C_HK_MICRO',
    label: 'HuyK Microscope Sage',
    srcStartUs: 3000000,
    durUs: 1200000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'C_GANDACHU',
    label: 'D0008 Set Stone HuyK',
    srcStartUs: 1000000,
    durUs: 1300000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'C_BAMCHAU',
    label: 'D0008 Clamp 4 Prongs',
    srcStartUs: 4200000,
    durUs: 1200000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },

  // === ACT III: FINISHED 4-PETAL MOISSANITE PAYOFF FINALE (13.800s -> 19.533s) ===
  {
    key: 'V1',
    label: 'V1 Red Roses Sparkle',
    srcStartUs: 5266667,
    durUs: 800000,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'V2',
    label: 'V2 White VNeck Model',
    srcStartUs: 8200000,
    durUs: 1600000,
    scale: 1.35,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'V3',
    label: 'V3 Collarbone Beauty',
    srcStartUs: 5000000,
    durUs: 1633333,
    scale: 1.0,
    tx: 0.0,
    ty: 0.0,
    flipH: false,
  },
  {
    key: 'V2',
    label: 'V2 Hand Dangle Finale',
    srcStartUs: 20400000,
    durUs: 1700000,
    scale: 1.35,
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
        throw new Error(`Final JSON chunk exceeds maxBytes=${maxBytes}`);
      }
    } else {
      chunks.push(tail);
    }
  }
  return chunks;
}

function resolveFfmpegBin() {
  const c = 'd:/video AI/huyk-vien-chi-bao/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';
  if (fs.existsSync(c)) return c;
  return 'ffmpeg';
}

function renderQcAndPreview() {
  const ffmpeg = resolveFfmpegBin();
  const tmpDir = path.join(OUT_DIR, 'qc_frames');
  fs.mkdirSync(tmpDir, { recursive: true });

  let cursorUs = 0;
  const midFrames = [];
  const edgeFrames = [];
  const clipParts = [];

  for (let i = 0; i < OVERLAY_CUTS.length; i++) {
    const cut = OVERLAY_CUTS[i];
    const media = MEDIA_CATALOG[cut.key];
    const startSec = cut.srcStartUs / 1_000_000;
    const durSec = cut.durUs / 1_000_000;
    const midSrcSec = (cut.srcStartUs + cut.durUs / 2) / 1_000_000;
    const startEdgeSec = (cut.srcStartUs + 33333) / 1_000_000;
    const endEdgeSec = (cut.srcStartUs + cut.durUs - 33333) / 1_000_000;
    const tlStartSec = (cursorUs / 1_000_000).toFixed(2);
    const tlEndSec = ((cursorUs + cut.durUs) / 1_000_000).toFixed(2);
    cursorUs += cut.durUs;

    const s = cut.scale || 1.0;
    const flipStr = cut.flipH ? 'hflip,' : '';
    const tag = `#${String(i + 1).padStart(2, '0')} ${cut.label} (${tlStartSec}-${tlEndSec}s)`.replace(/[:'\\]/g, '');

    // 1. Mid-frame QC (270x480)
    const mw = 270;
    const mh = 480;
    const msw = Math.round(mw * s);
    const msh = Math.round(mh * s);
    const midPath = path.join(tmpDir, `mid_${String(i + 1).padStart(2, '0')}.jpg`);
    const mvf = `${flipStr}scale=${msw}:${msh}:force_original_aspect_ratio=increase,crop=${mw}:${mh},format=yuv420p,drawbox=x=0:y=0:w=${mw}:h=30:color=black@0.8:t=fill,drawtext=text='${tag}':fontcolor=yellow:fontsize=12:x=5:y=9`;
    execFileSync(
      ffmpeg,
      ['-y', '-v', 'error', '-ss', midSrcSec.toFixed(3), '-i', media.path, '-frames:v', '1', '-vf', mvf, '-q:v', '3', midPath],
      { stdio: 'pipe' },
    );
    midFrames.push(midPath);

    // 2. Start & End edge frames (180x320)
    const ew = 180;
    const eh = 320;
    const esw = Math.round(ew * s);
    const esh = Math.round(eh * s);
    for (const [kind, sec] of [['S', startEdgeSec], ['E', endEdgeSec]]) {
      const ef = path.join(tmpDir, `edge_${String(i + 1).padStart(2, '0')}_${kind}.jpg`);
      const eTag = `#${String(i + 1).padStart(2, '0')}${kind} ${cut.key} ${sec.toFixed(2)}s`.replace(/[:'\\]/g, '');
      const evf = `${flipStr}scale=${esw}:${esh}:force_original_aspect_ratio=increase,crop=${ew}:${eh},format=yuv420p,drawbox=x=0:y=0:w=${ew}:h=22:color=black@0.8:t=fill,drawtext=text='${eTag}':fontcolor=cyan:fontsize=11:x=4:y=5`;
      execFileSync(
        ffmpeg,
        ['-y', '-v', 'error', '-ss', sec.toFixed(3), '-i', media.path, '-frames:v', '1', '-vf', evf, '-q:v', '4', ef],
        { stdio: 'pipe' },
      );
      edgeFrames.push(ef);
    }

    // 3. Render exact normalized clip slice (540x960 @ 30fps for fast preview mp4)
    const pw = 540;
    const ph = 960;
    const psw = Math.round(pw * s);
    const psh = Math.round(ph * s);
    const partPath = path.join(tmpDir, `part_${String(i + 1).padStart(2, '0')}.mp4`);
    const pvf = `trim=start=${startSec.toFixed(6)}:end=${(startSec + durSec).toFixed(6)},setpts=PTS-STARTPTS,fps=30:round=near,${flipStr}scale=${psw}:${psh}:force_original_aspect_ratio=increase,crop=${pw}:${ph},setsar=1,format=yuv420p`;
    execFileSync(
      ffmpeg,
      ['-y', '-v', 'error', '-i', media.path, '-an', '-vf', pvf, '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '20', partPath],
      { stdio: 'pipe' },
    );
    clipParts.push(partPath);
  }

  // Append original Outro (19.533333s -> 22.400000s) to preview MP4
  const outroPart = path.join(tmpDir, 'part_16_outro.mp4');
  execFileSync(
    ffmpeg,
    [
      '-y', '-v', 'error',
      '-i', MEDIA_CATALOG.ORIG.path, '-an',
      '-vf', `trim=start=${(OVERLAY_END_US / 1e6).toFixed(6)}:end=${(DRAFT_DURATION_US / 1e6).toFixed(6)},setpts=PTS-STARTPTS,fps=30:round=near,scale=540:960:force_original_aspect_ratio=increase,crop=540:960,setsar=1,format=yuv420p`,
      '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '20', outroPart,
    ],
    { stdio: 'pipe' },
  );
  clipParts.push(outroPart);

  // Concat video parts + original audio -> preview_1215_1.mp4
  const concatListPath = path.join(tmpDir, 'concat.txt');
  fs.writeFileSync(
    concatListPath,
    clipParts.map((p) => `file '${p.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8',
  );
  execFileSync(
    ffmpeg,
    [
      '-y', '-v', 'error',
      '-f', 'concat', '-safe', '0', '-i', concatListPath,
      '-i', MEDIA_CATALOG.ORIG.path,
      '-map', '0:v:0', '-map', '1:a:0',
      '-c:v', 'copy', '-c:a', 'copy', '-shortest',
      PREVIEW_MP4_PATH,
    ],
    { stdio: 'pipe' },
  );

  // Generate 1fps contact sheet of entire assembled 22.4s preview MP4 (6x4)
  execFileSync(
    ffmpeg,
    [
      '-y', '-v', 'error',
      '-i', PREVIEW_MP4_PATH,
      '-vf', "fps=1,scale=270:480,drawbox=x=0:y=0:w=270:h=26:color=black@0.75:t=fill,drawtext=text='%{pts\\:hms}':x=6:y=5:fontsize=16:fontcolor=yellow,tile=6x4:padding=4:color=151515",
      '-frames:v', '1', '-q:v', '3', PREVIEW_1FPS_PATH,
    ],
    { stdio: 'pipe' },
  );

  // Tile 15 mid frames (5x3)
  {
    const inputs = [];
    for (const fp of midFrames) inputs.push('-i', fp);
    const norm = midFrames.map((_, idx) => `[${idx}:v]format=yuv420p,setsar=1[v${idx}];`).join('');
    const concat = midFrames.map((_, idx) => `[v${idx}]`).join('');
    execFileSync(
      ffmpeg,
      ['-y', '-v', 'error', ...inputs, '-filter_complex', `${norm}${concat}concat=n=${midFrames.length}:v=1:a=0,tile=5x3:padding=6:color=181818[out]`, '-map', '[out]', '-q:v', '3', QC_GRID_PATH],
      { stdio: 'pipe' },
    );
  }

  // Tile 30 edge frames (6x5)
  {
    const inputs = [];
    for (const fp of edgeFrames) inputs.push('-i', fp);
    const norm = edgeFrames.map((_, idx) => `[${idx}:v]format=yuv420p,setsar=1[v${idx}];`).join('');
    const concat = edgeFrames.map((_, idx) => `[v${idx}]`).join('');
    execFileSync(
      ffmpeg,
      ['-y', '-v', 'error', ...inputs, '-filter_complex', `${norm}${concat}concat=n=${edgeFrames.length}:v=1:a=0,tile=6x5:padding=4:color=151515[out]`, '-map', '[out]', '-q:v', '3', QC_EDGES_PATH],
      { stdio: 'pipe' },
    );
  }

  console.log(`Rendered QC & preview:\n  ${QC_GRID_PATH}\n  ${QC_EDGES_PATH}\n  ${PREVIEW_1FPS_PATH}\n  ${PREVIEW_MP4_PATH}`);
}

function main() {
  const wantQc = process.argv.includes('--qc');
  const origDraft = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_content.json'), 'utf8'));
  const origMeta = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_meta_info.json'), 'utf8'));
  const origVirtual = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_virtual_store.json'), 'utf8'));

  // 1. Validate inputs, file existence, bounds, non-overlapping product ranges, and <= 1 Drive E reuse
  let sumUs = 0;
  const prodRangesByKey = new Map();
  const driveEUsed = new Set();

  for (let i = 0; i < OVERLAY_CUTS.length; i++) {
    const c = OVERLAY_CUTS[i];
    const m = MEDIA_CATALOG[c.key];
    if (!m) throw new Error(`Missing MEDIA_CATALOG key: ${c.key}`);
    if (!fs.existsSync(m.path)) throw new Error(`Missing source file on disk: ${m.path}`);
    if (c.srcStartUs < 0 || c.srcStartUs + c.durUs > m.durUs) {
      throw new Error(`Cut #${i + 1} (${c.key}) out of bounds: [${c.srcStartUs}, ${c.srcStartUs + c.durUs}] > ${m.durUs}`);
    }
    if (m.isDriveE) {
      if (driveEUsed.has(c.key)) {
        throw new Error(`Duplicate Drive E source clip reused: ${c.key}`);
      }
      driveEUsed.add(c.key);
    } else {
      const ranges = prodRangesByKey.get(c.key) || [];
      const s = c.srcStartUs;
      const e = c.srcStartUs + c.durUs;
      for (const prev of ranges) {
        if (Math.max(s, prev.s) < Math.min(e, prev.e)) {
          throw new Error(`Overlapping range on ${c.key} cut #${i + 1} vs #${prev.idx}: [${s},${e}] vs [${prev.s},${prev.e}]`);
        }
      }
      ranges.push({ idx: i + 1, s, e });
      prodRangesByKey.set(c.key, ranges);
    }
    sumUs += c.durUs;
  }

  // Ensure ALL 3 user videos (V1, V2, V3) are actually used!
  for (const reqKey of ['V1', 'V2', 'V3']) {
    if (!prodRangesByKey.has(reqKey)) {
      throw new Error(`User-provided video ${reqKey} was not used!`);
    }
  }

  if (sumUs !== OVERLAY_END_US) {
    throw new Error(`Overlay sum mismatch: ${sumUs} !== ${OVERLAY_END_US}`);
  }
  if (origDraft.duration !== DRAFT_DURATION_US || origDraft.tracks.length !== 1 || origDraft.tracks[0].segments.length !== 1) {
    throw new Error('Unexpected orig_1215_1 structure; refusing to build.');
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
  // CapCut v9.9.0 / v10.0.0 openability guard: leave type=6 empty & ensure type=8 exists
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
      entry.file_Path = m.path;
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

    // All 7 CapCut v9.9.0 / v10.0.0 video helper refs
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
  nextDraft.duration = DRAFT_DURATION_US;

  nextMeta.tm_duration = DRAFT_DURATION_US;
  nextMeta.tm_draft_modified = nowUs;

  // 5. Write compact outputs + safe comma-split chunks (<= 14.5 KB)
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
  const t0End = parsed.tracks[0].segments.reduce((_, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  const t1End = parsed.tracks[1].segments.reduce((_, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  if (t0End !== DRAFT_DURATION_US || t1End !== OVERLAY_END_US) {
    throw new Error(`Track end parity failed: t0=${t0End}, t1=${t1End}`);
  }
  if (JSON.stringify(parsed.tracks[0]) !== JSON.stringify(origDraft.tracks[0])) {
    throw new Error('Track 0 was modified! Aborting.');
  }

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
        track0EndUs: t0End,
        track1Segments: parsed.tracks[1].segments.length,
        track1EndUs: t1End,
        outroPreservedRangeUs: [OVERLAY_END_US, DRAFT_DURATION_US],
        driveEClipsUsed: driveEUsed.size,
        mediaPoolCount: metaPoolBlock.value.length,
        virtualStoreCount: vsType1?.value.length || 0,
        endsWithFps: draftStr.endsWith('"fps":{"num":0,"den":1}}}'),
      },
      null,
      2,
    ),
  );

  if (wantQc) renderQcAndPreview();
}

main();
