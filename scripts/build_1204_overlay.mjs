import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ORIG_DIR =
  'C:/Users/dochu/.gemini/antigravity/brain/9093b5bf-770c-48de-8d9a-19ff0e3abef9/scratch/orig_1204';
const CONFIG_PATH = 'd:/video AI/huyk-vien-chi-bao/scripts/config_1204_khuyen_cong.json';
const OUT_DIR =
  'C:/Users/dochu/.gemini/antigravity/brain/9093b5bf-770c-48de-8d9a-19ff0e3abef9/scratch/build_1204_v3';
const QC_OUT_PATH =
  'C:/Users/dochu/.gemini/antigravity/brain/9093b5bf-770c-48de-8d9a-19ff0e3abef9/scratch/qc_overlay_v3_22.jpg';

const TARGET_DURATION_US = 35866666;
const CHUNK_MAX_BYTES = 15000;
const SEED_LABEL = '1204-overlay-v3';

// 22 Track-1 overlay cuts matching exact Act boundaries of Track 0:
// Act 1: 0 -> 5,766,666 us (end of Track 0 segment [1])
// Act 2: 5,766,666 -> 21,733,333 us (end of Track 0 segment [6], strictly chronological B000355 craft up to 29. Mai nham)
// Act 3: 21,733,333 -> 35,866,666 us (end of Track 0 segment [7])
const OVERLAY_CUTS = [
  // Act 1: Sharp 1080x1920 opening earrings (5,766,666 us)
  { act: 1, key: 'E5', label: 'E5 fish-tail hook', srcStartUs: 7500000, durUs: 1500000 },
  { act: 1, key: 'E2', label: 'E2 crossed clip', srcStartUs: 2500000, durUs: 1500000 },
  { act: 1, key: 'E5', label: 'E5 angle 2', srcStartUs: 4800000, durUs: 1400000 },
  { act: 1, key: 'E0', label: 'E0 crisp wear', srcStartUs: 0, durUs: 1366666 },

  // Act 2: B000355 S925 Earring craft in strict chronological order stopping at grinding (15,966,667 us)
  { act: 2, key: 'C_DOBAC', label: '01 Do bac', srcStartUs: 1400000, durUs: 1500000 },
  { act: 2, key: 'C_KHOBAC', label: '02 Kho bac', srcStartUs: 6000000, durUs: 1800000 },
  { act: 2, key: 'C_DOKHUON', label: '03 Do khuon', srcStartUs: 9800000, durUs: 1800000 },
  { act: 2, key: 'C_CANBAC', label: '04 Can bac', srcStartUs: 2400000, durUs: 1700000 },
  { act: 2, key: 'C_CUABT', label: '09 Cua khuon BT', srcStartUs: 1600000, durUs: 1700000 },
  { act: 2, key: 'C_DAPBT', label: '11 Dap sau kho', srcStartUs: 8600000, durUs: 1800000 },
  { act: 2, key: 'C_HANTRUC', label: '22 Han truc BT', srcStartUs: 12000000, durUs: 1900000 },
  { act: 2, key: 'C_MAICANH', label: '28 Mai canh', srcStartUs: 1000000, durUs: 1900000 },
  { act: 2, key: 'C_MAINHAM', label: '29 Mai nham', srcStartUs: 5400000, durUs: 1866667 },

  // Act 3: Closing sharp Douyin earring showcase cuts (14,133,333 us)
  { act: 3, key: 'E3', label: 'E3 ear closeup', srcStartUs: 0, durUs: 1600000 },
  { act: 3, key: 'E3', label: 'E3 showcase', srcStartUs: 1800000, durUs: 1566667 },
  { act: 3, key: 'E2', label: 'E2 side sheen', srcStartUs: 7500000, durUs: 1600000 },
  { act: 3, key: 'E0', label: 'E0 wear 2', srcStartUs: 10200000, durUs: 1600000 },
  { act: 3, key: 'E5', label: 'E5 luster', srcStartUs: 600000, durUs: 1700000 },
  { act: 3, key: 'E3', label: 'E3 profile', srcStartUs: 4200000, durUs: 1700000 },
  { act: 3, key: 'E0', label: 'E0 ear touch', srcStartUs: 5800000, durUs: 1600000 },
  { act: 3, key: 'E2', label: 'E2 motion', srcStartUs: 4200000, durUs: 1400000 },
  { act: 3, key: 'E5', label: 'E5 finale', srcStartUs: 2700000, durUs: 1366666 },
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
      const uuid = `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-A${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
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
  if (typeof obj.id === 'string') out.add(obj.id);
  for (const val of Object.values(obj)) {
    if (val && typeof val === 'object') collectAllIds(val, out);
  }
  return out;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normPath(p) {
  return String(p || '').replace(/\\/g, '/').toLowerCase();
}

/**
 * Splits a compact JSON string cleanly right after `,` tokens outside JSON string literals
 * so each chunk is <= maxBytes UTF-8 bytes and joining chunks with `\n` yields identical valid JSON.
 */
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

function renderQcGrid(cuts, catalog) {
  const ffmpeg = resolveFfmpegBin();
  const tmpDir = path.join(OUT_DIR, 'qc_frames');
  fs.mkdirSync(tmpDir, { recursive: true });

  let cursorUs = 0;
  const framePaths = [];
  for (let i = 0; i < cuts.length; i++) {
    const cut = cuts[i];
    const media = catalog[cut.key];
    const midSrcSec = (cut.srcStartUs + cut.durUs / 2) / 1_000_000;
    const tlStartSec = (cursorUs / 1_000_000).toFixed(2);
    const tlEndSec = ((cursorUs + cut.durUs) / 1_000_000).toFixed(2);
    cursorUs += cut.durUs;

    const framePath = path.join(tmpDir, `cut_${String(i + 1).padStart(2, '0')}.jpg`);
    const tag = `#${String(i + 1).padStart(2, '0')} ${cut.label} (${tlStartSec}-${tlEndSec}s)`.replace(/[:'\\]/g, '');
    const vf = `scale=270:480:force_original_aspect_ratio=increase,crop=270:480,drawbox=x=0:y=0:w=270:h=34:color=black@0.75:t=fill,drawtext=text='${tag}':fontcolor=white:fontsize=14:x=8:y=10`;
    execFileSync(
      ffmpeg,
      ['-y', '-ss', midSrcSec.toFixed(3), '-i', media.path, '-frames:v', '1', '-vf', vf, '-q:v', '3', framePath],
      { stdio: 'pipe' },
    );
    framePaths.push(framePath);
  }

  // Pad to 25 tiles (5x5 grid) for clean xstack/tile layout
  const inputs = [];
  for (const fp of framePaths) inputs.push('-i', fp);
  const concatInputs = framePaths.map((_, idx) => `[${idx}:v]`).join('');
  const filter = `${concatInputs}concat=n=${framePaths.length}:v=1:a=0,tile=5x5:padding=6:color=181818[out]`;

  execFileSync(
    ffmpeg,
    ['-y', ...inputs, '-filter_complex', filter, '-map', '[out]', '-q:v', '3', QC_OUT_PATH],
    { stdio: 'pipe' },
  );
  console.log(`Rendered 22-cut QC grid -> ${QC_OUT_PATH}`);
}

