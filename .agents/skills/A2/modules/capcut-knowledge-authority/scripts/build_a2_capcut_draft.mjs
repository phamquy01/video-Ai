#!/usr/bin/env node
/**
 * CapCut Desktop v9.9.0 A2 Draft Generator (capcut-knowledge-authority / VIDEO A2 – CHỈ TRÁM SOURCE)
 *
 * Builds a clean A1 Knowledge/Authority CapCut draft (`draft_content.json`,
 * `draft_meta_info.json`, `root_meta_patch.json`, and comma-safe `chunks/dc_part_*.txt`)
 * enforcing:
 *   - 1-frame opening thumbnail (33,333 us @ 30fps)
 *   - 1.1x host speech & voice speed with pitch preserved (is_tone_modify: false)
 *   - +10% talking-head zoom over 9:16 cover scale (zero black borders)
 *   - 100% full-screen straight-cut B-roll (1.0x, volume=0.0, <=3.0s/shot, <=2 uses/source)
 *   - First 5.0s post-thumbnail = 100% B-roll (no talking-head face)
 *   - Word-timestamped multi-track Text Hook bac thang (SVN-Qalisha + DTPhudu-Black, ruchang_fav)
 *   - Mandatory UTM Bebas uppercase subtitles (5.0pt, #FFFFFF, y=-0.48, <=8 words/line)
 *
 * Usage:
 *   node build_a2_capcut_draft.mjs --config <a2_config.json> --out-dir <dir> [--chunk-bytes 14500] [--skip-disk-check]
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const CANVAS_W = 1080;
const CANVAS_H = 1920;
const FRAME_US = 33333;
const FIRST_FIVE_SEC_US = 5_000_000;
const MAX_BROLL_CUT_US = 3_000_000;
const ALLOWED_RUCHANG_FAV = new Set([
  'Thu phóng mờ',
  'Chữ rõ dần',
  'Trượt lên',
  'Trượt vào',
  'Trượt phát sáng hiện ra',
  'Tiếp xúc bên trái',
  'Phóng to',
]);

function parseArgs(argv) {
  const args = { chunkBytes: 14500, skipDiskCheck: false };
  for (let i = 2; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === '--config') args.config = argv[++i];
    else if (flag === '--out-dir') args.outDir = argv[++i];
    else if (flag === '--chunk-bytes') args.chunkBytes = Number(argv[++i]);
    else if (flag === '--skip-disk-check') args.skipDiskCheck = true;
    else if (flag === '--help' || flag === '-h') args.help = true;
    else throw new Error(`Unknown CLI flag: ${flag}`);
  }
  return args;
}

function md5Hex(input) {
  return crypto.createHash('md5').update(String(input)).digest('hex');
}

function createUuidGenerator(seedLabel) {
  let counter = 1;
  return () => {
    const hex = crypto
      .createHash('sha256')
      .update(`${seedLabel}:${counter++}`)
      .digest('hex');
    const a = hex.slice(0, 8).toUpperCase();
    const b = hex.slice(8, 12).toUpperCase();
    const c = `4${hex.slice(13, 16).toLowerCase()}`;
    const d = `${['8', '9', 'A', 'B'][parseInt(hex[16], 16) % 4]}${hex.slice(17, 20).toUpperCase()}`;
    const e = hex.slice(20, 32).toUpperCase();
    return `${a}-${b}-${c}-${d}-${e}`;
  };
}

function createMetaLocalIdGenerator(seedLabel) {
  let counter = 1;
  return () => {
    const hex = crypto
      .createHash('sha256')
      .update(`meta:${seedLabel}:${counter++}`)
      .digest('hex');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
  };
}

function shouldVerifyOnDisk(filePath) {
  if (!filePath || typeof filePath !== 'string') return false;
  if (filePath.startsWith('##_draftpath_placeholder_')) return false;
  const normalized = filePath.replace(/\\/g, '/').toLowerCase();
  if (normalized.includes('/appdata/local/capcut/')) return false;
  return true;
}

function hexToRgbArray(hex) {
  const clean = String(hex || '#FFFFFF').replace('#', '').trim();
  if (clean.length !== 6) return [1.0, 1.0, 1.0];
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function calcCoverScale(width, height) {
  if (!width || !height) return 1.0;
  const fit = Math.min(CANVAS_W / width, CANVAS_H / height);
  return Math.max(CANVAS_W / (width * fit), CANVAS_H / (height * fit));
}

function resolveFontPath(preferredPath, candidateNames = []) {
  if (preferredPath && fs.existsSync(preferredPath)) return preferredPath.replace(/\\/g, '/');
  const fontDirs = [
    'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts',
    'C:/Users/Admin/AppData/Local/Microsoft/Windows/Fonts',
    'C:/Windows/Fonts',
  ];
  for (const dir of fontDirs) {
    for (const name of candidateNames) {
      const candidate = `${dir}/${name}`;
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return (preferredPath || '').replace(/\\/g, '/');
}

function resolveMediaSpec(config, entry) {
  if (entry.key) {
    const item = config.mediaCatalog?.[entry.key];
    if (!item) throw new Error(`Missing mediaCatalog entry for key "${entry.key}"`);
    return { ...item, ...entry };
  }
  return entry;
}

function createEmptyMaterials() {
  return {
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
    video_radius: [],
  };
}

function createVideoMaterialObj(nextUuid, spec) {
  const isPhoto = (spec.type || 'video') === 'photo';
  return {
    id: nextUuid(),
    unique_id: md5Hex(`${spec.path}:${spec.type}:${spec.width}x${spec.height}`),
    type: spec.type || 'video',
    duration: isPhoto ? 10800000000 : (spec.durUs ?? spec.duration ?? 10800000000),
    path: spec.path,
    media_path: '',
    local_id: spec.localId || '',
    has_audio: isPhoto ? false : Boolean(spec.hasAudio),
    reverse_path: '',
    intensifies_path: '',
    reverse_intensifies_path: '',
    intensifies_audio_path: '',
    cartoon_path: '',
    width: spec.width,
    height: spec.height,
    category_id: '',
    category_name: 'local',
    material_id: '',
    material_name: spec.name || path.basename(spec.path),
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
    stable: { stable_level: 0, matrix_path: '', time_range: { start: 0, duration: 0 } },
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
      cloud_product_fps: 0,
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
    local_material_id: spec.localMaterialId || '',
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
      size: 0,
      alpha: 0,
      distance: 0,
      texture: 0,
      horizontal_shift: 0,
      vertical_shift: 0,
    },
    video_mask_shadow: {
      resource_id: '',
      path: '',
      color: '',
      alpha: 0,
      blur: 0,
      distance: 0,
      angle: 0,
    },
    pre_applied_vip_materials: [],
    workflow_node_id: '',
  };
}

function addVideoHelperRefs(materials, nextUuid, speedVal = 1.0) {
  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const canvasId = nextUuid();
  const channelId = nextUuid();
  const colorId = nextUuid();
  const loudnessId = nextUuid();
  const vocalId = nextUuid();

  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: speedVal, curve_speed: null });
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

  return [speedId, placeholderId, canvasId, channelId, colorId, loudnessId, vocalId];
}

function makeVideoSegment(materials, nextUuid, opts) {
  const speedVal = opts.speed ?? 1.0;
  const refs = addVideoHelperRefs(materials, nextUuid, speedVal);
  const commonKeyframes = [];
  if (opts.staticZoom && opts.tgtDurUs > 0) {
    const startScale = opts.scale ?? 1.0;
    const endScale = Number((startScale * (opts.staticZoomRatio ?? 1.05)).toFixed(4));
    commonKeyframes.push({
      id: nextUuid(),
      property_type: 'KFTypeScaleX',
      material_id: '',
      keyframe_list: [
        {
          id: nextUuid(),
          time_offset: 0,
          values: [startScale],
          curveType: 'Line',
          graphID: '',
          left_control: { x: 0, y: 0 },
          right_control: { x: 0, y: 0 },
        },
        {
          id: nextUuid(),
          time_offset: opts.tgtDurUs,
          values: [endScale],
          curveType: 'Line',
          graphID: '',
          left_control: { x: 0, y: 0 },
          right_control: { x: 0, y: 0 },
        },
      ],
    });
  }

  return {
    id: opts.segId || nextUuid(),
    source_timerange: { start: opts.srcStartUs, duration: opts.srcDurUs },
    target_timerange: { start: opts.tgtStartUs, duration: opts.tgtDurUs },
    render_timerange: { start: 0, duration: 0 },
    desc: opts.desc || '',
    state: 0,
    speed: speedVal,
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
      transform: { x: opts.transform?.x ?? 0.0, y: opts.transform?.y ?? 0.0 },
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
    hdr_settings: { mode: 1, intensity: 1, nits: 1000 },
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
}

function addTextMaterialObj(materials, nextUuid, opts) {
  const id = nextUuid();
  const animId = nextUuid();
  const isSubtitle = opts.kind === 'subtitle';
  const colorHex = opts.colorHex || '#FFFFFF';
  const colorRgb = opts.colorRgb || hexToRgbArray(colorHex);
  const strokeColorRgb = opts.strokeColorRgb || [0.0, 0.0, 0.0];
  const borderWidth = opts.borderWidth ?? (isSubtitle ? 0.10 : 0.032);
  const strokeWidth = opts.strokeWidth ?? borderWidth;
  const fontSize = opts.fontSize ?? (isSubtitle ? 5.0 : 15.0);
  const fontPath = opts.fontPath || '';
  const useShadow = Boolean(opts.hasShadow);

  const buildStyleEntry = (start, end, spanColorRgb, spanSize = fontSize) => {
    const entry = {
      fill: { content: { render_type: 'solid', solid: { color: spanColorRgb } } },
      ...(fontPath ? { font: { path: fontPath, id: '' } } : {}),
      size: spanSize,
      useLetterColor: true,
      range: [start, end],
    };
    if (strokeWidth > 0) {
      entry.strokes = [
        {
          content: { render_type: 'solid', solid: { color: strokeColorRgb } },
          width: strokeWidth,
          mode: 0,
        },
      ];
    }
    return entry;
  };

  let styles;
  if (Array.isArray(opts.spans) && opts.spans.length > 0) {
    styles = opts.spans.map((sp) =>
      buildStyleEntry(
        sp.start,
        sp.end,
        sp.colorHex ? hexToRgbArray(sp.colorHex) : colorRgb,
        sp.fontSize ?? fontSize
      )
    );
  } else {
    styles = [buildStyleEntry(0, opts.text.length, colorRgb, fontSize)];
  }

  const contentPayload = {
    text: opts.text,
    styles,
  };

  const bgEnabled = Boolean(opts.background && (opts.background.alpha ?? 0) > 0);

  materials.texts.push({
    recognize_task_id: '',
    id,
    name: '',
    recognize_text: '',
    recognize_model: '',
    punc_model: '',
    type: isSubtitle ? 'subtitle' : 'text',
    content: JSON.stringify(contentPayload),
    base_content: '',
    words: { start_time: [], end_time: [], text: [] },
    current_words: { start_time: [], end_time: [], text: [] },
    global_alpha: 1.0,
    combo_info: { text_templates: [] },
    caption_template_info: {
      resource_id: '',
      third_resource_id: '',
      resource_name: '',
      category_id: '',
      category_name: '',
      effect_id: '',
      request_id: '',
      path: '',
      is_new: false,
      source_platform: 0,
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
    shadow_color: useShadow ? (opts.shadowColor || '#000000') : '',
    shadow_alpha: useShadow ? (opts.shadowAlpha ?? 0.55) : 0.9,
    shadow_smoothing: useShadow ? (opts.shadowSmoothing ?? 0.65) : 0.45,
    shadow_distance: useShadow ? (opts.shadowDistance ?? 4.0) : 5.0,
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
    alignment: opts.alignment ?? 1,
    line_feed: 1,
    use_effect_default_color: true,
    is_rich_text: Array.isArray(opts.spans) && opts.spans.length > 1,
    shape_clip_x: false,
    shape_clip_y: false,
    ktv_color: '',
    text_to_audio_ids: [],
    bold_width: opts.boldWidth ?? 0.0,
    italic_degree: opts.italicDegree ?? 0,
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
    add_type: isSubtitle ? 1 : 0,
    operation_type: 0,
    recognize_type: 0,
    fonts: [],
    background_color: bgEnabled ? (opts.background.color || '#0F1117') : '#000000',
    background_alpha: bgEnabled ? (opts.background.alpha ?? 0.72) : 0.0,
    background_style: bgEnabled ? (opts.background.style ?? 1) : 0,
    background_round_radius: bgEnabled ? (opts.background.roundRadius ?? 0.4) : 0.0,
    background_width: bgEnabled ? (opts.background.width ?? 0.24) : 0.14,
    background_height: bgEnabled ? (opts.background.height ?? 0.22) : 0.14,
    background_vertical_offset: bgEnabled ? (opts.background.verticalOffset ?? 0.0) : 0.0,
    background_horizontal_offset: bgEnabled ? (opts.background.horizontalOffset ?? 0.0) : 0.0,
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
    group_id: opts.groupId || '',
    preset_id: '',
    preset_name: '',
    preset_category: '',
    preset_category_id: '',
    preset_index: 0,
    preset_has_set_alignment: false,
    force_apply_line_max_width: false,
    language: opts.language || '',
    relevance_segment: [],
    original_size: [],
    fixed_width: -1.0,
    fixed_height: -1.0,
    autoAdaptCanvasEnabled: false,
    line_max_width: opts.lineMaxWidth ?? 0.86,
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
      resource_id: '',
      resource_name: '',
      panel: '',
      effect_id: '',
      path: '',
      category_id: '',
      category_name: '',
      request_id: '',
    },
    is_batch_replace: false,
    is_words_linear: false,
    ssml_content: '',
    subtitle_keywords_config: null,
    sub_template_id: -1,
    translate_original_text: '',
    adjust_params: [],
  });

  const animEntries = [];
  if (opts.animation && opts.animation.effectId && opts.animation.path) {
    animEntries.push({
      anim_adjust_params: null,
      category_id: opts.animation.categoryId || 'ruchang_fav',
      category_name: 'Yêu thích',
      duration: opts.animation.durationUs ?? 500000,
      id: opts.animation.effectId,
      material_type: 'text',
      name: opts.animation.name,
      panel: '',
      path: opts.animation.path,
      platform: 'all',
      request_id: '',
      resource_id: opts.animation.resourceId || opts.animation.effectId,
      start: 0,
      type: opts.animation.type || 'in',
    });
  }

  materials.material_animations.push({
    id: animId,
    type: 'sticker_animation',
    animations: animEntries,
    multi_language_current: 'none',
  });

  return { materialId: id, animId };
}

function buildGentleTextKeyframes(nextUuid, durUs, baseY, motionCfg) {
  if (!motionCfg || durUs < 500_000) return [];
  const kfs = [];
  const fadeInUs = Math.min(motionCfg.fadeInUs ?? 280_000, Math.floor(durUs * 0.35));
  const fadeOutUs = Math.min(motionCfg.fadeOutUs ?? 220_000, Math.floor(durUs * 0.3));
  const slideY = motionCfg.slideY ?? 0.022;

  const makePt = (offset, val) => ({
    id: nextUuid(),
    time_offset: Math.round(offset),
    values: [Number(val.toFixed(4))],
    curveType: 'Line',
    graphID: '',
    left_control: { x: 0, y: 0 },
    right_control: { x: 0, y: 0 },
  });

  // Smooth fade-in -> hold -> fade-out
  const alphaPts = [
    makePt(0, 0.0),
    makePt(fadeInUs * 0.5, 0.72),
    makePt(fadeInUs, 1.0),
  ];
  if (fadeOutUs > 0 && durUs - fadeOutUs > fadeInUs + 100_000) {
    alphaPts.push(
      makePt(durUs - fadeOutUs, 1.0),
      makePt(durUs - fadeOutUs * 0.45, 0.35),
      makePt(durUs, 0.0)
    );
  }
  kfs.push({
    id: nextUuid(),
    property_type: 'KFTypeAlpha',
    material_id: '',
    keyframe_list: alphaPts,
  });

  // Gentle micro slide-up into resting position
  if (Math.abs(slideY) > 0.001) {
    kfs.push({
      id: nextUuid(),
      property_type: 'KFTypePositionY',
      material_id: '',
      keyframe_list: [
        makePt(0, baseY - slideY),
        makePt(fadeInUs * 0.45, baseY - slideY * 0.25),
        makePt(fadeInUs, baseY),
      ],
    });
  }
  return kfs;
}

function makeTextSegment(nextUuid, opts) {
  const baseY = opts.transform?.y ?? 0.0;
  const commonKeyframes = opts.gentleMotion
    ? buildGentleTextKeyframes(nextUuid, opts.durUs, baseY, opts.gentleMotion)
    : [];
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
      transform: { x: opts.transform?.x ?? 0.0, y: baseY },
      flip: { vertical: false, horizontal: false },
      alpha: 1.0,
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: opts.materialId,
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
}

function addAudioMaterialAndSegment(materials, nextUuid, opts) {
  const matId = nextUuid();
  materials.audios.push({
    id: matId,
    unique_id: opts.uniqueId || '',
    type: opts.type || 'music',
    name: opts.name,
    duration: opts.durUs,
    path: opts.path,
    category_name: opts.categoryName || '',
    wave_points: [],
    music_id: '',
    app_id: opts.appId ?? 0,
    text_id: '',
    tone_type: '',
    source_platform: 0,
    video_id: opts.videoId || '',
    effect_id: opts.effectId || '',
    resource_id: '',
    third_resource_id: '',
    category_id: opts.categoryId || '',
    intensifies_path: '',
    formula_id: '',
    check_flag: 1,
    team_id: '',
    local_material_id: opts.localMaterialId || '',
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
    tone_emotion_scale: 0,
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
    tts_benefit_info: {
      benefit_type: 'none',
      benefit_log_id: '',
      benefit_log_extra: '',
      benefit_amount: -1,
    },
    tts_language_info: null,
    is_ai_generate_content: false,
    aigc_audio_type: 'none',
    aigc_audio_generate_info: null,
  });

  const speedVal = opts.speed ?? 1.0;
  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const beatId = nextUuid();
  const channelId = nextUuid();
  const vocalId = nextUuid();

  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: speedVal, curve_speed: null });
  materials.placeholder_infos.push({
    id: placeholderId,
    type: 'placeholder_info',
    meta_type: 'none',
    res_path: '',
    res_text: '',
    error_path: '',
    error_text: '',
  });
  materials.beats.push({
    id: beatId,
    type: 'beats',
    enable_ai_beats: false,
    gear: 404,
    gear_count: 0,
    mode: 404,
    user_beats: [],
    user_delete_ai_beats: null,
    ai_beats: {
      melody_url: '',
      melody_path: '',
      beats_url: '',
      beats_path: '',
      melody_percents: [0.6],
      beat_speed_infos: [],
    },
  });
  materials.sound_channel_mappings.push({
    id: channelId,
    type: 'none',
    audio_channel_mapping: 0,
    is_config_open: false,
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

  return {
    id: nextUuid(),
    source_timerange: { start: opts.srcStartUs, duration: opts.srcDurUs },
    target_timerange: { start: opts.tgtStartUs, duration: opts.tgtDurUs },
    render_timerange: { start: 0, duration: 0 },
    desc: '',
    state: 0,
    speed: speedVal,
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
}

function splitJsonCommaSafe(jsonStr, maxBytes) {
  const chunks = [];
  let startIdx = 0;
  let lastSafeComma = -1;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < jsonStr.length; i += 1) {
    const ch = jsonStr[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === ',') {
      if (i + 1 - startIdx > maxBytes && lastSafeComma > startIdx) {
        chunks.push(jsonStr.slice(startIdx, lastSafeComma + 1));
        startIdx = lastSafeComma + 1;
      }
      lastSafeComma = i;
    }
  }
  if (startIdx < jsonStr.length) chunks.push(jsonStr.slice(startIdx));
  return chunks;
}

function verifyInputPaths(config, resolvedFonts, skipDiskCheck) {
  if (skipDiskCheck) return [];
  const toCheck = [];
  const pushIfPath = (p, label) => {
    if (shouldVerifyOnDisk(p)) toCheck.push({ p, label });
  };

  pushIfPath(config.thumbnail?.baseLayer?.path, 'thumbnail.baseLayer.path');
  for (let i = 0; i < (config.thumbnail?.overlays || []).length; i += 1) {
    pushIfPath(config.thumbnail.overlays[i].path, `thumbnail.overlays[${i}].path`);
  }
  for (const [k, item] of Object.entries(config.mediaCatalog || {})) {
    pushIfPath(item.path, `mediaCatalog.${k}.path`);
  }
  if (config.bgm?.path) pushIfPath(config.bgm.path, 'bgm.path');
  for (const [fontRole, fp] of Object.entries(resolvedFonts)) {
    pushIfPath(fp, `font.${fontRole}`);
  }

  const missing = toCheck.filter((entry) => !fs.existsSync(entry.p));
  if (missing.length > 0) {
    throw new Error(
      `Missing on-disk files (A2 requires all media & fonts on disk):\n${missing
        .map((m) => `  - ${m.label}: ${m.p}`)
        .join('\n')}`
    );
  }
  return toCheck;
}

export function buildA2DraftPackage(config, options = {}) {
  const { skipDiskCheck = false, chunkBytes = 14500 } = options;
  const warnings = [];

  const resolvedFonts = {
    subtitle: resolveFontPath(config.subtitleStyle?.fontPath, ['UTM Bebas.ttf', 'UTM-Bebas.ttf']),
    lead: resolveFontPath(config.textHookStyle?.leadFontPath, ['SVN-Qalisha Signature Serif.otf']),
    keyword: resolveFontPath(config.textHookStyle?.keywordFontPath, ['DTPhudu-Black.otf']),
  };

  for (const role of ['lead', 'keyword']) {
    if (!resolvedFonts[role] || !fs.existsSync(resolvedFonts[role])) {
      const wanted = role === 'lead' ? 'SVN-Qalisha Signature Serif.otf' : 'DTPhudu-Black.otf';
      if (resolvedFonts.subtitle && fs.existsSync(resolvedFonts.subtitle)) {
        warnings.push(`Local font "${wanted}" not found on disk for TextHook "${role}"; falling back cleanly to "${resolvedFonts.subtitle}" (report to user).`);
        resolvedFonts[role] = resolvedFonts.subtitle;
      }
    }
  }
  for (const [role, fp] of Object.entries(resolvedFonts)) {
    if (/timesbi\.ttf/i.test(fp)) {
      throw new Error(`Banned font timesbi.ttf configured for "${role}". Use Vietnamese fonts.`);
    }
    if (!fp) {
      warnings.push(`Font path unresolved on disk for "${role}" (supply explicit path or install locally).`);
    }
  }

  const checkedPaths = verifyInputPaths(config, resolvedFonts, skipDiskCheck);

  const seed = config.project?.draftId || config.project?.draftName || 'a2-knowledge';
  const nextUuid = createUuidGenerator(seed);
  const nextLocalMetaId = createMetaLocalIdGenerator(seed);

  const materials = createEmptyMaterials();
  const metaValueItems = [];
  const registeredMetaByPath = new Map();
  const registeredVideoMatByPath = new Map();

  const getOrCreateVideoMat = (spec, localId) => {
    const key = `${spec.type || 'video'}:${spec.path}`;
    if (registeredVideoMatByPath.has(key)) return registeredVideoMatByPath.get(key);
    const mat = createVideoMaterialObj(nextUuid, { ...spec, localMaterialId: localId });
    materials.videos.push(mat);
    registeredVideoMatByPath.set(key, mat);
    return mat;
  };

  const ensureMetaVideoEntry = (spec, forceLocalId = '') => {
    const key = spec.path;
    if (registeredMetaByPath.has(key)) return registeredMetaByPath.get(key);
    const localId = forceLocalId || spec.localId || nextLocalMetaId();
    const isPhoto = (spec.type || 'video') === 'photo';
    const dur = isPhoto ? 10800000000 : spec.durUs;
    metaValueItems.push({
      ai_group_type: '',
      create_time: 1796205346 + metaValueItems.length,
      duration: dur,
      enter_from: 0,
      extra_info: spec.name || path.basename(spec.path),
      file_Path: spec.path,
      height: spec.height,
      id: localId,
      import_time: 1796205470 + metaValueItems.length,
      import_time_ms: (1796205470 + metaValueItems.length) * 1000000,
      item_source: 1,
      material_color_tag: '',
      md5: '',
      metetype: isPhoto ? 'photo' : 'video',
      roughcut_time_range: { duration: dur, start: 0 },
      sub_time_range: { duration: -1, start: -1 },
      type: 0,
      width: spec.width,
    });
    registeredMetaByPath.set(key, localId);
    return localId;
  };

  const ensureMetaAudioEntry = (spec, metetype = 'music') => {
    const key = `aud:${spec.path}`;
    if (registeredMetaByPath.has(key)) return registeredMetaByPath.get(key);
    const localId = nextLocalMetaId();
    metaValueItems.push({
      ai_group_type: '',
      create_time: 1796205500 + metaValueItems.length,
      duration: spec.durUs,
      enter_from: 0,
      extra_info: spec.name || path.basename(spec.path),
      file_Path: spec.path,
      height: 0,
      id: localId,
      import_time: 1796205500 + metaValueItems.length,
      import_time_ms: (1796205500 + metaValueItems.length) * 1000000,
      item_source: 1,
      material_color_tag: '',
      md5: '',
      metetype,
      roughcut_time_range: { duration: spec.durUs, start: 0 },
      sub_time_range: { duration: -1, start: -1 },
      type: 1,
      width: 0,
    });
    registeredMetaByPath.set(key, localId);
    return localId;
  };

  const skipThumb = config.thumbnail === null || Boolean(config.project?.skipThumbnail);
  const thumbDurUs = skipThumb ? 0 : (config.project?.thumbDurationUs ?? FRAME_US);
  if (!skipThumb && thumbDurUs !== FRAME_US) {
    warnings.push(`A2 expects 1-frame thumbnail (${FRAME_US} us), got ${thumbDurUs} us.`);
  }

  const tracks = [];
  let trackIdx = 0;

  // Track 0: Optional 1-frame Thumb BG + straight-cut B-roll & 1.1x Talking Head
  const track0Segments = [];
  if (!skipThumb) {
    const thumbBase = resolveMediaSpec(config, config.thumbnail.baseLayer);
    const thumbBaseLocalId = ensureMetaVideoEntry(thumbBase);
    const thumbBaseMat = getOrCreateVideoMat(thumbBase, thumbBaseLocalId);
    const thumbCover = calcCoverScale(thumbBase.width, thumbBase.height);
    track0Segments.push(
      makeVideoSegment(materials, nextUuid, {
        materialId: thumbBaseMat.id,
        srcStartUs: config.thumbnail.baseLayer.srcStartUs ?? 0,
        srcDurUs: thumbDurUs,
        tgtStartUs: 0,
        tgtDurUs: thumbDurUs,
        volume: 0.0,
        speed: 1.0,
        scale: config.thumbnail.baseLayer.scale ?? thumbCover,
        transform: config.thumbnail.baseLayer.transform || { x: 0.0, y: 0.0 },
        renderIndex: 0,
        trackRenderIndex: trackIdx,
        desc: 'A2-Thumb-Base',
      })
    );
  }

  let cursorUs = thumbDurUs;
  let totalBrollUs = 0;
  let totalHostUs = 0;
  const brollUseCounts = new Map();
  let prevBrollPath = null;

  const bodySegments = config.bodySegments || [];
  if (bodySegments.length === 0) throw new Error('bodySegments must not be empty');

  for (let i = 0; i < bodySegments.length; i += 1) {
    const seg = bodySegments[i];
    const spec = resolveMediaSpec(config, seg);
    const role = seg.role || 'broll';
    const isPhoto = (spec.type || 'video') === 'photo';
    const coverScale = calcCoverScale(spec.width, spec.height);

    if (!isPhoto && (seg.srcStartUs < 0 || seg.srcStartUs + seg.srcDurUs > spec.durUs)) {
      throw new Error(
        `Segment #${i + 1} (${spec.path}) source overflow: ${seg.srcStartUs} + ${seg.srcDurUs} > ${spec.durUs}`
      );
    }

    if (role === 'host') {
      if (cursorUs < thumbDurUs + FIRST_FIVE_SEC_US - 1000) {
        throw new Error(
          `A2 Rule 7.2 violation: talking-head segment #${i + 1} starts at ${cursorUs} us inside the first 5s post-thumbnail window (${thumbDurUs}..${thumbDurUs + FIRST_FIVE_SEC_US} us)`
        );
      }
      const hostSpeed = seg.speed ?? 1.1;
      if (hostSpeed > 1.1001 && !config.project?.allowCustomSpeedOver11) {
        throw new Error(`A2 Rule 5 violation: host segment #${i + 1} speed ${hostSpeed} exceeds 1.1x`);
      }
      const expectedTgt = Math.round(seg.srcDurUs / hostSpeed);
      const tgtDurUs = seg.tgtDurUs ?? expectedTgt;
      if (Math.abs(tgtDurUs - expectedTgt) > FRAME_US + 2) {
        throw new Error(
          `Host segment #${i + 1} tgtDurUs (${tgtDurUs}) mismatches srcDurUs/speed (${expectedTgt})`
        );
      }
      const minZoomedScale = Number((coverScale + 0.1).toFixed(4));
      const scale = seg.scale ?? minZoomedScale;
      if (scale < coverScale + 0.095) {
        throw new Error(
          `A2 Rule 6 violation: host segment #${i + 1} scale ${scale} < cover+10% (${minZoomedScale})`
        );
      }

      const localId = ensureMetaVideoEntry(spec);
      const mat = getOrCreateVideoMat(spec, localId);
      track0Segments.push(
        makeVideoSegment(materials, nextUuid, {
          materialId: mat.id,
          srcStartUs: seg.srcStartUs,
          srcDurUs: seg.srcDurUs,
          tgtStartUs: cursorUs,
          tgtDurUs,
          volume: seg.volume ?? 0.0,
          speed: hostSpeed,
          scale,
          transform: seg.transform || { x: 0.0, y: 0.0 },
          renderIndex: 0,
          trackRenderIndex: trackIdx,
          desc: `A2-Host-${i + 1}`,
        })
      );
      cursorUs += tgtDurUs;
      totalHostUs += tgtDurUs;
      prevBrollPath = null;
    } else if (role === 'broll') {
      const brollSpeed = seg.speed ?? 1.0;
      if (Math.abs(brollSpeed - 1.0) > 0.001) {
        throw new Error(`A2 Rule 5 violation: B-roll #${i + 1} must stay at 1.0x (got ${brollSpeed})`);
      }
      const tgtDurUs = seg.tgtDurUs ?? seg.srcDurUs;
      if (tgtDurUs > MAX_BROLL_CUT_US + 2) {
        throw new Error(
          `A2 Rule 7.2 violation: B-roll #${i + 1} duration ${tgtDurUs} us exceeds 3.0s (${MAX_BROLL_CUT_US} us)`
        );
      }
      if (tgtDurUs < 1_000_000) {
        warnings.push(`B-roll #${i + 1} duration (${(tgtDurUs / 1e6).toFixed(2)}s) is under 1.0s.`);
      }
      const normPath = spec.path.replace(/\\/g, '/').toLowerCase();
      if (/(tiktok|youtube|facebook)/.test(normPath)) {
        throw new Error(`A2 Rule 7.4 violation: B-roll source "${spec.path}" is from banned platform (TikTok/YouTube/Facebook)`);
      }
      if (!config.project?.allowVcbBroll && /(chế tác vcb vn|che tac vcb vn|chế tác có huyk)/.test(normPath)) {
        throw new Error(`A2 Rule 7.1 violation: B-roll source "${spec.path}" uses HuyK – Viễn Chí Bảo branded product footage`);
      }
      const usedCount = (brollUseCounts.get(normPath) || 0) + 1;
      brollUseCounts.set(normPath, usedCount);
      if (usedCount > 2) {
        throw new Error(
          `A2 Rule 7.2 violation: B-roll source "${spec.path}" reused ${usedCount} times (max 2 allowed)`
        );
      }
      if (prevBrollPath === normPath) {
        warnings.push(`Consecutive reuse of B-roll source "${spec.path}" at segment #${i + 1}; avoid back-to-back reuse.`);
      }
      prevBrollPath = normPath;

      const scale = seg.scale ?? Number(coverScale.toFixed(4));
      if (scale < coverScale - 0.005) {
        throw new Error(
          `A2 Rule 7.3 violation: B-roll #${i + 1} scale ${scale} < full-frame cover ${coverScale.toFixed(4)}`
        );
      }

      const localId = ensureMetaVideoEntry(spec);
      const mat = getOrCreateVideoMat(spec, localId);
      track0Segments.push(
        makeVideoSegment(materials, nextUuid, {
          materialId: mat.id,
          srcStartUs: seg.srcStartUs ?? 0,
          srcDurUs: isPhoto ? tgtDurUs : (seg.srcDurUs ?? tgtDurUs),
          tgtStartUs: cursorUs,
          tgtDurUs,
          volume: 0.0,
          speed: 1.0,
          scale,
          transform: seg.transform || { x: 0.0, y: 0.0 },
          renderIndex: 0,
          trackRenderIndex: trackIdx,
          staticZoom: isPhoto && Boolean(seg.subtleZoom),
          staticZoomRatio: seg.subtleZoomRatio ?? 1.05,
          desc: `A2-Broll-${i + 1}`,
        })
      );
      cursorUs += tgtDurUs;
      totalBrollUs += tgtDurUs;
    } else {
      throw new Error(`Unsupported bodySegment role "${role}" (expected "broll" or "host")`);
    }
  }

  const totalBodyUs = totalBrollUs + totalHostUs;
  const brollRatio = totalBodyUs > 0 ? totalBrollUs / totalBodyUs : 0;
  if (brollRatio < 0.65 || brollRatio > 0.75) {
    warnings.push(
      `B-roll ratio is ${(brollRatio * 100).toFixed(1)}% (A2 target is ~70% / 65–75%).`
    );
  }

  tracks.push({
    id: nextUuid(),
    type: 'video',
    segments: track0Segments,
    flag: 0,
    attribute: 0,
    name: '',
    is_default_name: true,
  });
  trackIdx += 1;

  // Optional 1-frame Channel Thumbnail Overlay Tracks (0 .. thumbDurUs)
  for (let oi = 0; oi < (config.thumbnail?.overlays || []).length; oi += 1) {
    const ov = resolveMediaSpec(config, config.thumbnail.overlays[oi]);
    const ovLocalId = ensureMetaVideoEntry(ov);
    const ovMat = createVideoMaterialObj(nextUuid, { ...ov, localMaterialId: ovLocalId });
    materials.videos.push(ovMat);
    tracks.push({
      id: nextUuid(),
      type: 'video',
      segments: [
        makeVideoSegment(materials, nextUuid, {
          materialId: ovMat.id,
          srcStartUs: 0,
          srcDurUs: thumbDurUs,
          tgtStartUs: 0,
          tgtDurUs: thumbDurUs,
          volume: 0.0,
          speed: 1.0,
          scale: ov.scale ?? 1.0,
          transform: ov.transform || { x: 0.0, y: 0.0 },
          renderIndex: oi + 1,
          trackRenderIndex: trackIdx,
          desc: `A2-Thumb-Overlay-${oi + 1}`,
        }),
      ],
      flag: 2,
      attribute: 0,
      name: '',
      is_default_name: true,
    });
    trackIdx += 1;
  }

  // Optional 1-frame Thumbnail Title Track
  if (config.thumbnail?.title?.text) {
    const tCfg = config.thumbnail.title;
    const tFont = resolveFontPath(tCfg.fontPath, ['UTM Bebas.ttf', 'UTM-Bebas.ttf']);
    const tMat = addTextMaterialObj(materials, nextUuid, {
      kind: 'text',
      text: tCfg.text,
      fontPath: tFont,
      fontSize: tCfg.fontSize ?? 13.0,
      colorHex: tCfg.colorHex || '#FFE629',
      borderWidth: tCfg.borderWidth ?? 0.06,
      strokeWidth: tCfg.strokeWidth ?? 0.06,
    });
    tracks.push({
      id: nextUuid(),
      type: 'text',
      segments: [
        makeTextSegment(nextUuid, {
          materialId: tMat.materialId,
          animId: tMat.animId,
          startUs: 0,
          durUs: thumbDurUs,
          transform: tCfg.transform || { x: 0.0, y: -0.35 },
          renderIndex: 14000,
          trackRenderIndex: trackIdx,
          desc: 'A2-Thumb-Title',
        }),
      ],
      flag: 0,
      attribute: 0,
      name: '',
      is_default_name: true,
    });
    trackIdx += 1;
  }

  // Mandatory Subtitles Track (flag: 1, UTM Bebas 5.0pt #FFFFFF y=-0.48 <=8 words/line)
  const subtitles = config.subtitles || [];
  if (subtitles.length === 0) {
    warnings.push('No subtitles configured (A2 Rule 8.1 requires speech subtitles on all sentences).');
  } else {
    const subSegments = [];
    for (let i = 0; i < subtitles.length; i += 1) {
      const cue = subtitles[i];
      if (/huy\s*ca/i.test(cue.text)) {
        throw new Error(`Subtitle #${i + 1} contains banned typo "Huy CA": "${cue.text}"`);
      }
      const upperText = String(cue.text || '').trim().toUpperCase();
      const wordCount = upperText.split(/\s+/).filter(Boolean).length;
      if (wordCount > 8) {
        throw new Error(
          `A2 Rule 8.1 violation: Subtitle #${i + 1} has ${wordCount} words (max 7–8 words/line): "${upperText}"`
        );
      }
      if (cue.startUs < thumbDurUs) {
        warnings.push(`Subtitle #${i + 1} starts before 1-frame thumbnail ends (${cue.startUs} < ${thumbDurUs}).`);
      }
      const { materialId, animId } = addTextMaterialObj(materials, nextUuid, {
        kind: 'subtitle',
        text: upperText,
        fontPath: resolvedFonts.subtitle,
        fontSize: config.subtitleStyle?.fontSize ?? 5.0,
        colorHex: '#FFFFFF',
        borderWidth: config.subtitleStyle?.borderWidth ?? 0.10,
        strokeWidth: config.subtitleStyle?.strokeWidth ?? 0.10,
        language: config.subtitleStyle?.language || 'vi-VN',
        groupId: config.subtitleStyle?.groupId || 'vi-VN_a2',
        lineMaxWidth: 0.86,
      });
      subSegments.push(
        makeTextSegment(nextUuid, {
          materialId,
          animId,
          startUs: cue.startUs,
          durUs: cue.durUs,
          transform: { x: 0.0, y: config.subtitleStyle?.y ?? -0.48 },
          renderIndex: 14000 + i,
          trackRenderIndex: trackIdx,
          desc: `A2-Sub-${i + 1}`,
        })
      );
    }
    tracks.push({
      id: nextUuid(),
      type: 'text',
      segments: subSegments,
      flag: 1,
      attribute: 0,
      name: '',
      is_default_name: true,
    });
    trackIdx += 1;
  }

  // Modern Editorial Highlights (preferred over legacy stepped Text Hooks):
  // Clean 2-track system: Track A = frosted pill chapter/context badge, Track B = crisp multi-color headline with gentle native fade+glide motion
  const editorialHighlights = config.editorialHighlights || [];
  if (editorialHighlights.length > 0) {
    const badgeFont = resolveFontPath(
      config.editorialStyle?.badgeFontPath,
      ['UTM AvoBold.ttf', 'UTM Neo Sans IntelBold.ttf', 'UTM HelveBold.ttf', 'UTM Bebas.ttf']
    );
    const headlineFont = resolveFontPath(
      config.editorialStyle?.headlineFontPath,
      ['UTM HelveBold.ttf', 'UTM AvoBold.ttf', 'UTM Swiss CondensedBold.ttf', 'UTM Bebas.ttf']
    );
    const badgeSegs = [];
    const headlineSegs = [];

    for (let ei = 0; ei < editorialHighlights.length; ei += 1) {
      const card = editorialHighlights[ei];
      if (card.startUs < thumbDurUs) {
        throw new Error(`EditorialHighlight #${ei + 1} startUs (${card.startUs}) precedes thumbnail end (${thumbDurUs})`);
      }
      if (card.endUs <= card.startUs) {
        throw new Error(`EditorialHighlight #${ei + 1} endUs (${card.endUs}) <= startUs (${card.startUs})`);
      }
      const cardDurUs = card.endUs - card.startUs;

      if (card.badge) {
        const bText = String(card.badge).trim().toUpperCase();
        const bMat = addTextMaterialObj(materials, nextUuid, {
          kind: 'text',
          text: bText,
          fontPath: badgeFont,
          fontSize: card.badgeSize ?? config.editorialStyle?.badgeSize ?? 4.6,
          colorHex: card.badgeColorHex || '#F5D061',
          borderWidth: 0.0,
          strokeWidth: 0.0,
          hasShadow: false,
          letterSpacing: 0.08,
          background: {
            color: card.badgeBgColor || '#0E1016',
            alpha: card.badgeBgAlpha ?? 0.76,
            style: 1,
            roundRadius: 0.42,
            width: 0.24,
            height: 0.24,
          },
          lineMaxWidth: 0.88,
        });
        badgeSegs.push(
          makeTextSegment(nextUuid, {
            materialId: bMat.materialId,
            animId: bMat.animId,
            startUs: card.startUs,
            durUs: cardDurUs,
            transform: card.badgeTransform || { x: 0.0, y: 0.43 },
            renderIndex: 14100 + ei,
            trackRenderIndex: trackIdx,
            gentleMotion: { fadeInUs: 240_000, fadeOutUs: 200_000, slideY: 0.018 },
            desc: `A2-Editorial-Badge-${ei + 1}`,
          })
        );
      }

      if (card.headline) {
        const hText = String(card.headline).trim().toUpperCase();
        const hDelay = Math.min(card.headlineDelayUs ?? 100_000, Math.floor(cardDurUs * 0.2));
        const hStartUs = card.startUs + hDelay;
        const hDurUs = card.endUs - hStartUs;
        // Build multi-span highlights if accentText specified
        let spans = null;
        if (card.accentText) {
          const needle = String(card.accentText).trim().toUpperCase();
          const idx = hText.indexOf(needle);
          if (idx >= 0) {
            spans = [];
            if (idx > 0) spans.push({ start: 0, end: idx, colorHex: card.headlineColorHex || '#FFFFFF' });
            spans.push({ start: idx, end: idx + needle.length, colorHex: card.accentColorHex || '#FFE066' });
            if (idx + needle.length < hText.length) {
              spans.push({ start: idx + needle.length, end: hText.length, colorHex: card.headlineColorHex || '#FFFFFF' });
            }
          }
        }
        const hMat = addTextMaterialObj(materials, nextUuid, {
          kind: 'text',
          text: hText,
          spans,
          fontPath: headlineFont,
          fontSize: card.headlineSize ?? config.editorialStyle?.headlineSize ?? 8.2,
          colorHex: card.headlineColorHex || '#FFFFFF',
          borderWidth: 0.032,
          strokeWidth: 0.032,
          hasShadow: true,
          shadowColor: '#000000',
          shadowAlpha: 0.55,
          shadowSmoothing: 0.65,
          shadowDistance: 4.0,
          letterSpacing: 0.02,
          lineSpacing: 0.06,
          lineMaxWidth: 0.86,
        });
        headlineSegs.push(
          makeTextSegment(nextUuid, {
            materialId: hMat.materialId,
            animId: hMat.animId,
            startUs: hStartUs,
            durUs: hDurUs,
            transform: card.headlineTransform || { x: 0.0, y: 0.30 },
            renderIndex: 14200 + ei,
            trackRenderIndex: trackIdx + 1,
            gentleMotion: { fadeInUs: 280_000, fadeOutUs: 220_000, slideY: 0.022 },
            desc: `A2-Editorial-Headline-${ei + 1}`,
          })
        );
      }
    }

    if (badgeSegs.length > 0) {
      tracks.push({
        id: nextUuid(),
        type: 'text',
        segments: badgeSegs,
        flag: 0,
        attribute: 0,
        name: '',
        is_default_name: true,
      });
      trackIdx += 1;
    }
    if (headlineSegs.length > 0) {
      tracks.push({
        id: nextUuid(),
        type: 'text',
        segments: headlineSegs,
        flag: 0,
        attribute: 0,
        name: '',
        is_default_name: true,
      });
      trackIdx += 1;
    }
  }

  // Legacy Stepped Text Hook ("Text Hook bậc thang"): 2-3 separate text tracks (one per tier)
  const textHooks = config.textHooks || [];
  const maxTiers = textHooks.reduce((acc, h) => Math.max(acc, (h.tiers || []).length), 0);
  if (maxTiers > 3) {
    warnings.push(`TextHook has ${maxTiers} tiers; A2 Rule 8.2 recommends 2–3 tiers.`);
  }
  const tierSegments = Array.from({ length: maxTiers }, () => []);

  for (let hi = 0; hi < textHooks.length; hi += 1) {
    const hook = textHooks[hi];
    const tiers = hook.tiers || [];
    if (tiers.length < 2) {
      throw new Error(`TextHook #${hi + 1} must have at least 2 stepped tiers`);
    }
    let prevStart = thumbDurUs;
    for (let ti = 0; ti < tiers.length; ti += 1) {
      const tier = tiers[ti];
      if (tier.startUs < prevStart) {
        throw new Error(
          `TextHook #${hi + 1} tier ${ti + 1} startUs (${tier.startUs}) precedes previous/thumb boundary (${prevStart})`
        );
      }
      if (hook.endUs <= tier.startUs) {
        throw new Error(`TextHook #${hi + 1} tier ${ti + 1} endUs (${hook.endUs}) <= startUs (${tier.startUs})`);
      }
      prevStart = tier.startUs;

      const isLead = tier.role === 'lead';
      const fontPath = isLead ? resolvedFonts.lead : resolvedFonts.keyword;
      const defaultSize = isLead ? 10.2 : 15.5;
      const fontSize = tier.fontSize ?? defaultSize;
      const text = isLead ? String(tier.text || '') : String(tier.text || '').toUpperCase();
      const colorHex = tier.colorHex || '#FFFFFF';

      if (tier.animation?.name && !ALLOWED_RUCHANG_FAV.has(tier.animation.name)) {
        warnings.push(
          `TextHook #${hi + 1} tier ${ti + 1} animation "${tier.animation.name}" is outside standard ruchang_fav presets.`
        );
      }
      if (tier.animation?.name && (!tier.animation.effectId || !tier.animation.path)) {
        warnings.push(
          `TextHook #${hi + 1} tier ${ti + 1} animation "${tier.animation.name}" lacks local CapCut effectId/path; apply from Yêu thích inside CapCut UI or supply cache path.`
        );
      }

      const { materialId, animId } = addTextMaterialObj(materials, nextUuid, {
        kind: 'text',
        text,
        fontPath,
        fontSize,
        colorHex,
        borderWidth: 0.032,
        strokeWidth: 0.032,
        italicDegree: isLead ? 12 : 0,
        animation: tier.animation,
      });

      tierSegments[ti].push(
        makeTextSegment(nextUuid, {
          materialId,
          animId,
          startUs: tier.startUs,
          durUs: hook.endUs - tier.startUs,
          transform: tier.transform || { x: 0.0, y: 0.25 - ti * 0.14 },
          renderIndex: 14100 + ti * 20 + hi,
          trackRenderIndex: trackIdx + ti,
          desc: `A2-Hook-${hi + 1}-Tier-${ti + 1}`,
        })
      );
    }
  }

  for (let ti = 0; ti < tierSegments.length; ti += 1) {
    if (tierSegments[ti].length > 0) {
      tracks.push({
        id: nextUuid(),
        type: 'text',
        segments: tierSegments[ti],
        flag: 0,
        attribute: 0,
        name: '',
        is_default_name: true,
      });
      trackIdx += 1;
    }
  }

  // Voice Audio Track (1.1x, is_tone_modify: false, volume: 1.0)
  const voiceSegmentsCfg = config.voiceSegments || (config.voiceover ? [config.voiceover] : []);
  if (voiceSegmentsCfg.length === 0) {
    throw new Error('At least one voiceSegments entry (or voiceover) is required');
  }
  const voiceAudioSegs = [];
  for (let vi = 0; vi < voiceSegmentsCfg.length; vi += 1) {
    const vCfg = voiceSegmentsCfg[vi];
    const vSpec = resolveMediaSpec(config, vCfg);
    const vSpeed = vCfg.speed ?? 1.1;
    if (vSpeed > 1.1001 && !config.project?.allowCustomSpeedOver11) {
      throw new Error(`A2 Rule 5 violation: voice segment #${vi + 1} speed ${vSpeed} exceeds 1.1x`);
    }
    const isAudioOnly = (vSpec.type || '').toLowerCase() === 'audio';
    const vLocalId = isAudioOnly
      ? ensureMetaAudioEntry(vSpec, 'music')
      : ensureMetaVideoEntry(vSpec);
    voiceAudioSegs.push(
      addAudioMaterialAndSegment(materials, nextUuid, {
        uniqueId: vCfg.uniqueId || md5Hex(vSpec.path),
        type: isAudioOnly ? 'extract_music' : 'video_original_sound',
        name: vSpec.name || path.basename(vSpec.path),
        durUs: vSpec.durUs,
        path: vSpec.path,
        localMaterialId: vLocalId,
        srcStartUs: vCfg.srcStartUs ?? 0,
        srcDurUs: vCfg.srcDurUs,
        tgtStartUs: vCfg.tgtStartUs ?? thumbDurUs,
        tgtDurUs: vCfg.tgtDurUs ?? Math.round(vCfg.srcDurUs / vSpeed),
        speed: vSpeed,
        volume: vCfg.volume ?? 1.0,
        trackRenderIndex: trackIdx,
      })
    );
  }
  tracks.push({
    id: nextUuid(),
    type: 'audio',
    segments: voiceAudioSegs,
    flag: 0,
    attribute: 0,
    name: '',
    is_default_name: true,
  });
  trackIdx += 1;

  // Optional BGM Track (default folder C:\Users\dochu\Desktop\nhạc nền)
  if (config.bgm?.path) {
    const bgmSpec = config.bgm;
    ensureMetaAudioEntry(bgmSpec, 'music');
    const bgmDur = bgmSpec.tgtDurUs ?? (cursorUs - thumbDurUs);
    const bgmSeg = addAudioMaterialAndSegment(materials, nextUuid, {
      uniqueId: md5Hex(bgmSpec.path),
      type: 'music',
      name: bgmSpec.name || path.basename(bgmSpec.path, path.extname(bgmSpec.path)),
      durUs: bgmSpec.durUs,
      path: bgmSpec.path,
      srcStartUs: bgmSpec.srcStartUs ?? 0,
      srcDurUs: Math.min(bgmDur, bgmSpec.durUs),
      tgtStartUs: bgmSpec.tgtStartUs ?? thumbDurUs,
      tgtDurUs: Math.min(bgmDur, bgmSpec.durUs),
      speed: 1.0,
      volume: bgmSpec.volume ?? 0.14,
      trackRenderIndex: trackIdx,
    });
    tracks.push({
      id: nextUuid(),
      type: 'audio',
      segments: [bgmSeg],
      flag: 0,
      attribute: 0,
      name: '',
      is_default_name: true,
    });
    trackIdx += 1;
  }

  const totalDurationUs = cursorUs;
  const draftId = config.project?.draftId || nextUuid();
  const draftContentId = config.project?.draftContentId || nextUuid();
  const draftName = config.project?.draftName || 'A2 Generated Project';

  const draftContent = {
    id: draftContentId,
    version: 360000,
    new_version: '195.0.0',
    name: '',
    duration: totalDurationUs,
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
      hdr_vivid: false,
    },
    canvas_config: {
      ratio: 'original',
      width: CANVAS_W,
      height: CANVAS_H,
      background: null,
    },
    tracks,
    group_container: null,
    materials,
    keyframes: {
      videos: [],
      audios: [],
      texts: [],
      stickers: [],
      filters: [],
      adjusts: [],
      handwrites: [],
      effects: [],
    },
    keyframe_graph_list: [],
    platform: {
      os: 'windows',
      os_version: '10.0.26200',
      app_id: 359289,
      app_version: '9.9.0',
      app_source: 'cc',
      device_id: '1f4003f3da7a08de7ce424401dcc8baf',
      hard_disk_id: '',
      mac_address: '40a148d1d2eeaedfaee28c0078efd389',
    },
    last_modified_platform: {
      os: 'windows',
      os_version: '10.0.26200',
      app_id: 359289,
      app_version: '9.9.0',
      app_source: 'cc',
      device_id: '1f4003f3da7a08de7ce424401dcc8baf',
      hard_disk_id: '',
      mac_address: '40a148d1d2eeaedfaee28c0078efd389',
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
      composition: '',
      content: '',
      order: '',
      sub_template_info_list: [],
    },
    draft_type: 'video',
    smart_ads_info: { page_from: '', routine: '', draft_url: '' },
    function_assistant_info: {
      smart_rec_applied: false,
      fixed_rec_applied: false,
      auto_adjust: false,
      auto_adjust_segid_list: [],
      color_correction: false,
      color_correction_segid_list: [],
      enhance_quality: false,
      smooth_slow_motion: false,
      deflicker_segid_list: [],
      video_noise_segid_list: [],
      enhance_quality_segid_list: [],
      smart_segid_list: [],
      retouch: false,
      retouch_segid_list: [],
      enhande_voice: false,
      enhance_voice_segid_list: [],
      audio_noise_segid_list: [],
      auto_caption: false,
      auto_caption_segid_list: [],
      auto_caption_template_id: '',
      caption_opt: false,
      caption_opt_segid_list: [],
      eye_correction: false,
      eye_correction_segid_list: [],
      normalize_loudness: false,
      normalize_loudness_segid_list: [],
      normalize_loudness_audio_denoise_segid_list: [],
      auto_adjust_fixed: false,
      auto_adjust_fixed_value: 50,
      color_correction_fixed: false,
      color_correction_fixed_value: 50,
      normalize_loudness_fixed: false,
      enhande_voice_fixed: false,
      retouch_fixed: false,
      enhance_quality_fixed: false,
      smooth_slow_motion_fixed: false,
      fps: { num: 0, den: 1 },
    },
  };

  const nowUs = Math.floor(Date.now() / 1000) * 1000000;
  const draftFoldPath = `C:/Users/dochu/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft/${draftName}`;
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
      draft_enterprise_extra: '',
      draft_enterprise_id: '',
      draft_enterprise_name: '',
      enterprise_material: [],
    },
    draft_fold_path: draftFoldPath,
    draft_has_unfinished_aigc_video_effect: false,
    draft_id: draftId,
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
      { type: 0, value: metaValueItems },
      { type: 1, value: [] },
      { type: 2, value: [] },
      { type: 3, value: [] },
      { type: 6, value: [] },
      { type: 7, value: [] },
      { type: 8, value: [] },
    ],
    draft_materials_copied_info: [],
    draft_name: draftName,
    draft_need_rename_folder: false,
    draft_new_version: '',
    draft_removable_storage_device: '',
    draft_root_path: 'C:\\Users\\dochu\\AppData\\Local\\CapCut\\User Data\\Projects\\com.lveditor.draft',
    draft_segment_extra_info: [],
    draft_timeline_materials_size_: 0,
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
    tm_draft_create: nowUs,
    tm_draft_modified: nowUs,
    tm_draft_removed: 0,
    tm_duration: totalDurationUs,
  };

  const draftJson = JSON.stringify(draftContent);
  const chunks = splitJsonCommaSafe(draftJson, chunkBytes);
  const reassembled = JSON.parse(chunks.join('\n'));
  if (reassembled.duration !== totalDurationUs) {
    throw new Error('Chunk reassembly duration mismatch');
  }

  return {
    draftContent,
    draftMeta,
    draftJson,
    metaJson: JSON.stringify(draftMeta),
    rootMetaPatch: {
      draft_id: draftId,
      draft_name: draftName,
      draft_fold_path: draftFoldPath,
      tm_duration: totalDurationUs,
      tm_draft_modified: nowUs,
    },
    chunks,
    warnings,
    stats: {
      draftName,
      totalDurationUs,
      brollRatioPct: Number((brollRatio * 100).toFixed(1)),
      bodyCutCount: bodySegments.length,
      subtitleCount: subtitles.length,
      textHookCount: textHooks.length,
      textHookTierTracks: tierSegments.filter((s) => s.length > 0).length,
      trackCount: tracks.length,
      chunkCount: chunks.length,
      checkedDiskFiles: checkedPaths.length,
    },
  };
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.config || !args.outDir) {
    console.log(
      'Usage: node build_a2_capcut_draft.mjs --config <a2_config.json> --out-dir <dir> [--chunk-bytes 14500] [--skip-disk-check]'
    );
    process.exit(args.help ? 0 : 1);
  }

  const config = JSON.parse(fs.readFileSync(path.resolve(args.config), 'utf8'));
  const outDir = path.resolve(args.outDir);
  const chunksDir = path.join(outDir, 'chunks');

  const built = buildA2DraftPackage(config, {
    skipDiskCheck: args.skipDiskCheck,
    chunkBytes: args.chunkBytes,
  });

  fs.mkdirSync(chunksDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'draft_content.json'), built.draftJson, 'utf8');
  fs.writeFileSync(path.join(outDir, 'draft_meta_info.json'), built.metaJson, 'utf8');
  fs.writeFileSync(
    path.join(outDir, 'root_meta_patch.json'),
    JSON.stringify(built.rootMetaPatch, null, 2),
    'utf8'
  );
  fs.writeFileSync(
    path.join(outDir, 'build_summary.json'),
    JSON.stringify({ stats: built.stats, warnings: built.warnings }, null, 2),
    'utf8'
  );

  for (const existing of fs.readdirSync(chunksDir)) {
    if (/^dc_part_\d+\.txt$/.test(existing)) fs.unlinkSync(path.join(chunksDir, existing));
  }
  built.chunks.forEach((chunk, idx) => {
    fs.writeFileSync(path.join(chunksDir, `dc_part_${idx + 1}.txt`), chunk, 'utf8');
  });

  if (built.warnings.length > 0) {
    console.warn('WARNINGS:\n' + built.warnings.map((w) => `  - ${w}`).join('\n'));
  }
  console.log('[PASS] Built CapCut A2 draft package:', built.stats);
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]).toLowerCase() : '';
if (invokedPath && invokedPath === path.resolve(fileURLToPath(import.meta.url)).toLowerCase()) {
  main();
}
