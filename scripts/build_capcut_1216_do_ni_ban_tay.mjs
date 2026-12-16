#!/usr/bin/env node
/**
 * Build CapCut Desktop v10.0.0 ("197.0.0") project: "1216" (A1 - Đo bàn tay biết ni vòng)
 *
 * Brand-New Anti-Reup Style: "BLUSH PORCELAIN & ROYAL BURGUNDY — CARTIER ATELIER LOOKBOOK"
 *  (100% distinct from the original dark-navy starry grid + cartoon hand video,
 *   100% distinct from "16 - mua vàng sáng hay tối" Ivory & Emerald Wealth Briefing,
 *   100% distinct from "12 - dị ứng vàng" dark 3-tier obsidian pills.)
 *
 *  - Keeps HuyK talking-head continuously across f3..f971 (969 frames, exact single-pass
 *    frame-index trim, 0ms lip-sync), repositioned right-of-center inside a custom Roman Arch
 *    velvet portrait medallion (clear of TikTok right icon rail x >= 940), with cold navy/cyan
 *    grid shifted into deep espresso-burgundy while preserving warm natural skin tones.
 *  - Replaces 100% of visual sources with 8 brand-new unique bangle/hand-measuring clips
 *    (7 bespoke 30fps Ken-Burns Cartier-atelier editorial visuals + 1 real live-action Mixkit
 *    gold-bangle macro video mk_34611; <= 1 use each, zero prior-project recycling).
 *  - Replaces cartoon hand box & tiny 2x4 dark grid with:
 *      1) Horizontal 8-Size Jeweler's Caliper Ruler Bar (y=306..388, 9 states)
 *      2) Wide 1000x400 Luxury B-Roll Cinema Window (y=408..808) with double rose-gold frame
 *      3) 3-Zone Atelier Conversion Card (y=828..1122, states s0/s1/s2): fine-line palm diagram,
 *         palm width CM slot (Thu nhỏ 2), Royal Burgundy NI velvet box (Pop vào synced to speech)
 *      4) Lower-Left Fit-Guide & Spec Card (y=1146..1524): size tier XS..XL, proportional SVG
 *         bangle ring scaling 50->64mm, inner diameter, fit spectrum bar, Popular star on 54/56
 *      5) Progressive 2x4 CTA Summary Table (cta_s0..cta_s8 synced to f872..f902) + left Burgundy
 *         "LƯU NGAY!" Bookmark Card
 *  - Typography & Animations:
 *      Big Shoulders ExtraBold Viet Hoa (tall architectural display numerals) +
 *      UTM DaxBold / UTM AvoBold (labels) + UTM Bebas 4.8pt (clean single-line subtitles at y=-0.659),
 *      animated with verified cached Thu nhỏ 2, Pop vào, Nhảy nhẹ, plus Kết hợp & Kéo vào transitions.
 *  - All essential visuals strictly inside TikTok/Reels/Shorts safe zone (y >= 244, y <= 1628,
 *    all digits/text/HuyK clear of right icon rail x >= 940).
 *  - Official 5-layer HuyK Thumbnail on frames 0..2 (0..100,000 us) + standalone draft_cover.jpg.
 *  - Official HuyK Outro: E:/Outtro/0716 (1).mov (2.233s, volume 1.0) entered via "Kéo vào" + Whoosh.
 *  - Continuous original MP4 voice+BGM audio (f3..f972, volume 0.95 so peak <= -0.8 dB, 0ms drift).
 */

import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const FFPROBE = 'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';

const PROJECT_DIR = 'D:/K4/T12/16/A1 - do ni ban tay';
const ORIG_MP4 = `${PROJECT_DIR}/Đo bàn tay - biết ni vòng #K101 #a1 #c #aa #huykvienchibao #chetac #trangsuc #xuhuong #vang.mp4`;
const HUYK_MAIN = `${PROJECT_DIR}/huyk_clean/huyk_main.mp4`;
const BROLL_DIR = `${PROJECT_DIR}/broll_clean`;
const GFX_DIR = `${PROJECT_DIR}/gfx`;
const THUMB_DIR = `${PROJECT_DIR}/thumb`;
const OUTRO_MOV = 'E:/Outtro/0716 (1).mov';
const HUYK_CUTOUT = 'E:/Ảnh THUM OK/ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png';
const ORANGE_BAR = 'E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png';