function main() {
  const wantQc = process.argv.includes('--qc');
  const origDraft = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_content.json'), 'utf8'));
  const origMeta = JSON.parse(fs.readFileSync(path.join(ORIG_DIR, 'draft_meta_info.json'), 'utf8'));
  const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  const catalog = cfg.mediaCatalog;

  // 1. Validate source files & cut ranges
  let sumUs = 0;
  for (let i = 0; i < OVERLAY_CUTS.length; i++) {
    const c = OVERLAY_CUTS[i];
    const m = catalog[c.key];
    if (!m) throw new Error(`Missing catalog key: ${c.key}`);
    if (!fs.existsSync(m.path)) throw new Error(`Missing source file on disk: ${m.path}`);
    if (c.srcStartUs < 0 || c.srcStartUs + c.durUs > m.durUs) {
      throw new Error(
        `Cut #${i + 1} (${c.key}) out of bounds: [${c.srcStartUs}, ${c.srcStartUs + c.durUs}] > ${m.durUs}`,
      );
    }
    sumUs += c.durUs;
  }
  if (sumUs !== TARGET_DURATION_US) {
    throw new Error(`Overlay sum mismatch: ${sumUs} !== ${TARGET_DURATION_US}`);
  }
  if (origDraft.duration !== TARGET_DURATION_US || origDraft.tracks.length < 1 || origDraft.tracks[0].segments.length !== 8) {
    throw new Error('Unexpected orig_1204 structure; refusing to build.');
  }

  // 2. Collect all existing IDs so brand-new Track 1 IDs never collide
  const existingIds = collectAllIds(origDraft);
  collectAllIds(origMeta, existingIds);
  const nextUuid = createUuidGenerator(SEED_LABEL, existingIds);

  const nextDraft = deepClone(origDraft);
  const nextMeta = deepClone(origMeta);

  // Locate template objects from orig_1204 so CapCut v9.9.0 fields match 100%
  const tplSeg = origDraft.tracks[0].segments[0];
  const tplMat = origDraft.materials.videos.find((v) => v.id === tplSeg.material_id) || origDraft.materials.videos[0];
  if (!tplSeg || !tplMat) throw new Error('Missing Track 0 template segment/material in orig_1204.');

  // Index helper materials in orig_1204 by id so we know every ref bucket used by tplSeg.extra_material_refs
  const helperBuckets = [];
  for (const refId of tplSeg.extra_material_refs || []) {
    let foundBucket = null;
    for (const [bucketName, arr] of Object.entries(origDraft.materials)) {
      if (!Array.isArray(arr)) continue;
      const found = arr.find((item) => item && item.id === refId);
      if (found) {
        foundBucket = { bucketName, template: found };
        break;
      }
    }
    if (foundBucket) helperBuckets.push(foundBucket);
  }

  // Ensure Media Pool (draft_meta_info.json -> draft_materials[0].value) contains every source clip once
  const metaPoolBlock = nextMeta.draft_materials.find((b) => b.type === 0);
  if (!metaPoolBlock || !Array.isArray(metaPoolBlock.value)) {
    throw new Error('Missing type=0 block in orig draft_meta_info.json.');
  }
  const tplMetaEntry = metaPoolBlock.value[0];
  const existingMetaPaths = new Set(metaPoolBlock.value.map((m) => normPath(m.file_Path)));
  const uniqueKeysUsed = [...new Set(OVERLAY_CUTS.map((c) => c.key))];

  for (const key of uniqueKeysUsed) {
    const m = catalog[key];
    const norm = normPath(m.path);
    if (existingMetaPaths.has(norm)) continue;
    existingMetaPaths.add(norm);
    const entry = deepClone(tplMetaEntry);
    entry.id = nextUuid();
    entry.file_Path = m.path.replace(/\//g, '\\');
    entry.extra_info = path.basename(m.path);
    entry.duration = m.durUs;
    entry.width = m.width;
    entry.height = m.height;
    entry.metetype = 'video';
    entry.type = 0;
    if ('create_time' in entry) entry.create_time = Math.floor(Date.now() / 1000);
    if ('import_time' in entry) entry.import_time = Math.floor(Date.now() / 1000);
    if ('import_time_ms' in entry) entry.import_time_ms = Date.now() * 1000;
    metaPoolBlock.value.push(entry);
  }

  // 3. Build Track 1 overlay segments (preserving Track 0 100% untouched!)
  const overlaySegments = [];
  let cursorUs = 0;

  for (let i = 0; i < OVERLAY_CUTS.length; i++) {
    const cut = OVERLAY_CUTS[i];
    const media = catalog[cut.key];
    const matId = nextUuid();

    // Clone video material
    const mat = deepClone(tplMat);
    mat.id = matId;
    mat.local_material_id = nextUuid();
    mat.path = media.path;
    mat.material_name = path.basename(media.path);
    mat.width = media.width;
    mat.height = media.height;
    mat.duration = media.durUs;
    mat.source_timerange = undefined; // video materials store duration, segments store source_timerange
    if ('crop' in mat && mat.crop) {
      mat.crop = {
        lower_left_x: 0.0,
        lower_left_y: 1.0,
        lower_right_x: 1.0,
        lower_right_y: 1.0,
        upper_left_x: 0.0,
        upper_left_y: 0.0,
        upper_right_x: 1.0,
        upper_right_y: 0.0,
      };
    }
    nextDraft.materials.videos.push(mat);

    // Clone helper refs cleanly
    const extraRefs = [];
    for (const { bucketName, template } of helperBuckets) {
      const helper = deepClone(template);
      helper.id = nextUuid();
      if (bucketName === 'speeds') {
        helper.speed = 1.0;
        helper.curve_speed = null;
        helper.mode = 0;
      } else if (bucketName === 'material_animations') {
        helper.animations = [];
      } else if (bucketName === 'canvases') {
        helper.color = '';
        helper.image = '';
        helper.blur = 0.0;
        helper.type = 'canvas_color';
      }
      nextDraft.materials[bucketName].push(helper);
      extraRefs.push(helper.id);
    }

    // Cover scaling only if aspect deviates from 9:16
    const srcRatio = media.width / media.height;
    const dstRatio = 1080 / 1920;
    const scaleFactor = Math.abs(srcRatio - dstRatio) > 0.01 ? Math.max(dstRatio / srcRatio, srcRatio / dstRatio) : 1.0;

    const seg = deepClone(tplSeg);
    seg.id = nextUuid();
    seg.material_id = matId;
    seg.extra_material_refs = extraRefs;
    seg.source_timerange = { duration: cut.durUs, start: cut.srcStartUs };
    seg.target_timerange = { duration: cut.durUs, start: cursorUs };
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
      alpha: 1.0,
      flip: { horizontal: false, vertical: false },
      rotation: 0.0,
      scale: { x: scaleFactor, y: scaleFactor },
      transform: { x: 0.0, y: 0.0 },
    };
    if ('uniform_scale' in seg) {
      seg.uniform_scale = { on: true, value: scaleFactor };
    }

    overlaySegments.push(seg);
    cursorUs += cut.durUs;
  }

  // Append Track 1 on top of Track 0
  const track1 = {
    attribute: 0,
    flag: 2,
    id: nextUuid(),
    is_default_name: true,
    name: '',
    segments: overlaySegments,
    type: 'video',
  };
  nextDraft.tracks.push(track1);
  nextDraft.render_index_track_mode_on = true;
  nextDraft.duration = TARGET_DURATION_US;

  // 4. Write compact outputs + safe comma-split chunks
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const draftStr = JSON.stringify(nextDraft);
  const metaStr = JSON.stringify(nextMeta);
  const chunks = splitJsonAtSafeCommas(draftStr, CHUNK_MAX_BYTES);

  // Clean old dc_part_*.txt files first
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (/^dc_part_\d+\.txt$/.test(f)) fs.unlinkSync(path.join(OUT_DIR, f));
  }

  fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), draftStr, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), metaStr, 'utf8');
  chunks.forEach((chunk, idx) => {
    fs.writeFileSync(path.join(OUT_DIR, `dc_part_${idx + 1}.txt`), chunk, 'utf8');
  });

  // Re-parse joined chunks to guarantee zero JSON corruption
  const parsed = JSON.parse(chunks.join('\n'));
  const t0End = parsed.tracks[0].segments.reduce((acc, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  const t1End = parsed.tracks[1].segments.reduce((acc, s) => s.target_timerange.start + s.target_timerange.duration, 0);
  if (t0End !== TARGET_DURATION_US || t1End !== TARGET_DURATION_US) {
    throw new Error(`Track end verification failed: t0=${t0End}, t1=${t1End}`);
  }

  // Check every segment material reference exists
  const allVideoIds = new Set(parsed.materials.videos.map((v) => v.id));
  for (const tr of [parsed.tracks[0], parsed.tracks[1]]) {
    for (const s of tr.segments) {
      if (!allVideoIds.has(s.material_id)) {
        throw new Error(`Broken video material_id: ${s.material_id}`);
      }
    }
  }

  console.log(
    JSON.stringify(
      {
        status: 'ok',
        draftLengthChars: draftStr.length,
        metaLengthChars: metaStr.length,
        chunkCount: chunks.length,
        chunkBytes: chunks.map((c) => Buffer.byteLength(c, 'utf8')),
        track0Segments: parsed.tracks[0].segments.length,
        track0EndUs: t0End,
        track1Segments: parsed.tracks[1].segments.length,
        track1EndUs: t1End,
        mediaPoolCount: metaPoolBlock.value.length,
      },
      null,
      2,
    ),
  );

  if (wantQc) renderQcGrid(OVERLAY_CUTS, catalog);
}

main();
