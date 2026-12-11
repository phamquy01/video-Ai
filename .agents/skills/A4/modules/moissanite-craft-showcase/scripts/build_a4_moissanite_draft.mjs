#!/usr/bin/env node
/**
 * CapCut Desktop v9.9.0 A4 Draft Generator (moissanite-craft-showcase)
 *
 * Generates a ready-to-import CapCut Desktop draft (`draft_content.json`,
 * `draft_meta_info.json`, `root_meta_patch.json`, and comma-safe `chunks/dc_part_*.txt`)
 * from a JSON storyboard config following the `2 - bông tai moissanite` blueprint.
 *
 * Usage:
 *   node build_a4_moissanite_draft.mjs --config <storyboard.json> --out-dir <dir> [--chunk-bytes 34000] [--skip-disk-check]
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

function parseArgs(argv) {
  const args = { chunkBytes: 34000, skipDiskCheck: false };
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

function printHelp() {
  console.log(
    'Usage: node build_a4_moissanite_draft.mjs --config <storyboard.json> --out-dir <dir> [--chunk-bytes 34000] [--skip-disk-check]'
  );
}

/**
 * Computes CapCut normalized linear `Tách` mask centerY from clip transform & split seam fraction.
 * seamFrac is measured top-down on the 1080x1920 canvas (0.0 = top, 0.5 = mid, 1.0 = bottom).
 */
export function calcSplitMaskCenterY(scale, transformY, seamFrac) {
  return -((2 * seamFrac - (1 - transformY)) / scale);
}

function md5Hex(input) {
  return crypto.createHash('md5').update(String(input)).digest('hex');
}

function shouldVerifyOnDisk(filePath) {
  if (!filePath || typeof filePath !== 'string') return false;
  if (filePath.startsWith('##_draftpath_placeholder_')) return false;
  const normalized = filePath.replace(/\\/g, '/').toLowerCase();
  if (normalized.includes('/appdata/local/capcut/')) return false;
  return true;
}