const SCRATCH = 'C:/Users/dochu/.gemini/antigravity/brain/f7a33b9b-84c4-4ba7-8c5b-01ee20d26a5f/scratch/a1_1216';
const OUT_DIR = `${SCRATCH}/generated_1216`;
fs.mkdirSync(OUT_DIR, { recursive: true });

// Exact IDs from CapCut draft "1216"
const DRAFT_ID = '62F677B6-19C3-4d63-8568-DE281166F064';
const DRAFT_CONTENT_ID = '32CEB3C6-5C36-4c21-BC44-0CEAC3B5FDB2';
const DRAFT_NAME = '1216';
const DRAFT_FOLD_PATH = `C:/Users/dochu/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft/${DRAFT_NAME}`;
const ORIG_LOCAL_MAT_ID = '007e3897-7374-4b87-9710-7726da328311';
const ORIG_TM_CREATE = 1797439132506182;

// Verified fonts on disk
function reqFont(name) {
  const p = `C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/${name}`;
  if (!fs.existsSync(p)) throw new Error(`Missing font: ${p}`);
  return p;
}
const FONT_BEBAS = reqFont('UTM Bebas.ttf');
const FONT_BIG_SHOULDERS = reqFont('Big Shoulders ExtraBold Viet Hoa.otf');

