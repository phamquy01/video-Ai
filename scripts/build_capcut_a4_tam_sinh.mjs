import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// CapCut v9.9.0 draft generator + validator for A4 "2 - lắc tay tam sinh"
const DRAFT_DIR = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft/2 - l\u1eafc tay tam sinh';
const DRAFT_ROOT = 'C:\\Users\\dochu\\AppData\\Local\\CapCut\\User Data\\Projects\\com.lveditor.draft';
const DRAFT_META_ID = '8027A245-AEDF-4211-9B2D-C36B69031C6C';
const DRAFT_CONTENT_ID = '711DB403-056A-4858-913E-B50C671F5533';
const DRAFT_NAME = '2 - l\u1eafc tay tam sinh';

const OUT_DIR = 'd:/video AI/huyk-vien-chi-bao/assets/a4-lac-tay-tam-sinh/generated';
const CHUNK_DIR = path.join(OUT_DIR, 'chunks');
fs.mkdirSync(CHUNK_DIR, { recursive: true });

// Paths using \uXXXX escapes so encoding never corrupts on Windows
const PROD_ROOT = 'E:/S\u1ea3n Ph\u1ea9m/L\u1eafc tay tam sinh tam th\u1ebf';
const D_ROOT = 'D:/K4/T12/2/A4 - l\u1eafc tay tam sinh tam th\u1ebf';
const WORKSPACE_ROOT = 'd:/video AI/huyk-vien-chi-bao/assets/a4-lac-tay-tam-sinh';

const S01_PATH = `${PROD_ROOT}/#\u4e09\u516b\u5973\u795e\u8282 \u4e00\u5b9a\u8981\u7ed9\u8001\u5a46\u4e70\u7684\u4e00\u6b3e\u4e09\u751f\u4e09\u4e16\u624b\u94fe#\u65f6\u5c1a\u9970\u54c1 #\u624b\u94fe #\u9996\u9970\u5206\u4eab #\u521d\u5f71\u9970\u54c1.mp4`;
const S02_PATH = `${PROD_ROOT}/#\u6211\u8981\u4e0a\u70ed\u95e8 \u8f6c \u8fd0\u73e0#\u4e09\u751f\u4e09\u4e16\u94f6\u624b\u94fe #\u8db3\u94f6\u624b\u94fe #520\u793c\u7269 \u9001\u8001\u5a46\u5973\u53cb#\u65f6\u5c1a\u9970\u54c1 @DOU+\u5c0f\u52a9\u624b @\u5de8\u91cf\u5343\u5ddd.mp4`;
const VO_PATH = `${D_ROOT}/L\u1eafc tay tam sinh tam th\u1ebf #k203 #ML000963 #a4 #C #Bacnu.mp4`;
const THUMB_BG_PATH = `${WORKSPACE_ROOT}/thumb_tam_sinh.jpg`;
const HUYK_CUTOUT_PATH = 'E:/\u1ea2nh THUM OK/ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png';
const ORANGE_BAR_PATH = 'E:/\u1ea2nh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png';
const OUTRO_PATH = 'E:/Outtro/0716 (1).mov';
const SFX1_CACHE_PATH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/3f571711043595f7100c74eb6c88ab39.mp3';
const SFX1_BEAT_PATH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/f555cb7b4047f30baa09685487f79912.beat';
const SFX2_AAC_PATH = 'E:/Stock huyk/xem \u0111i\u1ec7n tho\u1ea1i/JianyingPro Presets/Combination/Resources/4a631359eb9d678e41b8811d3d587d81.aac';
const MASK_EFFECT_PATH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/1068046536/4c6a0ef5de6a844342d40330e00c59eb';
const TRANSITION_EFFECT_PATH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32';
const FONT_UTM_BEBAS = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf';

// CapCut UUID helpers (mixed-case variant matching CapCut Desktop)
const usedUuids = new Set();
function nextCapCutUuid() {
  let id;
  do {
    const raw = crypto.randomUUID().toUpperCase().split('-');
    // Match CapCut's 3rd group lowercase version prefix (4xxx)
    raw[2] = raw[2].toLowerCase();
    id = raw.join('-');
  } while (usedUuids.has(id));
  usedUuids.add(id);
  return id;
}

function md5Hex(str) {
  return crypto.createHash('md5').update(str).digest('hex');
}