function createUuidGenerator(seedLabel) {
  let counter = 1;
  return () => {
    const hex = crypto
      .createHash('sha256')
      .update(`${seedLabel}:${counter++}`)
      .digest('hex');
    // CapCut v9.9.0 UUID casing: UPPER-UPPER-4lower-UPPER-UPPER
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
  return {
    id: nextUuid(),
    unique_id: md5Hex(`${spec.path}:${spec.type}:${spec.width}x${spec.height}`),
    type: spec.type || 'video',
    duration: spec.durUs ?? spec.duration ?? 10800000000,
    path: spec.path,
    media_path: '',
    local_id: spec.localId || '',
    has_audio: Boolean(spec.hasAudio),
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

function addVideoHelperRefs(materials, nextUuid) {
  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const canvasId = nextUuid();
  const channelId = nextUuid();
  const colorId = nextUuid();
  const loudnessId = nextUuid();
  const vocalId = nextUuid();

  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });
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

function addMaskMaterial(materials, nextUuid, maskCfg) {
  const maskId = nextUuid();
  materials.common_mask.push({
    id: maskId,
    type: 'mask',
    category: 'video',
    category_name: '',
    category_id: '',
    panel: '',
    is_old_version: false,
    resource_id: maskCfg.resourceId || '7374020197990011409',
    constant_material_id: nextUuid(),
    name: maskCfg.name || 'Tách',
    resource_type: maskCfg.resourceType || 'line',
    path:
      maskCfg.path ||
      'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/1068046536/4c6a0ef5de6a844342d40330e00c59eb',
    position_info: '',
    config: {
      width: maskCfg.width ?? 0.5,
      height: maskCfg.height ?? 0.0,
      centerX: maskCfg.centerX ?? 0.023946670792564084,
      centerY: maskCfg.centerY,
      rotation: maskCfg.rotation ?? 0.0,
      feather: maskCfg.feather ?? 0.36,
      expansion: 0.0,
      roundCorner: maskCfg.roundCorner ?? 0.0,
      invert: Boolean(maskCfg.invert),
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
  return maskId;
}

function addTransitionMaterial(materials, nextUuid, transitionCfg) {
  const transId = nextUuid();
  materials.transitions.push({
    id: transId,
    type: 'transition',
    name: transitionCfg.name || 'Kéo vào',
    effect_id: transitionCfg.effectId || '6724226861666144779',
    resource_id: transitionCfg.effectId || '6724226861666144779',
    third_resource_id: transitionCfg.effectId || '6724226861666144779',
    source_platform: 1,
    sub_type: 0,
    adjust_params: [],
    path:
      transitionCfg.path ||
      'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32',
    duration: transitionCfg.durationUs ?? 466666,
    is_overlap: false,
    platform: 'all',
    category_id: '100000',
    category_name: '',
    request_id: '',
    is_ai_transition: false,
    video_path: '',
    task_id: '',
  });
  return transId;
}

function makeVideoSegment(materials, nextUuid, opts) {
  const refs = addVideoHelperRefs(materials, nextUuid);
  if (opts.maskId) refs.push(opts.maskId);
  if (opts.transitionId) refs.push(opts.transitionId);
  return {
    id: opts.segId || nextUuid(),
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

function addTextMaterialObj(materials, nextUuid, opts) {
  const id = nextUuid();
  const animId = nextUuid();
  const isSubtitle = opts.kind === 'subtitle';
  const colorRgb = opts.colorRgb || (isSubtitle ? [1.0, 1.0, 1.0] : [0.0, 1.0, 0.0941176488995552]);
  const strokeColorRgb = opts.strokeColorRgb || [0.0, 0.0, 0.0];
  const strokeWidth = opts.strokeWidth ?? (isSubtitle ? 0.10000000149011612 : 0.0599999986588955);
  const fontSize = opts.fontSize ?? (isSubtitle ? 5.0 : 13.0);
  const fontPath = opts.fontPath || '';

  const contentPayload = {
    text: opts.text,
    styles: [
      {
        fill: { content: { render_type: 'solid', solid: { color: colorRgb } } },
        ...(fontPath ? { font: { path: fontPath, id: '' } } : {}),
        strokes: [
          {
            content: { render_type: 'solid', solid: { color: strokeColorRgb } },
            width: strokeWidth,
            mode: 0,
          },
        ],
        size: fontSize,
        useLetterColor: true,
        range: [0, opts.text.length],
      },
    ],
  };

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
    border_width: opts.borderWidth ?? strokeWidth,
    border_mode: 0,
    style_name: '',
    text_color: opts.colorHex || (isSubtitle ? '#ffffff' : '#00ff18'),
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
    add_type: isSubtitle ? 1 : 0,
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
    line_max_width: 0.82,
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

  materials.material_animations.push({
    id: animId,
    type: 'sticker_animation',
    animations: [],
    multi_language_current: 'none',
  });

  return { materialId: id, animId };
}

function makeTextSegment(nextUuid, opts) {
  return {
    id: nextUuid(),
    source_timerange: null,
    target_timerange: { start: opts.startUs, duration: opts.durUs },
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
      transform: { x: opts.transform?.x ?? 0.0, y: opts.transform?.y ?? 0.0 },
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

  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const beatId = nextUuid();
  const channelId = nextUuid();
  const vocalId = nextUuid();

  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });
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
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === ',') {
      if (i + 1 - startIdx > maxBytes && lastSafeComma > startIdx) {
        chunks.push(jsonStr.slice(startIdx, lastSafeComma + 1));
        startIdx = lastSafeComma + 1;
      }
      lastSafeComma = i;
    }
  }

  if (startIdx < jsonStr.length) {
    chunks.push(jsonStr.slice(startIdx));
  }
  return chunks;
}

function collectReferencedIds(draft) {
  const matIds = new Set();
  for (const arr of Object.values(draft.materials)) {
    if (Array.isArray(arr)) {
      for (const item of arr) {
        if (item?.id) matIds.add(item.id);
      }
    }
  }
  return matIds;
}

function verifyInputPaths(config, skipDiskCheck) {
  if (skipDiskCheck) return [];
  const toCheck = [];
  const pushIfPath = (p, label) => {
    if (shouldVerifyOnDisk(p)) toCheck.push({ p, label });
  };

  pushIfPath(config.thumbnail.bgLayer.path, 'thumbnail.bgLayer.path');
  pushIfPath(config.thumbnail.heroLayer.path, 'thumbnail.heroLayer.path');
  pushIfPath(config.thumbnail.huykCutoutLayer.path, 'thumbnail.huykCutoutLayer.path');
  pushIfPath(config.thumbnail.orangeSidebarLayer.path, 'thumbnail.orangeSidebarLayer.path');
  pushIfPath(config.thumbnail.title?.fontPath, 'thumbnail.title.fontPath');

  for (const [k, item] of Object.entries(config.mediaCatalog || {})) {
    pushIfPath(item.path, `mediaCatalog.${k}.path`);
  }
  for (const sfx of config.outro?.sfx || []) {
    pushIfPath(sfx.path, `outro.sfx[${sfx.name}].path`);
  }

  const missing = [];
  for (const entry of toCheck) {
    if (!fs.existsSync(entry.p)) missing.push(entry);
  }
  if (missing.length > 0) {
    const details = missing.map((m) => `  - ${m.label}: ${m.p}`).join('\n');
    throw new Error(`Missing on-disk media files:\n${details}`);
  }
  return toCheck;
}

export function buildDraftPackage(config, options = {}) {
  const { skipDiskCheck = false, chunkBytes = 34000 } = options;
  const checkedPaths = verifyInputPaths(config, skipDiskCheck);

  const seed = config.project?.draftId || config.project?.draftName || 'a4-moissanite';
  const nextUuid = createUuidGenerator(seed);
  const nextLocalMetaId = createMetaLocalIdGenerator(seed);

  const materials = createEmptyMaterials();
  const maskedSegmentIds = [];
  const metaValueItems = [];
  const registeredMetaByPath = new Map();

  const ensureMetaVideoEntry = (spec, forceLocalId = '') => {
    const key = spec.path;
    if (registeredMetaByPath.has(key)) return registeredMetaByPath.get(key);
    const localId = forceLocalId || spec.localId || nextLocalMetaId();
    const isPhoto = (spec.type || 'video') === 'photo';
    const dur = isPhoto ? 10800000000 : spec.durUs;
    const item = {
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
      type: isPhoto ? 0 : 0,
      width: spec.width,
    };
    metaValueItems.push(item);
    registeredMetaByPath.set(key, localId);
    return localId;
  };

  const ensureMetaAudioEntry = (spec, metetype = 'music') => {
    const key = `aud:${spec.path}`;
    if (registeredMetaByPath.has(key)) return registeredMetaByPath.get(key);
    const localId = nextLocalMetaId();
    const item = {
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
    };
    metaValueItems.push(item);
    registeredMetaByPath.set(key, localId);
    return localId;
  };

  const thumbDurUs = config.project?.thumbDurationUs ?? 66666;
  const tracks = [];
  let trackIdx = 0;

  // Track 0: Main Video (Thumb BG + flat contiguous body cuts + Outro)
  const track0Segments = [];
  const bgSpec = { ...config.thumbnail.bgLayer, type: 'photo', durUs: 10800000000 };
  const bgLocalId = ensureMetaVideoEntry(bgSpec);
  const bgMat = createVideoMaterialObj(nextUuid, { ...bgSpec, localMaterialId: bgLocalId });
  materials.videos.push(bgMat);
  track0Segments.push(
    makeVideoSegment(materials, nextUuid, {
      materialId: bgMat.id,
      srcStartUs: 0,
      srcDurUs: thumbDurUs,
      tgtStartUs: 0,
      tgtDurUs: thumbDurUs,
      volume: 0.0,
      scale: bgSpec.scale ?? 2.8,
      transform: bgSpec.transform || { x: -1.3, y: -1.6 },
      renderIndex: 0,
      trackRenderIndex: trackIdx,
    })
  );

  let cursorUs = thumbDurUs;
  const bodySegments = config.bodySegments || [];
  for (let i = 0; i < bodySegments.length; i += 1) {
    const seg = bodySegments[i];
    const spec = resolveMediaSpec(config, seg);
    if (seg.srcStartUs < 0 || seg.srcStartUs + seg.srcDurUs > spec.durUs) {
      throw new Error(
        `Body cut #${i + 1} (${seg.key || spec.path}) out of bounds: ${seg.srcStartUs} + ${seg.srcDurUs} > ${spec.durUs}`
      );
    }
    const localId = ensureMetaVideoEntry(spec);
    const mat = createVideoMaterialObj(nextUuid, { ...spec, type: 'video', localMaterialId: localId });
    materials.videos.push(mat);

    const isLastBodyCut = i === bodySegments.length - 1;
    let transitionId = null;
    if ((seg.transitionKeoVao || isLastBodyCut) && config.outro?.transition) {
      transitionId = addTransitionMaterial(materials, nextUuid, config.outro.transition);
    }

    track0Segments.push(
      makeVideoSegment(materials, nextUuid, {
        materialId: mat.id,
        srcStartUs: seg.srcStartUs,
        srcDurUs: seg.srcDurUs,
        tgtStartUs: cursorUs,
        tgtDurUs: seg.tgtDurUs,
        volume: 0.0,
        scale: seg.scale ?? 1.0,
        transform: seg.transform || { x: 0.0, y: 0.0 },
        renderIndex: 0,
        trackRenderIndex: trackIdx,
        transitionId,
      })
    );
    cursorUs += seg.tgtDurUs;
  }

  const outroSpec = resolveMediaSpec(config, config.outro);
  const outroLocalId = ensureMetaVideoEntry(outroSpec);
  const outroMat = createVideoMaterialObj(nextUuid, { ...outroSpec, type: 'video', localMaterialId: outroLocalId });
  materials.videos.push(outroMat);

  const outroStartUs =
    typeof config.outro.tgtStartUs === 'number' && Math.abs(config.outro.tgtStartUs - cursorUs) <= 2
      ? config.outro.tgtStartUs
      : cursorUs;
  const outroDurUs = config.outro.tgtDurUs ?? outroSpec.durUs;
  if ((config.outro.srcStartUs ?? 0) + (config.outro.srcDurUs ?? outroDurUs) > outroSpec.durUs) {
    throw new Error(`Outro range exceeds material duration (${outroSpec.durUs})`);
  }

  track0Segments.push(
    makeVideoSegment(materials, nextUuid, {
      materialId: outroMat.id,
      srcStartUs: config.outro.srcStartUs ?? 0,
      srcDurUs: config.outro.srcDurUs ?? outroDurUs,
      tgtStartUs: outroStartUs,
      tgtDurUs: outroDurUs,
      volume: config.outro.volume ?? 1.0,
      scale: 1.0,
      transform: { x: 0.0, y: 0.0 },
      renderIndex: 0,
      trackRenderIndex: trackIdx,
    })
  );

  const totalDurationUs = outroStartUs + outroDurUs;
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

  // Track 1: Masked Overlays (Thumb Hero + Optional Split-Screen top overlays)
  const track1Segments = [];
  const heroSpec = { ...config.thumbnail.heroLayer, type: 'photo', durUs: 10800000000 };
  const heroLocalId = ensureMetaVideoEntry(heroSpec);
  const heroMat = createVideoMaterialObj(nextUuid, { ...heroSpec, localMaterialId: heroLocalId });
  materials.videos.push(heroMat);
  const heroScale = heroSpec.scale ?? 1.05;
  const heroY = heroSpec.transform?.y ?? 0.58;
  const heroCenterY =
    typeof heroSpec.mask?.centerY === 'number'
      ? heroSpec.mask.centerY
      : calcSplitMaskCenterY(heroScale, heroY, heroSpec.seamFrac ?? 0.581);
  const heroMaskId = addMaskMaterial(materials, nextUuid, {
    ...(heroSpec.mask || {}),
    centerY: heroCenterY,
  });
  const heroSegId = nextUuid();
  maskedSegmentIds.push(heroSegId);
  track1Segments.push(
    makeVideoSegment(materials, nextUuid, {
      segId: heroSegId,
      materialId: heroMat.id,
      srcStartUs: 0,
      srcDurUs: thumbDurUs,
      tgtStartUs: 0,
      tgtDurUs: thumbDurUs,
      volume: 0.0,
      scale: heroScale,
      transform: heroSpec.transform || { x: 0.2, y: heroY },
      renderIndex: 1,
      trackRenderIndex: trackIdx,
      maskId: heroMaskId,
    })
  );

  for (const ov of config.splitOverlays || []) {
    const ovSpec = resolveMediaSpec(config, ov);
    if (ov.srcStartUs < 0 || ov.srcStartUs + ov.durUs > ovSpec.durUs) {
      throw new Error(`Split overlay out of bounds: ${ov.srcStartUs} + ${ov.durUs} > ${ovSpec.durUs}`);
    }
    const ovLocalId = ensureMetaVideoEntry(ovSpec);
    const ovMat = createVideoMaterialObj(nextUuid, { ...ovSpec, type: 'video', localMaterialId: ovLocalId });
    materials.videos.push(ovMat);
    const ovScale = ov.scale ?? 1.0;
    const ovY = ov.transform?.y ?? 0.5;
    const ovCenterY =
      typeof ov.mask?.centerY === 'number'
        ? ov.mask.centerY
        : calcSplitMaskCenterY(ovScale, ovY, ov.seamFrac ?? 0.46);
    const ovMaskId = addMaskMaterial(materials, nextUuid, {
      ...(ov.mask || {}),
      centerY: ovCenterY,
      feather: ov.feather ?? ov.mask?.feather ?? 0.3,
    });
    const ovSegId = nextUuid();
    maskedSegmentIds.push(ovSegId);
    track1Segments.push(
      makeVideoSegment(materials, nextUuid, {
        segId: ovSegId,
        materialId: ovMat.id,
        srcStartUs: ov.srcStartUs,
        srcDurUs: ov.durUs,
        tgtStartUs: ov.startUs,
        tgtDurUs: ov.durUs,
        volume: 0.0,
        scale: ovScale,
        transform: ov.transform || { x: 0.0, y: ovY },
        renderIndex: 1,
        trackRenderIndex: trackIdx,
        maskId: ovMaskId,
      })
    );
  }

  tracks.push({
    id: nextUuid(),
    type: 'video',
    segments: track1Segments,
    flag: 2,
    attribute: 0,
    name: '',
    is_default_name: true,
  });
  trackIdx += 1;

  // Track 2: HuyK Cutout PNG
  const huykSpec = { ...config.thumbnail.huykCutoutLayer, type: 'photo', durUs: 10800000000 };
  const huykLocalId = ensureMetaVideoEntry(huykSpec);
  const huykMat = createVideoMaterialObj(nextUuid, { ...huykSpec, localMaterialId: huykLocalId });
  materials.videos.push(huykMat);
  tracks.push({
    id: nextUuid(),
    type: 'video',
    segments: [
      makeVideoSegment(materials, nextUuid, {
        materialId: huykMat.id,
        srcStartUs: 0,
        srcDurUs: thumbDurUs,
        tgtStartUs: 0,
        tgtDurUs: thumbDurUs,
        volume: 0.0,
        scale: huykSpec.scale ?? 0.75,
        transform: huykSpec.transform || { x: 0.1, y: -0.26 },
        renderIndex: 2,
        trackRenderIndex: trackIdx,
      }),
    ],
    flag: 2,
    attribute: 0,
    name: '',
    is_default_name: true,
  });
  trackIdx += 1;

  // Track 3: Orange @Huyk Sidebar PNG (MUST render above Track 2)
  const sidebarSpec = { ...config.thumbnail.orangeSidebarLayer, type: 'photo', durUs: 10800000000 };
  const sidebarLocalId = ensureMetaVideoEntry(sidebarSpec);
  const sidebarMat = createVideoMaterialObj(nextUuid, { ...sidebarSpec, localMaterialId: sidebarLocalId });
  materials.videos.push(sidebarMat);
  tracks.push({
    id: nextUuid(),
    type: 'video',
    segments: [
      makeVideoSegment(materials, nextUuid, {
        materialId: sidebarMat.id,
        srcStartUs: 0,
        srcDurUs: thumbDurUs,
        tgtStartUs: 0,
        tgtDurUs: thumbDurUs,
        volume: 0.0,
        scale: sidebarSpec.scale ?? 1.0,
        transform: sidebarSpec.transform || { x: 0.0, y: 0.0 },
        renderIndex: 3,
        trackRenderIndex: trackIdx,
      }),
    ],
    flag: 2,
    attribute: 0,
    name: '',
    is_default_name: true,
  });
  trackIdx += 1;

  // Track 4 (Optional): Subtitles (Vietnamese 5pt white)
  const subtitles = config.subtitles || [];
  const subStyle = config.subtitleStyle || {};
  if (subtitles.length > 0) {
    const subSegments = [];
    for (let i = 0; i < subtitles.length; i += 1) {
      const cue = subtitles[i];
      if (/huy\s*ca/i.test(cue.text)) {
        throw new Error(`Subtitle #${i + 1} contains banned typo "Huy CA": "${cue.text}"`);
      }
      if (cue.startUs < 0 || cue.startUs + cue.durUs > outroStartUs + 50000) {
        throw new Error(
          `Subtitle #${i + 1} extends past Outro boundary (${cue.startUs + cue.durUs} > ${outroStartUs})`
        );
      }
      const { materialId, animId } = addTextMaterialObj(materials, nextUuid, {
        kind: 'subtitle',
        text: cue.text,
        fontPath: subStyle.fontPath ?? 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf',
        fontSize: subStyle.fontSize ?? 5.0,
        colorRgb: subStyle.colorRgb || [1.0, 1.0, 1.0],
        colorHex: '#ffffff',
        strokeColorRgb: subStyle.strokeColorRgb || [0.0, 0.0, 0.0],
        strokeWidth: subStyle.strokeWidth ?? 0.10000000149011612,
        borderWidth: subStyle.strokeWidth ?? 0.10000000149011612,
        language: subStyle.language || 'vi-VN',
        groupId: subStyle.groupId || 'vi-VN_1796187596815',
      });
      subSegments.push(
        makeTextSegment(nextUuid, {
          materialId,
          animId,
          startUs: cue.startUs,
          durUs: cue.durUs,
          transform: { x: 0.0, y: subStyle.y ?? -0.46875 },
          renderIndex: 14000 + i,
          trackRenderIndex: trackIdx,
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

  // Track 5: Thumbnail Title (Green #00ff18 UTM Bebas)
  const titleCfg = config.thumbnail.title;
  const titleMatRefs = addTextMaterialObj(materials, nextUuid, {
    kind: 'text',
    text: titleCfg.text,
    fontPath: titleCfg.fontPath,
    fontSize: titleCfg.fontSize ?? 13.0,
    colorHex: titleCfg.colorHex || '#00ff18',
    colorRgb: titleCfg.colorRgb || [0.0, 1.0, 0.0941176488995552],
    strokeColorRgb: titleCfg.strokeColorRgb || [0.0, 0.0, 0.0],
    strokeWidth: titleCfg.strokeWidth ?? 0.0599999986588955,
    borderWidth: titleCfg.borderWidth ?? 0.08,
  });
  tracks.push({
    id: nextUuid(),
    type: 'text',
    segments: [
      makeTextSegment(nextUuid, {
        materialId: titleMatRefs.materialId,
        animId: titleMatRefs.animId,
        startUs: 0,
        durUs: thumbDurUs,
        transform: titleCfg.transform || { x: 0.0925925925925926, y: -0.3645833333333333 },
        renderIndex: 14000,
        trackRenderIndex: trackIdx,
      }),
    ],
    flag: 0,
    attribute: 0,
    name: '',
    is_default_name: true,
  });
  trackIdx += 1;

  // Track 6: Continuous Original VO+BGM Audio
  const voCfg = config.voiceover;
  const voMedia = resolveMediaSpec(config, voCfg);
  if (voCfg.srcStartUs < 0 || voCfg.srcStartUs + voCfg.srcDurUs > voMedia.durUs) {
    throw new Error(`Voiceover range exceeds material duration: ${voCfg.srcStartUs} + ${voCfg.srcDurUs} > ${voMedia.durUs}`);
  }
  const voLocalId = ensureMetaVideoEntry(voMedia, voCfg.localId || '');
  const voSeg = addAudioMaterialAndSegment(materials, nextUuid, {
    uniqueId: voCfg.uniqueId || md5Hex(voMedia.path),
    type: 'video_original_sound',
    name: (voMedia.name || path.basename(voMedia.path)).replace(/\.[^.]+$/, ''),
    durUs: voMedia.durUs,
    path: voMedia.path,
    localMaterialId: voLocalId,
    srcStartUs: voCfg.srcStartUs,
    srcDurUs: voCfg.srcDurUs,
    tgtStartUs: voCfg.tgtStartUs ?? thumbDurUs,
    tgtDurUs: voCfg.tgtDurUs ?? voCfg.srcDurUs,
    volume: voCfg.volume ?? 1.0,
    trackRenderIndex: trackIdx,
  });
  tracks.push({
    id: nextUuid(),
    type: 'audio',
    segments: [voSeg],
    flag: 0,
    attribute: 0,
    name: '',
    is_default_name: true,
  });
  trackIdx += 1;

  // Track 7: Outro SFX
  const sfxSegments = [];
  for (const sfx of config.outro?.sfx || []) {
    if (sfx.srcStartUs < 0 || sfx.srcStartUs + sfx.srcDurUs > sfx.durUs) {
      throw new Error(`SFX "${sfx.name}" range exceeds duration (${sfx.durUs})`);
    }
    const isCacheSound = sfx.type === 'sound';
    if (!isCacheSound) {
      ensureMetaAudioEntry(sfx, 'music');
    }
    sfxSegments.push(
      addAudioMaterialAndSegment(materials, nextUuid, {
        type: sfx.type || 'music',
        name: sfx.name,
        durUs: sfx.durUs,
        path: sfx.path,
        categoryName: isCacheSound ? 'Yêu thích' : '',
        categoryId: isCacheSound ? '-100' : '',
        appId: isCacheSound ? 1775 : 0,
        effectId: sfx.effectId || '',
        srcStartUs: sfx.srcStartUs,
        srcDurUs: sfx.srcDurUs,
        tgtStartUs: sfx.tgtStartUs,
        tgtDurUs: sfx.tgtDurUs,
        volume: sfx.volume ?? 1.0,
        trackRenderIndex: trackIdx,
      })
    );
  }
  tracks.push({
    id: nextUuid(),
    type: 'audio',
    segments: sfxSegments,
    flag: 0,
    attribute: 0,
    name: '',
    is_default_name: true,
  });

  const draftId = config.project?.draftId || nextUuid();
  const draftContentId = config.project?.draftContentId || nextUuid();
  const draftName = config.project?.draftName || 'A4 Generated Project';

  const draftContent = {
    id: draftContentId,
    version: 360000,
    new_version: '195.0.0',
    name: '',
    duration: totalDurationUs,
    create_time: 0,
    update_time: 0,
    fps: config.project?.fps ?? 30.0,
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
      width: config.project?.width ?? 1080,
      height: config.project?.height ?? 1920,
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

  // Validate all segment material references exist in materials before chunking
  const allMaterialIds = collectReferencedIds(draftContent);
  for (let t = 0; t < draftContent.tracks.length; t += 1) {
    for (const seg of draftContent.tracks[t].segments) {
      if (!allMaterialIds.has(seg.material_id)) {
        throw new Error(`Track ${t} segment ${seg.id} missing material_id ${seg.material_id}`);
      }
      for (const refId of seg.extra_material_refs) {
        if (!allMaterialIds.has(refId)) {
          throw new Error(`Track ${t} segment ${seg.id} missing extra_material_ref ${refId}`);
        }
      }
    }
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const nowUs = nowSec * 1000000;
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
    draft_segment_extra_info: maskedSegmentIds.map((segId) => ({
      extra_mask_aspect_ratio_locked: false,
      extra_segmend_id: segId,
    })),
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
  // Ensure Append-newline reassembly parses identically!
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
    stats: {
      draftName,
      totalDurationUs,
      bodyCutCount: bodySegments.length,
      subtitleCount: subtitles.length,
      splitOverlayCount: (config.splitOverlays || []).length,
      maskedSegmentCount: maskedSegmentIds.length,
      trackCount: tracks.length,
      chunkCount: chunks.length,
      draftJsonBytes: Buffer.byteLength(draftJson, 'utf8'),
      checkedDiskFiles: checkedPaths.length,
    },
  };
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.config || !args.outDir) {
    printHelp();
    process.exit(args.help ? 0 : 1);
  }

  const configPath = path.resolve(args.config);
  const outDir = path.resolve(args.outDir);
  const chunksDir = path.join(outDir, 'chunks');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

  const built = buildDraftPackage(config, {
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
    JSON.stringify(built.stats, null, 2),
    'utf8'
  );

  // Remove stale chunk files before writing fresh ones
  for (const existing of fs.readdirSync(chunksDir)) {
    if (/^dc_part_\d+\.txt$/.test(existing)) {
      fs.unlinkSync(path.join(chunksDir, existing));
    }
  }
  built.chunks.forEach((chunk, idx) => {
    fs.writeFileSync(path.join(chunksDir, `dc_part_${idx + 1}.txt`), chunk, 'utf8');
  });

  console.log('[PASS] Built CapCut A4 draft package:', built.stats);
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]).toLowerCase() : '';
if (invokedPath && invokedPath === path.resolve(fileURLToPath(import.meta.url)).toLowerCase()) {
  main();
}