// Verified locally cached CapCut effects
const ANIMS = {
  zoomDown: {
    name: 'Thu nhỏ 2',
    id: '7054480742507614722',
    resource_id: '7054480742507614722',
    third_resource_id: '7054480742507614722',
    duration: 266667,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7054480742507614722/d57145a34871f239c1512d7c748e3131',
  },
  popIn: {
    name: 'Pop vào',
    id: '7646374105163287828',
    resource_id: '7646374105163287828',
    third_resource_id: '0',
    duration: 233333,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7646374105163287828/623f1b5e6ad1ccf4d5b0cc963646986d',
  },
  lightBounce: {
    name: 'Nhảy nhẹ',
    id: '7563492361758690577',
    resource_id: '7563492361758690577',
    third_resource_id: '0',
    duration: 433333,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/7563492361758690577/de0c512c1d5b2b33eacdb1761686af35',
  },
  slideUp: {
    name: 'Trượt lên',
    id: '6763470111253729803',
    resource_id: '6763470111253729803',
    third_resource_id: '6763470111253729803',
    duration: 400000,
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6763470111253729803/7369b47c2bd5267948b0422f69f686c0',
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
  ketHop: {
    name: 'Kết hợp',
    effect_id: '6724845717472416269',
    resource_id: '6724845717472416269',
    third_resource_id: '6724845717472416269',
    category_id: '100000',
    path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724845717472416269/7b53f4c008c4c684fccf8c7d4d46cc92',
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
    durUs: 1000000,
  },
};

for (const obj of [...Object.values(ANIMS), ...Object.values(TRANS), ...Object.values(SFX)]) {
  if (!fs.existsSync(obj.path)) throw new Error(`Missing cached CapCut asset: ${obj.path}`);
}

// Deterministic UUIDs (fresh seed label)
const SEED = 'capcut-1216-do-ni-ban-tay-porcelain-burgundy-v1';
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
// 1. EXACT TIMELINE PLAN (30fps frame-indexed, 1:1 with source MP4 audio!)
// =========================================================================
// f0..f3 (0..100,000 us): Official 5-layer HuyK Thumbnail (frames 0..2; HuyK enters cleanly at f3!)
// f3..f972 (100,000..32,400,000 us): Continuous Body (969 frames, exact 0ms lip-sync!)
// f972..f1039 (32,400,000..34,633,333 us): Official HuyK Outro (E:/Outtro/0716 (1).mov)
const THUMB_FRAMES = 3;
const THUMB_DUR_US = fToUs(THUMB_FRAMES); // 100000
const CTA_START_FRAME = 872;
const BODY_END_FRAME = 972;
const BODY_END_US = fToUs(BODY_END_FRAME); // 32400000

const SEGMENTS = [
  { idx: 1, cm: '6,2', ni: '50', f0: 3,   f1: 104, cmOn: 36,  niOn: 86,  clip: 'b01_ni50_palm.mp4',        transOut: true  },
  { idx: 2, cm: '6,6', ni: '52', f0: 104, f1: 213, cmOn: 141, niOn: 186, clip: 'b02_ni52_dainty.mp4',      transOut: false },
  { idx: 3, cm: '7,2', ni: '54', f0: 213, f1: 325, cmOn: 251, niOn: 295, clip: 'b03_ni54_slim.mp4',        transOut: true  },
  { idx: 4, cm: '7,6', ni: '56', f0: 325, f1: 438, cmOn: 361, niOn: 411, clip: 'b04_ni56_bangle_live.mp4', transOut: false },
  { idx: 5, cm: '8,0', ni: '58', f0: 438, f1: 546, cmOn: 475, niOn: 518, clip: 'b05_ni58_stack.mp4',       transOut: true  },
  { idx: 6, cm: '8,4', ni: '60', f0: 546, f1: 650, cmOn: 582, niOn: 624, clip: 'b06_ni60_jade.mp4',        transOut: false },
  { idx: 7, cm: '8,8', ni: '62', f0: 650, f1: 759, cmOn: 688, niOn: 733, clip: 'b07_ni62_pedestal.mp4',    transOut: true  },
  { idx: 8, cm: '9,2', ni: '64', f0: 759, f1: 872, cmOn: 796, niOn: 843, clip: 'b08_ni64_cuff.mp4',        transOut: false },
];

// Progressive CTA table states synced to exact original CTA row frames (cta_strip.jpg!)
const CTA_STATES = [
  { file: 'cta_s0.png', f0: 872, f1: 878 },
  { file: 'cta_s1.png', f0: 878, f1: 880 },
  { file: 'cta_s2.png', f0: 880, f1: 884 },
  { file: 'cta_s3.png', f0: 884, f1: 888 },
  { file: 'cta_s4.png', f0: 888, f1: 892 },
  { file: 'cta_s5.png', f0: 892, f1: 896 },
  { file: 'cta_s6.png', f0: 896, f1: 898 },
  { file: 'cta_s7.png', f0: 898, f1: 902 },
  { file: 'cta_s8.png', f0: 902, f1: 972 },
];

// Clean single-line native CapCut subtitles (strictly ASCII punctuation — zero UTM .notdef!)
const SUBTITLES = [
  { f0: 3,   f1: 103, text: 'CHIỀU RỘNG LÒNG BÀN TAY 6,2 CM, ĐEO VÒNG NI 50.' },
  { f0: 105, f1: 212, text: 'CHIỀU RỘNG LÒNG BÀN TAY 6,6 CM, ĐEO VÒNG NI 52.' },
  { f0: 214, f1: 324, text: 'CHIỀU RỘNG LÒNG BÀN TAY 7,2 CM, ĐEO VÒNG NI 54.' },
  { f0: 326, f1: 437, text: 'CHIỀU RỘNG LÒNG BÀN TAY 7,6 CM, ĐEO VÒNG NI 56.' },
  { f0: 439, f1: 545, text: 'CHIỀU RỘNG LÒNG BÀN TAY 8,0 CM, ĐEO VÒNG NI 58.' },
  { f0: 547, f1: 649, text: 'CHIỀU RỘNG LÒNG BÀN TAY 8,4 CM, ĐEO VÒNG NI 60.' },
  { f0: 651, f1: 758, text: 'CHIỀU RỘNG LÒNG BÀN TAY 8,8 CM, ĐEO VÒNG NI 62.' },
  { f0: 760, f1: 871, text: 'CHIỀU RỘNG LÒNG BÀN TAY 9,2 CM, ĐEO VÒNG NI 64.' },
  { f0: 873, f1: 923, text: 'HÃY LƯU VIDEO NÀY LẠI,' },
  { f0: 924, f1: 970, text: 'ĐẢM BẢO BẠN SẼ CÓ LÚC DÙNG ĐẾN.' },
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
    id,
    unique_id: md5Hex(`${info.path}:${info.type}:${info.width}x${info.height}:${id}`),
    type: info.type, duration: isPhoto ? 10800000000 : info.durUs,
    path: info.path, media_path: '', local_id: '',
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

function makeVideoSeg(o) {
  const segId = o.segId || nextUuid();
  const refs = addVideoHelpers(o.speed ?? 1.0);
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
  // Strict UTM .notdef guard
  if (/[—–·•…]/.test(o.text)) throw new Error(`Forbidden Unicode glyph in native CapCut text: "${o.text}"`);
  const id = nextUuid();
  const animId = nextUuid();
  const isSub = o.kind === 'subtitle';
  const styleEntry = {
    fill: { content: { render_type: 'solid', solid: { color: hexToRgb(o.colorHex) } } },
    font: { path: o.fontPath, id: '' },
    size: o.fontSize, useLetterColor: true, range: [0, o.text.length],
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
    global_alpha: 1.0, combo_info: { text_templates: [] },
    caption_template_info: { resource_id: '', third_resource_id: '', resource_name: '', category_id: '', category_name: '', effect_id: '', request_id: '', path: '', is_new: false, source_platform: 0 },
    layer_weight: 1, letter_spacing: o.letterSpacing ?? 0.0,
    text_curve: null, text_loop_on_path: false, offset_on_path: 0.0, enable_path_typesetting: false,
    text_exceeds_path_process_type: 0, text_typesetting_paths: null, text_typesetting_paths_file: '',
    text_typesetting_path_index: 0, line_spacing: o.lineSpacing ?? 0.02,
    has_shadow: useShadow, shadow_color: useShadow ? '#000000' : '',
    shadow_alpha: useShadow ? 0.42 : 0.9, shadow_smoothing: useShadow ? 0.5 : 0.45,
    shadow_distance: useShadow ? 4.0 : 5.0,
    shadow_point: { x: 0.6363961030678928, y: -0.6363961030678928 }, shadow_angle: -45.0,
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
const huykInfo = probeMedia(HUYK_MAIN);
const huykLocalId = registerMeta(huykInfo);
const outroInfo = probeMedia(OUTRO_MOV);
const outroLocalId = registerMeta(outroInfo);

const tracks = [];
let trackIdx = 0;

// --- TRACK 0 (Main Track): Thumb BG + Continuous HuyK Portrait + Official Outro ---
const t0Segs = [];
const tBg = addMedia(`${THUMB_DIR}/thumb_bg_seamless.jpg`);
t0Segs.push(makeVideoSeg({
  materialId: tBg.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
  tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, renderIndex: 0, trackRenderIndex: 0, desc: 'thumb_bg',
}));

// HuyK positioned inside Roman Arch (x=532..912, cx=722, y=1138..1532, cy=1335)
// huyk_main.mp4 is 388x392 (wider than 9:16 -> CapCut aspect-fits to width 1080, height 1091.13 at scale=1.0)
// scale = 396/1080 = 0.366667 -> displayed 396x400 (+8px horizontal overscan -> full hair, mouth & chin visible!)
// Center px=722 -> tx=+0.337037; center py=1335 -> ty=1-1335/960=-0.390625
const bodyDurUs = BODY_END_US - THUMB_DUR_US; // 32,300,000 us (969 frames)
if (Math.abs(huykInfo.durUs - bodyDurUs) > 40000) {
  throw new Error(`huyk_main dur mismatch: ${huykInfo.durUs} vs ${bodyDurUs}`);
}
const outroTransId = addTransition('keoVao', 466666);
t0Segs.push(makeVideoSeg({
  materialId: addVideoMat(huykInfo, huykLocalId),
  srcStartUs: 0, srcDurUs: Math.min(bodyDurUs, huykInfo.durUs),
  tgtStartUs: THUMB_DUR_US, tgtDurUs: bodyDurUs,
  scale: 0.366667, tx: 0.337037, ty: -0.390625,
  volume: 0.0, renderIndex: 0, trackRenderIndex: 0, transId: outroTransId,
  desc: 'huyk_main_arch_portrait',
}));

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

// --- TRACK 1 (Upper Cinema B-Roll Window + Thumb Hero Layer 2 RGBA) ---
const t1Segs = [];
{
  const heroRgba = addMedia(`${THUMB_DIR}/thumb_hero_bangle_rgba.png`);
  t1Segs.push(makeVideoSeg({
    materialId: heroRgba.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, scale: 1.0, tx: 0.0, ty: 0.0,
    renderIndex: 1, trackRenderIndex: trackIdx, desc: 'thumb_hero_bangle_rgba',
  }));
}
// B-roll clips are 1000x400 -> at scale=1.0 CapCut aspect-fits width 1080 (height 432)
// scale = 0.94 -> 1015x406 (slight overscan over 1000x400 hole -> zero 1px edge gap!)
// Hole center px=540 (tx=0.0), py=608 (ty=1-608/960=+0.366667)
const usedBroll = new Set();
for (const seg of SEGMENTS) {
  const fp = `${BROLL_DIR}/${seg.clip}`;
  if (usedBroll.has(fp)) throw new Error(`Duplicate B-roll clip: ${fp}`);
  usedBroll.add(fp);
  const { info, matId } = addMedia(fp);
  const stUs = fToUs(seg.f0), enUs = fToUs(seg.f1), durUs = enUs - stUs;
  if (durUs - info.durUs > 35000) throw new Error(`B-roll too short: ${seg.clip} need ${durUs} > ${info.durUs}`);
  const transId = seg.transOut ? addTransition('ketHop', 266667) : null;
  t1Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: Math.min(durUs, info.durUs),
    tgtStartUs: stUs, tgtDurUs: durUs,
    scale: 0.94, tx: 0.0, ty: 0.366667, volume: 0.0,
    renderIndex: 1, trackRenderIndex: trackIdx, transId,
    desc: `broll_0${seg.idx}_ni${seg.ni}`,
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t1Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 2 (Porcelain Silk Stage Mat with evenodd Cutouts + Thumb HuyK Cutout Layer 3) ---
const t2Segs = [];
{
  const cut = addMedia(HUYK_CUTOUT);
  // 843x1500 is 9:16-exact (0.562 -> fits full height 1920 at scale=1.0). scale=0.77, tx=0.06, ty=-0.25 matches draft_cover!
  t2Segs.push(makeVideoSeg({
    materialId: cut.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US, scale: 0.77, tx: 0.06, ty: -0.25,
    renderIndex: 2, trackRenderIndex: trackIdx, desc: 'thumb_huyk_cutout',
  }));
}
{
  const mainMat = addMedia(`${GFX_DIR}/frame_stage_main.png`, true);
  const ctaMat = addMedia(`${GFX_DIR}/frame_stage_cta.png`, true);
  const ctaUs = fToUs(CTA_START_FRAME);
  t2Segs.push(makeVideoSeg({
    materialId: mainMat.matId, srcStartUs: 0, srcDurUs: ctaUs - THUMB_DUR_US,
    tgtStartUs: THUMB_DUR_US, tgtDurUs: ctaUs - THUMB_DUR_US,
    renderIndex: 2, trackRenderIndex: trackIdx, desc: 'frame_stage_main',
  }));
  t2Segs.push(makeVideoSeg({
    materialId: ctaMat.matId, srcStartUs: 0, srcDurUs: BODY_END_US - ctaUs,
    tgtStartUs: ctaUs, tgtDurUs: BODY_END_US - ctaUs,
    renderIndex: 2, trackRenderIndex: trackIdx, desc: 'frame_stage_cta',
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t2Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 3 (Horizontal 8-Size Caliper Ruler Bar + Thumb Orange Sidebar Layer 4) ---
const t3Segs = [];
{
  const bar = addMedia(ORANGE_BAR);
  t3Segs.push(makeVideoSeg({
    materialId: bar.matId, srcStartUs: 0, srcDurUs: THUMB_DUR_US,
    tgtStartUs: 0, tgtDurUs: THUMB_DUR_US,
    renderIndex: 3, trackRenderIndex: trackIdx, desc: 'thumb_orange_sidebar',
  }));
}
for (const seg of SEGMENTS) {
  const { matId } = addMedia(`${GFX_DIR}/ruler_0${seg.idx}_${seg.ni}.png`, true);
  const stUs = fToUs(seg.f0), durUs = fToUs(seg.f1) - stUs;
  t3Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs,
    tgtStartUs: stUs, tgtDurUs: durUs,
    renderIndex: 3, trackRenderIndex: trackIdx, desc: `ruler_0${seg.idx}_${seg.ni}`,
  }));
}
{
  const { matId } = addMedia(`${GFX_DIR}/ruler_cta.png`, true);
  const stUs = fToUs(CTA_START_FRAME), durUs = BODY_END_US - stUs;
  t3Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs,
    tgtStartUs: stUs, tgtDurUs: durUs,
    renderIndex: 3, trackRenderIndex: trackIdx, desc: 'ruler_cta',
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t3Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 4 (Atelier Conversion Card s0/s1/s2 + Progressive CTA Summary Table cta_s0..s8) ---
const t4Segs = [];
for (const seg of SEGMENTS) {
  const phases = [
    ['conv_s0.png', seg.f0, seg.cmOn],
    ['conv_s1.png', seg.cmOn, seg.niOn],
    ['conv_s2.png', seg.niOn, seg.f1],
  ];
  for (const [fn, a, b] of phases) {
    const { matId } = addMedia(`${GFX_DIR}/${fn}`, true);
    const stUs = fToUs(a), durUs = fToUs(b) - stUs;
    if (durUs <= 0) continue;
    t4Segs.push(makeVideoSeg({
      materialId: matId, srcStartUs: 0, srcDurUs: durUs,
      tgtStartUs: stUs, tgtDurUs: durUs,
      renderIndex: 4, trackRenderIndex: trackIdx, desc: `${path.basename(fn, '.png')}_ni${seg.ni}`,
    }));
  }
}
for (const cs of CTA_STATES) {
  const { matId } = addMedia(`${GFX_DIR}/${cs.file}`, true);
  const stUs = fToUs(cs.f0), durUs = fToUs(cs.f1) - stUs;
  t4Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs,
    tgtStartUs: stUs, tgtDurUs: durUs,
    renderIndex: 4, trackRenderIndex: trackIdx, desc: path.basename(cs.file, '.png'),
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t4Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TRACK 5 (Lower-Left Fit-Guide & Spec Cards spec_01..spec_08) ---
const t5Segs = [];
for (const seg of SEGMENTS) {
  const { matId } = addMedia(`${GFX_DIR}/spec_0${seg.idx}_${seg.ni}.png`, true);
  const stUs = fToUs(seg.f0), durUs = fToUs(seg.f1) - stUs;
  t5Segs.push(makeVideoSeg({
    materialId: matId, srcStartUs: 0, srcDurUs: durUs,
    tgtStartUs: stUs, tgtDurUs: durUs,
    renderIndex: 5, trackRenderIndex: trackIdx, desc: `spec_0${seg.idx}_${seg.ni}`,
  }));
}
tracks.push({ id: nextUuid(), type: 'video', segments: t5Segs, flag: 2, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACK A: Thumb Layer 5 Neon Green Title (f0..f3) ---
{
  const { matId, animId } = addTextMat({
    kind: 'text', text: 'ĐO BÀN TAY\nBIẾT NI VÒNG!', colorHex: '#00FF18',
    fontSize: 14.5, fontPath: FONT_BEBAS, borderWidth: 0.11, hasShadow: false,
    lineSpacing: 0.02, lineMaxWidth: 0.78,
  });
  tracks.push({
    id: nextUuid(), type: 'text',
    segments: [makeTextSeg({
      matId, animId, startUs: 0, durUs: THUMB_DUR_US, tx: 0.145, ty: -0.345,
      renderIndex: 14000, trackRenderIndex: trackIdx, desc: 'thumb_title',
    })],
    flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
  });
  trackIdx++;
}

// --- TEXT TRACK B: 10 Clean Single-Line Native Editable Subtitles (UTM Bebas 4.8pt) ---
// Centered inside bottom pill x=40..932 (cx=486 -> tx=-0.100, cy=1593 -> ty=-0.6594)
const subSegs = [];
for (let i = 0; i < SUBTITLES.length; i++) {
  const sub = SUBTITLES[i];
  const stUs = fToUs(sub.f0), durUs = fToUs(sub.f1) - stUs;
  const { matId, animId } = addTextMat({
    kind: 'subtitle', text: sub.text, colorHex: '#FFFFFF',
    fontSize: 4.8, fontPath: FONT_BEBAS, borderWidth: 0.09, hasShadow: false,
    lineSpacing: 0.02, lineMaxWidth: 0.78,
  });
  subSegs.push(makeTextSeg({
    matId, animId, startUs: stUs, durUs, tx: -0.100, ty: -0.6594,
    renderIndex: 14001, trackRenderIndex: trackIdx, desc: `sub_${i + 1}`,
  }));
}
tracks.push({ id: nextUuid(), type: 'text', segments: subSegs, flag: 1, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACK C: Native Animated "X,X CM" (Big Shoulders ExtraBold, Thu nhỏ 2) ---
// Zone 2 center: px=472 -> tx=-0.1259, py=978 -> ty=-0.0188
const cmSegs = [];
for (const seg of SEGMENTS) {
  const stUs = fToUs(seg.cmOn), durUs = fToUs(seg.f1) - stUs;
  const { matId, animId } = addTextMat({
    kind: 'text', text: `${seg.cm} CM`, colorHex: '#241714',
    fontSize: 14.2, fontPath: FONT_BIG_SHOULDERS, borderWidth: 0.0, hasShadow: false,
    letterSpacing: 0.03, lineMaxWidth: 0.34, animKey: 'zoomDown', durUs,
  });
  cmSegs.push(makeTextSeg({
    matId, animId, startUs: stUs, durUs, tx: -0.1259, ty: -0.0188,
    renderIndex: 14002, trackRenderIndex: trackIdx, desc: `cm_${seg.ni}`,
  }));
}
tracks.push({ id: nextUuid(), type: 'text', segments: cmSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- TEXT TRACK D: Native Animated "NI XX" (Pop vào) + CTA "LƯU NGAY!" (Nhảy nhẹ) ---
// Zone 3 center: px=807 -> tx=+0.4944, py=980 -> ty=-0.0208
const niSegs = [];
for (const seg of SEGMENTS) {
  const stUs = fToUs(seg.niOn), durUs = fToUs(seg.f1) - stUs;
  const { matId, animId } = addTextMat({
    kind: 'text', text: `NI ${seg.ni}`, colorHex: '#FAF0DA',
    fontSize: 14.2, fontPath: FONT_BIG_SHOULDERS, borderWidth: 0.0, hasShadow: true,
    letterSpacing: 0.03, lineMaxWidth: 0.28, animKey: 'popIn', durUs,
  });
  niSegs.push(makeTextSeg({
    matId, animId, startUs: stUs, durUs, tx: 0.4944, ty: -0.0208,
    renderIndex: 14003, trackRenderIndex: trackIdx, desc: `ni_${seg.ni}`,
  }));
}
// CTA "LƯU NGAY!" inside Left Burgundy Bookmark Card (x=40..500, cx=270 -> tx=-0.500, py=1346 -> ty=-0.4021)
{
  const stUs = fToUs(878), durUs = BODY_END_US - stUs;
  const { matId, animId } = addTextMat({
    kind: 'text', text: 'LƯU NGAY!', colorHex: '#FFFFFF',
    fontSize: 12.2, fontPath: FONT_BIG_SHOULDERS, borderWidth: 0.0, hasShadow: true,
    letterSpacing: 0.04, lineMaxWidth: 0.42, animKey: 'lightBounce', durUs,
  });
  niSegs.push(makeTextSeg({
    matId, animId, startUs: stUs, durUs, tx: -0.500, ty: -0.4083,
    renderIndex: 14003, trackRenderIndex: trackIdx, desc: 'cta_luu_ngay',
  }));
}
tracks.push({ id: nextUuid(), type: 'text', segments: niSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });
trackIdx++;

// --- AUDIO TRACK 1: Continuous Original Voice+BGM (f3..f972, volume 0.95 -> peak <= -0.8 dB) ---
tracks.push({
  id: nextUuid(), type: 'audio',
  segments: [addAudioSeg({
    type: 'video_original_sound', name: origInfo.name, path: origInfo.path,
    durUs: origInfo.durUs, localMatId: origLocalId, categoryName: 'local',
    srcStartUs: THUMB_DUR_US, srcDurUs: bodyDurUs,
    tgtStartUs: THUMB_DUR_US, tgtDurUs: bodyDurUs,
    volume: 0.95, trackRenderIndex: trackIdx, desc: 'orig_voice_bgm_continuous',
  })],
  flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '',
});
trackIdx++;

// --- AUDIO TRACK 2: Subtle Cached SFX (Bell on CTA reveal, Whoosh on Official Outro) ---
const sfxSegs = [
  addAudioSeg({
    type: 'sound', name: SFX.bell.name, path: SFX.bell.path, durUs: SFX.bell.durUs,
    effectId: SFX.bell.effect_id, resourceId: SFX.bell.effect_id, categoryName: 'sound', categoryId: 'sound',
    sourcePlatform: 1, srcStartUs: 0, srcDurUs: SFX.bell.durUs,
    tgtStartUs: fToUs(CTA_START_FRAME), tgtDurUs: SFX.bell.durUs,
    volume: 0.11, trackRenderIndex: trackIdx, desc: 'sfx_cta_bell',
  }),
  addAudioSeg({
    type: 'sound', name: SFX.whoosh.name, path: SFX.whoosh.path, durUs: SFX.whoosh.durUs,
    effectId: SFX.whoosh.effect_id, resourceId: SFX.whoosh.effect_id, categoryName: 'sound', categoryId: 'sound',
    sourcePlatform: 1, srcStartUs: 0, srcDurUs: SFX.whoosh.durUs,
    tgtStartUs: BODY_END_US - 233333, tgtDurUs: SFX.whoosh.durUs,
    volume: 0.22, trackRenderIndex: trackIdx, desc: 'sfx_outro_whoosh',
  }),
];
tracks.push({ id: nextUuid(), type: 'audio', segments: sfxSegs, flag: 0, attribute: 0, name: '', is_default_name: true, track_color_tag: '' });

// =========================================================================
// 4. ASSEMBLE DRAFT CONTENT, META, VIRTUAL STORE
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
  draft_segment_extra_info: [],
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
  if (/[—–·•…]/.test(parsed.text)) throw new Error(`Forbidden glyph in text: ${parsed.text}`);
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
  style: 'Blush Porcelain & Royal Burgundy — Cartier Atelier Lookbook',
  total_dur_sec: +(TOTAL_DUR_US / 1e6).toFixed(3),
  total_dur_us: TOTAL_DUR_US,
  track_count: tracks.length,
  track0_segments: t0Segs.length,
  unique_broll_clips: usedBroll.size,
  subtitles: subSegs.length,
  cm_labels: cmSegs.length,
  ni_labels_and_cta: niSegs.length,
  transitions: materials.transitions.length,
  sfx: sfxSegs.length,
  meta_items: metaItems.length,
  materials_bytes: totalMaterialsBytes,
  draft_content_bytes: Buffer.byteLength(dcStr, 'utf8'),
};
fs.writeFileSync(`${OUT_DIR}/summary.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