// Media catalog: probed durations (us) and display dimensions (portrait rot=-90 resolved to 1080x1920 / 2160x3840)
const MEDIA = {
  VO:        { path: VO_PATH, dur: 29500000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: '6fa3e0a6-bc36-4f0c-aca6-0da1528b9108', uniqueId: 'eea815f7cc5d57fa6fd02089e299452f' },
  L12:       { path: `${D_ROOT}/260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_12.mp4`, dur: 69566000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: '377f696b-e87a-4525-aae7-87c2bedb0472' },
  L13:       { path: `${D_ROOT}/260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_13.mp4`, dur: 68933000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: 'c076fe95-3cd4-4706-af2f-2eaf18d20ad3' },
  L14:       { path: `${D_ROOT}/260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_14.mp4`, dur: 57200000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: 'dcf469d3-4982-48d6-a027-cb2a72df84a6' },
  C0043:     { path: `${PROD_ROOT}/C0043.MP4`, dur: 419919000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8918:     { path: `${PROD_ROOT}/C8918.MP4`, dur: 133133000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8919:     { path: `${PROD_ROOT}/C8919.MP4`, dur: 89089000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8920:     { path: `${PROD_ROOT}/C8920.MP4`, dur: 22522000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8921:     { path: `${PROD_ROOT}/C8921.MP4`, dur: 56056000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8922:     { path: `${PROD_ROOT}/C8922.MP4`, dur: 34534000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8923:     { path: `${PROD_ROOT}/C8923.MP4`, dur: 14514000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8924:     { path: `${PROD_ROOT}/C8924.MP4`, dur: 17517000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  C8925:     { path: `${PROD_ROOT}/C8925.MP4`, dur: 43043000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  IMG6337:   { path: `${PROD_ROOT}/IMG_6337.MOV`, dur: 13890000, w: 2160, h: 3840, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  IMG6935:   { path: `${PROD_ROOT}/IMG_6935.MOV`, dur: 19843000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  S01:       { path: S01_PATH, dur: 7900000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  S02:       { path: S02_PATH, dur: 9933000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  OUTRO:     { path: OUTRO_PATH, dur: 2251000, w: 1080, h: 1920, type: 'video', hasAudio: true, localId: crypto.randomUUID() },
  THUMB_BG:  { path: THUMB_BG_PATH, dur: 10800000000, w: 1080, h: 1920, type: 'photo', hasAudio: false, localId: crypto.randomUUID() },
  HUYK_PNG:  { path: HUYK_CUTOUT_PATH, dur: 10800000000, w: 843, h: 1500, type: 'photo', hasAudio: false, localId: crypto.randomUUID() },
  ORANGE_BAR:{ path: ORANGE_BAR_PATH, dur: 10800000000, w: 941, h: 1672, type: 'photo', hasAudio: false, localId: crypto.randomUUID() },
};

// Material arrays for draft_content.json
const materials = {
  flowers: [],
  videos: [],
  tail_leaders: [],
  audios: [],
  images: [],
  texts: [],
  effects: [],
  stickers: [],
  canvases: [],
  transitions: [],
  audio_effects: [],
  audio_fades: [],
  beats: [],
  material_animations: [],
  placeholders: [],
  placeholder_infos: [],
  speeds: [],
  common_mask: [],
  chromas: [],
  text_templates: [],
  realtime_denoises: [],
  audio_pannings: [],
  audio_pitch_shifts: [],
  video_trackings: [],
  hsl: [],
  drafts: [],
  color_curves: [],
  hsl_curves: [],
  primary_color_wheels: [],
  log_color_wheels: [],
  video_effects: [],
  ai_text_effects: [],
  ai_generate_holders: [],
  audio_balances: [],
  handwrites: [],
  manual_deformations: [],
  manual_beautys: [],
  plugin_effects: [],
  sound_channel_mappings: [],
  green_screens: [],
  shapes: [],
  material_colors: [],
  digital_humans: [],
  digital_human_model_dressing: [],
  smart_crops: [],
  ai_translates: [],
  audio_track_indexes: [],
  loudnesses: [],
  vocal_beautifys: [],
  vocal_separations: [],
  smart_relights: [],
  time_marks: [],
  multi_language_refs: [],
  video_shadows: [],
  video_strokes: [],
  video_radius: []
};

const segmentExtraInfo = [];

function createVideoMaterial(m) {
  const id = nextCapCutUuid();
  const isPhoto = m.type === 'photo';
  materials.videos.push({
    id,
    unique_id: m.uniqueId || md5Hex(m.path),
    type: m.type,
    duration: m.dur,
    path: m.path,
    media_path: '',
    local_id: '',
    has_audio: m.hasAudio,
    reverse_path: '',
    intensifies_path: '',
    reverse_intensifies_path: '',
    intensifies_audio_path: '',
    cartoon_path: '',
    width: m.w,
    height: m.h,
    category_id: '',
    category_name: 'local',
    material_id: '',
    material_name: path.basename(m.path),
    material_url: '',
    crop: {
      upper_left_x: 0.0, upper_left_y: 0.0,
      upper_right_x: 1.0, upper_right_y: 0.0,
      lower_left_x: 0.0, lower_left_y: 1.0,
      lower_right_x: 1.0, lower_right_y: 1.0
    },
    crop_ratio: 'free',
    audio_fade: null,
    crop_scale: 1.0,
    extra_type_option: isPhoto ? 0 : 9,
    stable: { stable_level: 0, matrix_path: '', time_range: { start: 0, duration: 0 } },
    matting: {
      flag: 0, path: '', interactiveTime: [], has_use_quick_brush: false, strokes: [],
      has_use_quick_eraser: false, expansion: 0, feather: 0, reverse: false,
      custom_matting_id: '', enable_matting_stroke: false, is_clould: false,
      mask_video_path: '', cloud_product_fps: 0.0, usage: ''
    },
    source: 0,
    source_platform: 0,
    formula_id: '',
    check_flag: 62978047,
    video_algorithm: {
      algorithms: [], time_range: null, path: '', gameplay_configs: [],
      ai_in_painting_config: [], complement_frame_config: null, motion_blur_config: null,
      deflicker: null, noise_reduction: null, quality_enhance: null, super_resolution: null,
      ai_background_configs: [], smart_complement_frame: null, aigc_generate: null,
      aigc_generate_list: [], mouth_shape_driver: null, ai_expression_driven: null,
      ai_motion_driven: null, image_interpretation: null,
      story_video_modify_video_config: { task_id: '', is_overwrite_last_video: false, tracker_task_id: '', generate_id: '', generate_card_id: '' },
      skip_algorithm_index: []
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
    local_material_id: isPhoto ? '' : m.localId,
    origin_material_id: '',
    request_id: '',
    has_sound_separated: isPhoto ? false : m.hasAudio,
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
    video_mask_stroke: { resource_id: '', path: '', type: '', color: '', size: 0.0, alpha: 0.0, distance: 0.0, texture: 0.0, horizontal_shift: 0.0, vertical_shift: 0.0 },
    video_mask_shadow: { resource_id: '', path: '', color: '', alpha: 0.0, blur: 0.0, distance: 0.0, angle: 0.0 },
    pre_applied_vip_materials: [],
    workflow_node_id: ''
  });
  return id;
}

function addVideoHelpers({ maskCfg = null, transitionKeoVao = false } = {}) {
  const speedId = nextCapCutUuid();
  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });

  const placeholderId = nextCapCutUuid();
  materials.placeholder_infos.push({ id: placeholderId, type: 'placeholder_info', meta_type: 'none', res_path: '', res_text: '', error_path: '', error_text: '' });

  const canvasId = nextCapCutUuid();
  materials.canvases.push({ id: canvasId, type: 'canvas_color', color: '', blur: 0.0, image: '', album_image: '', image_id: '', image_name: '', source_platform: 0, team_id: '' });

  const soundMapId = nextCapCutUuid();
  materials.sound_channel_mappings.push({ id: soundMapId, type: 'none', audio_channel_mapping: 0, is_config_open: false });

  const colorId = nextCapCutUuid();
  materials.material_colors.push({ id: colorId, is_color_clip: false, is_gradient: false, solid_color: '', gradient_colors: [], gradient_percents: [], gradient_angle: 90.0, width: 0.0, height: 0.0 });

  const loudnessId = nextCapCutUuid();
  materials.loudnesses.push({ id: loudnessId, enable: false, time_range: null, file_id: '', target_loudness: 0.0, loudness_param: null });

  const vocalSepId = nextCapCutUuid();
  materials.vocal_separations.push({ id: vocalSepId, type: 'vocal_separation', choice: 0, removed_sounds: [], time_range: null, production_path: '', final_algorithm: '', enter_from: '' });

  const refs = [speedId, placeholderId, canvasId, soundMapId, colorId, loudnessId, vocalSepId];

  if (maskCfg) {
    const maskId = nextCapCutUuid();
    materials.common_mask.push({
      id: maskId,
      type: 'mask',
      category: 'video',
      category_name: '',
      category_id: '',
      panel: '',
      is_old_version: false,
      resource_id: '7374020197990011409',
      constant_material_id: nextCapCutUuid(),
      name: 'T\u00e1ch',
      resource_type: 'line',
      path: MASK_EFFECT_PATH,
      position_info: '',
      config: {
        width: 0.5,
        height: 0.0,
        centerX: 0.023946670792564084,
        centerY: maskCfg.centerY,
        rotation: 0.0,
        feather: maskCfg.feather,
        expansion: 0.0,
        roundCorner: 0.0,
        invert: false,
        aspectRatio: 1.0
      },
      text_config: {
        content: '', font_name: '', font_path: '', font_resource_id: '',
        font_size: 15.0, bold_width: 0.0, italic_degree: 0, has_underline: false,
        line_gap: 0.0, char_spacing: 0.0, align_type: 15, scale: 1.0
      },
      platform: 'all',
      loader_work_space: '',
      track_segment: '',
      contour_path: null,
      source_platform: 0
    });
    refs.push(maskId);
  }

  if (transitionKeoVao) {
    const trId = nextCapCutUuid();
    materials.transitions.push({
      id: trId,
      type: 'transition',
      name: 'K\u00e9o v\u00e0o',
      effect_id: '6724226861666144779',
      resource_id: '6724226861666144779',
      third_resource_id: '6724226861666144779',
      source_platform: 1,
      sub_type: 0,
      adjust_params: [],
      path: TRANSITION_EFFECT_PATH,
      duration: 466666,
      is_overlap: false,
      platform: 'all',
      category_id: '100000',
      category_name: '',
      request_id: '',
      is_ai_transition: false,
      video_path: '',
      task_id: ''
    });
    refs.push(trId);
  }

  return refs;
}

function makeVideoSegment({
  mediaKey,
  srcStart,
  srcDur,
  tgtStart,
  tgtDur,
  scale = 1.0,
  x = 0.0,
  y = 0.0,
  volume = 0.0,
  trackRenderIndex = 0,
  renderIndex = 0,
  maskCfg = null,
  transitionKeoVao = false
}) {
  const m = MEDIA[mediaKey];
  if (!m) throw new Error(`Unknown mediaKey: ${mediaKey}`);
  const segId = nextCapCutUuid();
  const matId = createVideoMaterial(m);
  const refs = addVideoHelpers({ maskCfg, transitionKeoVao });

  if (maskCfg) {
    segmentExtraInfo.push({ extra_mask_aspect_ratio_locked: false, extra_segmend_id: segId });
  }

  return {
    id: segId,
    source_timerange: { start: srcStart, duration: srcDur },
    target_timerange: { start: tgtStart, duration: tgtDur },
    render_timerange: { start: 0, duration: 0 },
    desc: '',
    state: 0,
    speed: 1.0,
    is_loop: false,
    is_tone_modify: false,
    reverse: false,
    intensifies_audio: false,
    cartoon: false,
    volume,
    last_nonzero_volume: 1.0,
    clip: {
      scale: { x: scale, y: scale },
      rotation: 0.0,
      rotation3d: [],
      transform: { x, y },
      flip: { vertical: false, horizontal: false },
      alpha: 1.0
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: matId,
    extra_material_refs: refs,
    render_index: renderIndex,
    keyframe_refs: [],
    enable_lut: true,
    enable_adjust: true,
    enable_hsl: false,
    visible: true,
    group_id: '',
    enable_color_curves: true,
    enable_hsl_curves: true,
    track_render_index: trackRenderIndex,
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
    responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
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
    lumi_occlusion: null
  };
}

// Compute exact CapCut common_mask centerY for desired canvas top-down seam fraction
function maskCenterY(seamFrac, transformY, scale) {
  return -((2 * seamFrac - (1 - transformY)) / scale);
}

// Track 0: Main Video Track (21 contiguous segments 0..27599999)
const track0Segments = [
  makeVideoSegment({ mediaKey: 'THUMB_BG', srcStart: 0,        srcDur: 66666,   tgtStart: 0,        tgtDur: 66666,   scale: 2.2, x: 0.0, y: -0.60, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'L12',      srcStart: 10500000, srcDur: 2833333, tgtStart: 66666,    tgtDur: 2833333, scale: 1.0, x: 0.0, y: -0.78, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'C8925',    srcStart: 5500000,  srcDur: 933333,  tgtStart: 2899999,  tgtDur: 933333,  volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'C8923',    srcStart: 11500000, srcDur: 1866667, tgtStart: 3833332,  tgtDur: 1866667, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'IMG6337',  srcStart: 6500000,  srcDur: 700000,  tgtStart: 5699999,  tgtDur: 700000,  volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'L13',      srcStart: 13500000, srcDur: 1000000, tgtStart: 6399999,  tgtDur: 1000000, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'S01',      srcStart: 1500000,  srcDur: 966667,  tgtStart: 7399999,  tgtDur: 966667,  volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'S02',      srcStart: 2600000,  srcDur: 1033333, tgtStart: 8366666,  tgtDur: 1033333, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'C8919',    srcStart: 75000000, srcDur: 1000000, tgtStart: 9399999,  tgtDur: 1000000, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'L12',      srcStart: 35500000, srcDur: 1666667, tgtStart: 10399999, tgtDur: 1666667, scale: 1.0, x: 0.0, y: -0.78, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'S01',      srcStart: 2900000,  srcDur: 866666,  tgtStart: 12066666, tgtDur: 866666,  volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'C0043',    srcStart: 209500000,srcDur: 1400000, tgtStart: 12933332, tgtDur: 1400000, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'C8920',    srcStart: 10500000, srcDur: 2866667, tgtStart: 14333332, tgtDur: 2866667, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'L14',      srcStart: 14500000, srcDur: 1766667, tgtStart: 17199999, tgtDur: 1766667, scale: 1.0, x: 0.0, y: -0.52, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'L14',      srcStart: 8500000,  srcDur: 1000000, tgtStart: 18966666, tgtDur: 1000000, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'C8918',    srcStart: 112800000,srcDur: 866666,  tgtStart: 19966666, tgtDur: 866666,  volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'C8924',    srcStart: 14600000, srcDur: 566667,  tgtStart: 20833332, tgtDur: 566667,  volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'L13',      srcStart: 49500000, srcDur: 1400000, tgtStart: 21399999, tgtDur: 1400000, volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'S02',      srcStart: 8900000,  srcDur: 833333,  tgtStart: 22799999, tgtDur: 833333,  volume: 0.0 }),
  makeVideoSegment({ mediaKey: 'IMG6935',  srcStart: 15800000, srcDur: 1733334, tgtStart: 23633332, tgtDur: 1733334, volume: 0.0, transitionKeoVao: true }),
  makeVideoSegment({ mediaKey: 'OUTRO',    srcStart: 0,        srcDur: 2233333, tgtStart: 25366666, tgtDur: 2233333, volume: 1.0 })
];

// Track 1: Masked Top Overlays (Thumb + 3 Split-Screens)
const track1Segments = [
  makeVideoSegment({
    mediaKey: 'S01', srcStart: 1500000, srcDur: 66666, tgtStart: 0, tgtDur: 66666,
    scale: 1.15, x: 0.16, y: 0.50, volume: 0.0, trackRenderIndex: 1, renderIndex: 1,
    maskCfg: { centerY: maskCenterY(0.52, 0.50, 1.15), feather: 0.36 }
  }),
  makeVideoSegment({
    mediaKey: 'C8922', srcStart: 15000000, srcDur: 2833333, tgtStart: 66666, tgtDur: 2833333,
    scale: 1.18, x: 0.0, y: 0.72, volume: 0.0, trackRenderIndex: 1, renderIndex: 1,
    maskCfg: { centerY: maskCenterY(0.46, 0.72, 1.18), feather: 0.24 }
  }),
  makeVideoSegment({
    mediaKey: 'S02', srcStart: 4400000, srcDur: 1666667, tgtStart: 10399999, tgtDur: 1666667,
    scale: 1.0, x: 0.0, y: 0.46, volume: 0.0, trackRenderIndex: 1, renderIndex: 1,
    maskCfg: { centerY: maskCenterY(0.46, 0.46, 1.0), feather: 0.24 }
  }),
  makeVideoSegment({
    mediaKey: 'C8921', srcStart: 46500000, srcDur: 1766667, tgtStart: 17199999, tgtDur: 1766667,
    scale: 1.12, x: 0.0, y: 0.62, volume: 0.0, trackRenderIndex: 1, renderIndex: 1,
    maskCfg: { centerY: maskCenterY(0.46, 0.62, 1.12), feather: 0.24 }
  })
];

// Track 2: HuyK Black-Shirt Cutout (ssp7ftth...)
const track2Segments = [
  makeVideoSegment({
    mediaKey: 'HUYK_PNG', srcStart: 0, srcDur: 66666, tgtStart: 0, tgtDur: 66666,
    scale: 0.75, x: 0.15527950310559002, y: -0.25, volume: 0.0, trackRenderIndex: 2, renderIndex: 2
  })
];

// Track 3: Orange Sidebar Frame (17865959...Photoroom.png) on top of HuyK
const track3Segments = [
  makeVideoSegment({
    mediaKey: 'ORANGE_BAR', srcStart: 0, srcDur: 66666, tgtStart: 0, tgtDur: 66666,
    scale: 1.0, x: 0.0, y: 0.0, volume: 0.0, trackRenderIndex: 3, renderIndex: 3
  })
];

// Track 4: Thumbnail Green Title Text ("lắc tam sinh tam thế")
const titleTextStr = 'l\u1eafc tam sinh tam th\u1ebf'; // length 20
const titleMatId = nextCapCutUuid();
const titleAnimId = nextCapCutUuid();
const titleContentObj = {
  text: titleTextStr,
  styles: [
    {
      fill: { content: { render_type: 'solid', solid: { color: [0, 1, 0.0941176488995552] } } },
      font: { path: FONT_UTM_BEBAS, id: '' },
      strokes: [{ content: { render_type: 'solid', solid: { color: [0, 0, 0] } }, width: 0.0599999986588955, mode: 0 }],
      size: 12.2,
      useLetterColor: true,
      range: [0, titleTextStr.length]
    }
  ]
};
const titleContentJson = JSON.stringify(titleContentObj);

materials.texts.push({
  recognize_task_id: '',
  id: titleMatId,
  name: '',
  recognize_text: '',
  recognize_model: '',
  punc_model: '',
  type: 'text',
  content: titleContentJson,
  base_content: '',
  words: { start_time: [], end_time: [], text: [] },
  current_words: { start_time: [], end_time: [], text: [] },
  global_alpha: 1.0,
  combo_info: { text_templates: [] },
  caption_template_info: { resource_id: '', third_resource_id: '', resource_name: '', category_id: '', category_name: '', effect_id: '', request_id: '', path: '', is_new: false, source_platform: 0 },
  layer_weight: 1,
  letter_spacing: 0.0,
  text_curve: null,
  text_loop_on_path: false,
  offset_on_path: 0.0,
  enable_path_typesetting: false,
  text_exceeds_path_process_type: 0,
  text_typesetting_paths: null,
  text_typesetting_paths_file: '',
  text_typesetting_path_index: 0,
  line_spacing: 0.02,
  has_shadow: false,
  shadow_color: '',
  shadow_alpha: 0.9,
  shadow_smoothing: 0.45,
  shadow_distance: 5.0,
  shadow_point: { x: 0.6363961030678928, y: -0.6363961030678928 },
  shadow_angle: -45.0,
  shadow_thickness_projection_enable: false,
  shadow_thickness_projection_angle: 0.0,
  shadow_thickness_projection_distance: 0.0,
  border_alpha: 1.0,
  border_color: '#000000',
  border_width: 0.08,
  border_mode: 0,
  style_name: '',
  text_color: '#00ff18',
  text_alpha: 1.0,
  font_name: '',
  font_title: 'none',
  font_size: 12.2,
  font_path: FONT_UTM_BEBAS,
  font_id: '',
  font_resource_id: '',
  initial_scale: 1.0,
  font_url: '',
  typesetting: 0,
  alignment: 1,
  line_feed: 1,
  use_effect_default_color: true,
  is_rich_text: false,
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
  check_flag: 15,
  text_size: 30,
  font_category_name: '',
  font_source_platform: 0,
  font_third_resource_id: '',
  font_category_id: '',
  add_type: 0,
  operation_type: 0,
  recognize_type: 0,
  fonts: [],
  background_color: '#000000',
  background_alpha: 1.0,
  background_style: 0,
  background_round_radius: 0.0,
  background_width: 0.14,
  background_height: 0.14,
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
  line_max_width: 0.82,
  oneline_cutoff: false,
  cutoff_postfix: '',
  subtitle_template_original_fontsize: 0.0,
  subtitle_keywords: null,
  inner_padding: -1.0,
  multi_language_current: 'none',
  source_from: '',
  is_lyric_effect: false,
  lyric_group_id: '',
  lyrics_template: { resource_id: '', resource_name: '', panel: '', effect_id: '', path: '', category_id: '', category_name: '', request_id: '' },
  is_batch_replace: false,
  is_words_linear: false,
  ssml_content: '',
  subtitle_keywords_config: null,
  sub_template_id: -1,
  translate_original_text: '',
  adjust_params: []
});

materials.material_animations.push({
  id: titleAnimId,
  type: 'sticker_animation',
  animations: [],
  multi_language_current: 'none'
});

const track4Segments = [
  {
    id: nextCapCutUuid(),
    source_timerange: null,
    target_timerange: { start: 0, duration: 66666 },
    render_timerange: { start: 0, duration: 0 },
    desc: '',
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
      transform: { x: 0.165, y: -0.3645833333333333 },
      flip: { vertical: false, horizontal: false },
      alpha: 1.0
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: titleMatId,
    extra_material_refs: [titleAnimId],
    render_index: 14000,
    keyframe_refs: [],
    enable_lut: false,
    enable_adjust: false,
    enable_hsl: false,
    visible: true,
    group_id: '',
    enable_color_curves: true,
    enable_hsl_curves: true,
    track_render_index: 4,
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
    responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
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
    lumi_occlusion: null
  }
];

function makeAudioSegment({
  audioProps,
  srcStart,
  srcDur,
  tgtStart,
  tgtDur,
  volume = 1.0,
  trackRenderIndex,
  beatCfg = null
}) {
  const segId = nextCapCutUuid();
  const matId = nextCapCutUuid();
  const speedId = nextCapCutUuid();
  const placeholderId = nextCapCutUuid();
  const beatId = nextCapCutUuid();
  const soundMapId = nextCapCutUuid();
  const vocalSepId = nextCapCutUuid();

  materials.audios.push({
    id: matId,
    unique_id: audioProps.unique_id || '',
    type: audioProps.type,
    name: audioProps.name,
    duration: audioProps.duration,
    path: audioProps.path,
    category_name: audioProps.category_name || '',
    wave_points: [],
    music_id: '',
    app_id: audioProps.app_id || 0,
    text_id: '',
    tone_type: '',
    source_platform: 0,
    video_id: audioProps.video_id || '',
    effect_id: audioProps.effect_id || '',
    resource_id: '',
    third_resource_id: '',
    category_id: audioProps.category_id || '',
    intensifies_path: '',
    formula_id: '',
    check_flag: 1,
    team_id: '',
    local_material_id: audioProps.local_material_id || '',
    tone_speaker: '',
    mock_tone_speaker: '',
    tone_effect_id: '',
    tone_effect_name: '',
    tone_platform: '',
    cloned_model_type: '',
    tone_category_id: '',
    tone_category_name: '',
    tone_second_category_id: '',
    tone_second_category_name: '',
    tone_emotion_name_key: '',
    tone_emotion_style: '',
    tone_emotion_role: '',
    tone_emotion_selection: '',
    tone_emotion_scale: 0.0,
    moyin_emotion: '',
    request_id: '',
    query: '',
    search_id: '',
    sound_separate_type: '',
    is_text_edit_overdub: false,
    is_ugc: false,
    is_ai_clone_tone: false,
    is_ai_clone_tone_post: false,
    source_from: '',
    copyright_limit_type: 'none',
    aigc_history_id: '',
    aigc_item_id: '',
    music_source: '',
    pgc_id: '',
    pgc_name: '',
    similiar_music_info: { original_song_id: '', original_song_name: '' },
    ai_music_type: 0,
    ai_music_enter_from: '',
    lyric_type: 0,
    tts_task_id: '',
    tts_generate_scene: '',
    ai_music_generate_scene: 0,
    tts_benefit_info: { benefit_type: 'none', benefit_log_id: '', benefit_log_extra: '', benefit_amount: -1 },
    tts_language_info: null,
    is_ai_generate_content: false,
    aigc_audio_type: 'none',
    aigc_audio_generate_info: null
  });

  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });
  materials.placeholder_infos.push({ id: placeholderId, type: 'placeholder_info', meta_type: 'none', res_path: '', res_text: '', error_path: '', error_text: '' });
  materials.beats.push({
    id: beatId,
    type: 'beats',
    enable_ai_beats: false,
    gear: 404,
    gear_count: 0,
    mode: 404,
    user_beats: [],
    user_delete_ai_beats: null,
    ai_beats: beatCfg || { melody_url: '', melody_path: '', beats_url: '', beats_path: '', melody_percents: [0.6], beat_speed_infos: [] }
  });
  materials.sound_channel_mappings.push({ id: soundMapId, type: 'none', audio_channel_mapping: 0, is_config_open: false });
  materials.vocal_separations.push({ id: vocalSepId, type: 'vocal_separation', choice: 0, removed_sounds: [], time_range: null, production_path: '', final_algorithm: '', enter_from: '' });

  return {
    id: segId,
    source_timerange: { start: srcStart, duration: srcDur },
    target_timerange: { start: tgtStart, duration: tgtDur },
    render_timerange: { start: 0, duration: 0 },
    desc: '',
    state: 0,
    speed: 1.0,
    is_loop: false,
    is_tone_modify: false,
    reverse: false,
    intensifies_audio: false,
    cartoon: false,
    volume,
    last_nonzero_volume: 1.0,
    clip: null,
    uniform_scale: null,
    material_id: matId,
    extra_material_refs: [speedId, placeholderId, beatId, soundMapId, vocalSepId],
    render_index: 0,
    keyframe_refs: [],
    enable_lut: false,
    enable_adjust: false,
    enable_hsl: false,
    visible: true,
    group_id: '',
    enable_color_curves: true,
    enable_hsl_curves: true,
    track_render_index: trackRenderIndex,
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
    responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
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
    lumi_occlusion: null
  };
}

// Track 5: Continuous Voiceover + BGM from VO source 33333..25333333
const track5Segments = [
  makeAudioSegment({
    audioProps: {
      type: 'video_original_sound',
      name: 'L\u1eafc tay tam sinh tam th\u1ebf #k203 #ML000963 #a4 #C #Bacnu',
      duration: 29500000,
      path: VO_PATH,
      unique_id: MEDIA.VO.uniqueId,
      local_material_id: MEDIA.VO.localId,
      video_id: nextCapCutUuid()
    },
    srcStart: 33333,
    srcDur: 25300000,
    tgtStart: 66666,
    tgtDur: 25300000,
    volume: 1.0,
    trackRenderIndex: 5
  })
];

// Track 6: Outro Transition SFX (Whoosh + Boing/Preset2)
const track6Segments = [
  makeAudioSegment({
    audioProps: {
      type: 'sound',
      name: 'WhooshCartoon CTE02_88.2',
      duration: 533333,
      path: SFX1_CACHE_PATH,
      app_id: 1775,
      effect_id: '7571292748121573385',
      category_id: '-100',
      category_name: 'Y\u00eau th\u00edch'
    },
    srcStart: 0,
    srcDur: 400000,
    tgtStart: 25133333,
    tgtDur: 400000,
    volume: 1.0,
    trackRenderIndex: 6,
    beatCfg: {
      melody_url: '',
      melody_path: '',
      beats_url: 'https://sf16-web-music.capcutstatic.com/obj/tos-alisg-v-2774/o0cFxeACeKIjy4GtAGmncxE4fICIL1A3AfAI5I',
      beats_path: SFX1_BEAT_PATH,
      melody_percents: [0.0],
      beat_speed_infos: []
    }
  }),
  makeAudioSegment({
    audioProps: {
      type: 'music',
      name: 'C\u00e1c ki\u1ec3u c\u00e0i s\u1eb5n c\u1ee7a t\u00f4i2',
      duration: 533333,
      path: SFX2_AAC_PATH
    },
    srcStart: 0,
    srcDur: 533333,
    tgtStart: 25833333,
    tgtDur: 533333,
    volume: 1.0,
    trackRenderIndex: 6
  })
];

const platformObj = {
  os: 'windows',
  os_version: '10.0.26200',
  app_id: 359289,
  app_version: '9.9.0',
  app_source: 'cc',
  device_id: '1f4003f3da7a08de7ce424401dcc8baf',
  hard_disk_id: '',
  mac_address: '40a148d1d2eeaedfaee28c0078efd389'
};

const draftContent = {
  id: DRAFT_CONTENT_ID,
  version: 360000,
  new_version: '195.0.0',
  name: '',
  duration: 27599999,
  create_time: 0,
  update_time: 0,
  fps: 30.0,
  is_drop_frame_timecode: false,
  color_space: 0,
  config: {
    video_mute: false,
    record_audio_last_index: 1,
    extract_audio_last_index: 1,
    original_sound_last_index: 20,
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
    hdr_vivid: false
  },
  canvas_config: { ratio: 'original', width: 1080, height: 1920, background: null },
  tracks: [
    { id: nextCapCutUuid(), type: 'video', segments: track0Segments, flag: 0, attribute: 0, name: '', is_default_name: true },
    { id: nextCapCutUuid(), type: 'video', segments: track1Segments, flag: 2, attribute: 0, name: '', is_default_name: true },
    { id: nextCapCutUuid(), type: 'video', segments: track2Segments, flag: 2, attribute: 0, name: '', is_default_name: true },
    { id: nextCapCutUuid(), type: 'video', segments: track3Segments, flag: 2, attribute: 0, name: '', is_default_name: true },
    { id: nextCapCutUuid(), type: 'text',  segments: track4Segments, flag: 0, attribute: 0, name: '', is_default_name: true },
    { id: nextCapCutUuid(), type: 'audio', segments: track5Segments, flag: 0, attribute: 0, name: '', is_default_name: true },
    { id: nextCapCutUuid(), type: 'audio', segments: track6Segments, flag: 0, attribute: 0, name: '', is_default_name: true }
  ],
  group_container: null,
  materials,
  keyframes: { videos: [], audios: [], texts: [], stickers: [], filters: [], adjusts: [], handwrites: [], effects: [] },
  keyframe_graph_list: [],
  platform: platformObj,
  last_modified_platform: { ...platformObj },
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
  uneven_animation_template_info: { composition: '', content: '', order: '', sub_template_info_list: [] },
  draft_type: 'video',
  smart_ads_info: { page_from: '', routine: '', draft_url: '' },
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
    retouch_fixed: false, enhance_quality_fixed: false, smooth_slow_motion_fixed: false, fps: { num: 0, den: 1 }
  }
};

// Build draft_meta_info.json preserving all 17 existing items + adding newly referenced files
const baseImportTime = 1796205486;
function metaItem({ id, name, fp, dur, w, h, metetype, idx }) {
  return {
    ai_group_type: '',
    create_time: baseImportTime + idx,
    duration: dur,
    enter_from: 0,
    extra_info: name,
    file_Path: fp,
    height: h,
    id,
    import_time: baseImportTime + idx,
    import_time_ms: (baseImportTime + idx) * 1000000 + 100000,
    item_source: 1,
    material_color_tag: '',
    md5: '',
    metetype,
    roughcut_time_range: { duration: dur, start: 0 },
    sub_time_range: { duration: -1, start: -1 },
    type: metetype === 'music' ? 1 : 0,
    width: w
  };
}

const existingLiveMetaSpecs = [
  ['35e20022-3e49-4580-9bed-7f11b414c868', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_1.mp4', 107600000, 1080, 1920, 1796205362, 1796205471],
  ['50b36098-8ecc-4002-86bd-f12775baf290', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_2.mp4', 48500000, 1080, 1920, 1796205363, 1796205472],
  ['71d99be1-016e-4327-aa11-a38d6a485d8d', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_3.mp4', 62000000, 1080, 1920, 1796205364, 1796205473],
  ['03825fdb-778c-48ce-b40e-a80d2b6b1aeb', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_4.mp4', 59700000, 1080, 1920, 1796205365, 1796205474],
  ['94391918-d649-40f5-8fac-3c6d48b8ba9d', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_5.mp4', 46700000, 1080, 1920, 1796205365, 1796205475],
  ['7ab6bcfc-a805-4abd-9595-0c12cb6ffcd6', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_6.mp4', 58600000, 1080, 1920, 1796205366, 1796205476],
  ['a8949ac4-5ec4-4ae7-9173-8b259a8d6ca8', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_7.mp4', 58966000, 1080, 1920, 1796205366, 1796205477],
  ['032e0eaf-7b73-43be-a1f1-9eef4b919c49', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_8.mp4', 59400000, 720, 1280, 1796205367, 1796205478],
  ['b30fe862-8693-4c79-a1ce-9a7f83fdbef5', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_9.mp4', 41600000, 720, 1280, 1796205368, 1796205479],
  ['a1cdee44-48e6-429a-87c2-777dd810f2f0', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_10.mp4', 63866000, 1080, 1920, 1796205368, 1796205480],
  ['4d125161-21ec-48e2-91de-31c629952722', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_11.mp4', 88633000, 1080, 1920, 1796205368, 1796205481],
  ['377f696b-e87a-4525-aae7-87c2bedb0472', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_12.mp4', 69566000, 1080, 1920, 1796205369, 1796205482],
  ['c076fe95-3cd4-4706-af2f-2eaf18d20ad3', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_13.mp4', 68933000, 1080, 1920, 1796205370, 1796205483],
  ['dcf469d3-4982-48d6-a027-cb2a72df84a6', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_14.mp4', 57200000, 1080, 1920, 1796205371, 1796205484],
  ['f73c730e-2f1c-471f-8ed3-45eda965eadf', '260620_Live_HK_L000963x_Lac-tam-sinh_DTA01_15.mp4', 60733000, 1080, 1920, 1796205372, 1796205485]
];

const metaList = [
  {
    ai_group_type: '', create_time: 1796205346, duration: 33333, enter_from: 0, extra_info: '',
    file_Path: '', height: 0, id: 'cd484075-d92a-4bc9-b45c-d093d2f9e71b',
    import_time: 1796205346, import_time_ms: 1796205346186943, item_source: 1,
    material_color_tag: '', md5: '', metetype: 'none',
    roughcut_time_range: { duration: 33333, start: 0 }, sub_time_range: { duration: -1, start: -1 }, type: 0, width: 0
  },
  {
    ai_group_type: '', create_time: 1796205339, duration: 29500000, enter_from: 0,
    extra_info: 'L\u1eafc tay tam sinh tam th\u1ebf #k203 #ML000963 #a4 #C #Bacnu.mp4',
    file_Path: VO_PATH, height: 1920, id: MEDIA.VO.localId,
    import_time: 1796205470, import_time_ms: 1796205379082184, item_source: 1,
    material_color_tag: '', md5: '', metetype: 'video',
    roughcut_time_range: { duration: 29500000, start: 0 }, sub_time_range: { duration: -1, start: -1 }, type: 0, width: 1080
  },
  ...existingLiveMetaSpecs.map(([id, name, dur, w, h, cTime, iTime]) => ({
    ai_group_type: '', create_time: cTime, duration: dur, enter_from: 0, extra_info: name,
    file_Path: `${D_ROOT}/${name}`, height: h, id, import_time: iTime,
    import_time_ms: iTime * 1000000, item_source: 1, material_color_tag: '', md5: '', metetype: 'video',
    roughcut_time_range: { duration: dur, start: 0 }, sub_time_range: { duration: -1, start: -1 }, type: 0, width: w
  }))
];

const addedKeys = ['C0043', 'C8918', 'C8919', 'C8920', 'C8921', 'C8922', 'C8923', 'C8924', 'C8925', 'IMG6337', 'IMG6935', 'S01', 'S02', 'OUTRO', 'THUMB_BG', 'HUYK_PNG', 'ORANGE_BAR'];
addedKeys.forEach((k, idx) => {
  const m = MEDIA[k];
  metaList.push(metaItem({
    id: m.localId,
    name: path.basename(m.path),
    fp: m.path,
    dur: m.type === 'photo' ? 10800000000 : m.dur,
    w: m.w,
    h: m.h,
    metetype: m.type,
    idx
  }));
});
metaList.push(metaItem({
  id: crypto.randomUUID(),
  name: path.basename(SFX2_AAC_PATH),
  fp: SFX2_AAC_PATH,
  dur: 533333,
  w: 0,
  h: 0,
  metetype: 'music',
  idx: addedKeys.length + 1
}));

const modifiedUs = 1796207000000000;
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
  draft_enterprise_info: { draft_enterprise_extra: '', draft_enterprise_id: '', draft_enterprise_name: '', enterprise_material: [] },
  draft_fold_path: DRAFT_DIR,
  draft_has_unfinished_aigc_video_effect: false,
  draft_id: DRAFT_META_ID,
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
    { type: 0, value: metaList },
    { type: 1, value: [] },
    { type: 2, value: [] },
    { type: 3, value: [] },
    { type: 6, value: [] },
    { type: 7, value: [] },
    { type: 8, value: [] }
  ],
  draft_materials_copied_info: [],
  draft_name: DRAFT_NAME,
  draft_need_rename_folder: false,
  draft_new_version: '',
  draft_removable_storage_device: '',
  draft_root_path: DRAFT_ROOT,
  draft_segment_extra_info: segmentExtraInfo,
  draft_timeline_materials_size_: 6068299,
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
  tm_draft_create: 1796205346259712,
  tm_draft_modified: modifiedUs,
  tm_draft_removed: 0,
  tm_duration: 27599999
};

// ---------------- VALIDATION ASSERTIONS ----------------
function assert(cond, msg) {
  if (!cond) throw new Error('VALIDATION FAILED: ' + msg);
}

// 1. Verify disk existence of all media/font paths
const allPathsToCheck = [
  ...Object.values(MEDIA).map((m) => m.path),
  SFX1_CACHE_PATH, SFX1_BEAT_PATH, SFX2_AAC_PATH,
  MASK_EFFECT_PATH, TRANSITION_EFFECT_PATH, FONT_UTM_BEBAS
];
for (const p of allPathsToCheck) {
  assert(fs.existsSync(p), `Missing referenced path on disk: ${p}`);
}

// 2. Verify Track 0 contiguous timeline 0..27599999
let cursor = 0;
for (let i = 0; i < track0Segments.length; i++) {
  const s = track0Segments[i];
  assert(s.target_timerange.start === cursor, `Track 0 gap/overlap at seg ${i}: expected ${cursor}, got ${s.target_timerange.start}`);
  cursor += s.target_timerange.duration;
}
assert(cursor === 27599999 && draftContent.duration === 27599999, `Total duration mismatch: ${cursor}`);

// 3. Build complete ID registry and check zero missing / duplicate refs
const materialById = new Map();
for (const [bucket, list] of Object.entries(materials)) {
  if (!Array.isArray(list)) continue;
  for (const item of list) {
    if (item && item.id) {
      assert(!materialById.has(item.id), `Duplicate material ID ${item.id} in ${bucket}`);
      materialById.set(item.id, { bucket, item });
    }
  }
}

const segIds = new Set();
for (const tr of draftContent.tracks) {
  for (const seg of tr.segments) {
    assert(!segIds.has(seg.id), `Duplicate segment ID ${seg.id}`);
    segIds.add(seg.id);
    assert(materialById.has(seg.material_id), `Missing material_id ${seg.material_id} for seg ${seg.id}`);
    const matEntry = materialById.get(seg.material_id).item;
    if (seg.source_timerange) {
      assert(seg.source_timerange.start >= 0, `Negative source start on ${seg.id}`);
      assert(
        seg.source_timerange.start + seg.source_timerange.duration <= matEntry.duration,
        `Source timerange overflow on ${seg.id}: ${seg.source_timerange.start}+${seg.source_timerange.duration} > ${matEntry.duration} (${matEntry.path})`
      );
    }
    for (const refId of seg.extra_material_refs) {
      assert(materialById.has(refId), `Missing extra_material_ref ${refId} on seg ${seg.id}`);
    }
  }
}

// 4. Verify all 4 masked Track-1 segment IDs are registered in draft_segment_extra_info
const extraMap = new Set(segmentExtraInfo.map((e) => e.extra_segmend_id));
assert(track1Segments.length === 4, 'Expected 4 masked Track-1 segments');
for (const seg of track1Segments) {
  assert(extraMap.has(seg.id), `Missing draft_segment_extra_info for masked seg ${seg.id}`);
}

// 5. Round-trip serialization + chunk generation for safe write_file transport
const dcStr = JSON.stringify(draftContent);
const dmStr = JSON.stringify(draftMeta);
assert(JSON.parse(dcStr).duration === 27599999, 'draftContent round-trip parse failed');
assert(JSON.parse(dmStr).tm_duration === 27599999, 'draftMeta round-trip parse failed');

fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), dcStr, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), dmStr, 'utf8');

// Clean old chunks & split strictly at top/array commas outside JSON strings so any newline inserted by Append:true produces 100% valid JSON
for (const old of fs.readdirSync(CHUNK_DIR)) fs.unlinkSync(path.join(CHUNK_DIR, old));
const CHUNK_CHARS = 33000;
const safeSplitPoints = [];
{
  let inStr = false;
  let esc = false;
  for (let i = 0; i < dcStr.length; i++) {
    const ch = dcStr[i];
    if (esc) { esc = false; continue; }
    if (ch === '\\') { if (inStr) esc = true; continue; }
    if (ch === '"') { inStr = !inStr; continue; }
    if (!inStr && ch === ',') safeSplitPoints.push(i + 1);
  }
}

const dcChunks = [];
let startIdx = 0;
while (startIdx < dcStr.length) {
  let endIdx;
  if (dcStr.length - startIdx <= CHUNK_CHARS) {
    endIdx = dcStr.length;
  } else {
    const limit = startIdx + CHUNK_CHARS;
    // Find largest safe comma split <= limit and > startIdx
    let best = -1;
    for (const p of safeSplitPoints) {
      if (p > startIdx && p <= limit) best = p;
      else if (p > limit) break;
    }
    if (best === -1) throw new Error(`No safe split point within ${CHUNK_CHARS} chars starting at ${startIdx}`);
    endIdx = best;
  }
  const part = dcStr.slice(startIdx, endIdx);
  const name = `dc_part_${dcChunks.length + 1}.txt`;
  fs.writeFileSync(path.join(CHUNK_DIR, name), part, 'utf8');
  dcChunks.push({ name, chars: part.length, bytes: Buffer.byteLength(part, 'utf8'), part });
  startIdx = endIdx;
}
assert(JSON.parse(dcChunks.map((c) => c.part).join('\n')).duration === 27599999, 'Joined chunks with newlines failed JSON.parse');

console.log('VALIDATION PASSED 100%');
console.log('Tracks:', draftContent.tracks.length, '| Segments:', segIds.size, '| Videos:', materials.videos.length, '| Audios:', materials.audios.length, '| Masks:', materials.common_mask.length, '| Transitions:', materials.transitions.length);
console.log('draft_content.json bytes:', Buffer.byteLength(dcStr, 'utf8'), '| chars:', dcStr.length);
console.log('draft_meta_info.json bytes:', Buffer.byteLength(dmStr, 'utf8'), '| chars:', dmStr.length);
console.log('Chunks generated:', dcChunks.map((c) => `${c.name}(${c.bytes}B)`).join(', '));
