#!/usr/bin/env node
/**
 * Builds CapCut Desktop v9.9.0 A2 Draft for:
 *   "8 - nhẫn kim tiền đeo ngón nào"
 *
 * Architecture:
 *   - 2-frame Official HuyK 5-Layer Thumbnail (0 .. 66,666 us)
 *   - 16 fresh, 2fps-verified, 100% zero-text 1080x1920@30fps Douyin B-roll cuts
 *     (66,666 .. 28,433,332 us = exact 28.367s original body duration)
 *     mixing both "nhẫn kim tiền đính đá" & "nhẫn kim tiền không đính đá"
 *     matched literally to every spoken finger (ngón trỏ, ngón giữa, ngón áp út,
 *     ngón út, nam tay trái, nữ tay phải)
 *   - Official Outro E:/Outtro/0716 (1).mov (28,433,332 .. 30,666,665 us) with
 *     "Kéo vào" transition + WhooshCartoon SFX at outro - 0.233s
 *   - Lossless trimmed original voice+BGM audio (66,666 .. 28,433,332 us, 1.0x)
 *   - Mandatory A2 UTM Bebas 5.0pt ALL CAPS #FFFFFF subtitles at y=-0.48 (<= 8 words/line)
 *   - Modern A2 Editorial Highlight Callouts (2 tracks: frosted pill badge + multi-color headline)
 *   - Comma-safe <= 14,500 byte chunks (dc_part_1..N.txt) for 1-in-1 AppData write
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const DRAFT_ID = 'BE00754F-7D66-4e30-A18B-04BDACF2360A';
const DRAFT_NAME = '8 - nhẫn kim tiền đeo ngón nào';
const DRAFT_FOLD_PATH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Projects/com.lveditor.draft/8 - nhẫn kim tiền đeo ngón nào';
const CUTS_DIR = 'D:/K4/T12/8/A2 - nhẫn kim tiền nên đeo ngón nào/source_fresh/cuts_clean';
const PROJ_DIR = 'D:/K4/T12/8/A2 - nhẫn kim tiền nên đeo ngón nào';
const OUT_DIR = 'C:/Users/dochu/.gemini/antigravity/brain/0a43412f-738d-4138-ade5-3dd793cb9042/scratch/build_8_nhan_kim_tien';
const FFMPEG_BIN = 'D:/video AI/huyk-vien-chi-bao/video-studio/node_modules/ffmpeg-static/ffmpeg.exe';

const THUMB_US = 66666;        // 2 frames @ 30fps (matches 8 - xếp hạng đá quý & HuyK standard)
const BODY_US = 28366666;      // Exact trimmed body duration
const OUTRO_US = 2233333;      // E:/Outtro/0716 (1).mov
const TOTAL_US = THUMB_US + BODY_US + OUTRO_US; // 30,666,665 us
const CHUNK_MAX_BYTES = 14500;
const SEED = 'capcut-8-nhan-kim-tien-a2-v1';

const FONT_BEBAS = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf';
const FONT_AVO_BOLD = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM AvoBold.ttf';
const FONT_HELVE_BOLD = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM HelveBold.ttf';

const ASSET_THUMB_HERO = `${CUTS_DIR}/thumb_hero_coin_ring.jpg`;
const ASSET_HUYK_CUTOUT = 'E:/Ảnh THUM OK/ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png';
const ASSET_ORANGE_BAR = 'E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png';
const ASSET_OUTRO = 'E:/Outtro/0716 (1).mov';
const ASSET_AUDIO = `${CUTS_DIR}/audio_orig_trimmed.wav`;
const ASSET_WHOOSH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/3f571711043595f7100c74eb6c88ab39.mp3';
const EFFECT_KEO_VAO_PATH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32';
const MASK_TACH_PATH = 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/1068046536/4c6a0ef5de6a844342d40330e00c59eb';

// 16 verified 1080x1920@30fps clean B-roll cuts summing to exactly 28,366,666 us
const BODY_CUTS = [
  { file: 'c01_hook_plain_4k.mp4',      durUs: 1500000, desc: 'A2-Broll-01-Hook-KhongDinhDa' },
  { file: 'c02_hook_studded_4k.mp4',    durUs: 1766666, desc: 'A2-Broll-02-Hook-DinhDa' },
  { file: 'c03_ngon_tro_plain.mp4',     durUs: 2133334, desc: 'A2-Broll-03-NgonTro-KhongDinhDa' },
  { file: 'c04_tu_tin_studded.mp4',     durUs: 1100000, desc: 'A2-Broll-04-TuTin-DinhDa' },
  { file: 'c05_lanh_dao_studded.mp4',   durUs: 1400000, desc: 'A2-Broll-05-NgonTro-DinhDa' },
  { file: 'c06_su_nghiep_plain.mp4',    durUs: 1500000, desc: 'A2-Broll-06-NgonTro-NguDe' },
  { file: 'c07_ngon_giua_plain.mp4',    durUs: 2366666, desc: 'A2-Broll-07-NgonGiua-KhongDinhDa' },
  { file: 'c08_tich_luy_plain.mp4',     durUs: 1100000, desc: 'A2-Broll-08-TichLuy-KhongDinhDa' },
  { file: 'c09_tai_loc_studded.mp4',    durUs: 1233334, desc: 'A2-Broll-09-TaiLoc-DinhDa' },
  { file: 'c10_ap_ut_plain.mp4',        durUs: 2233333, desc: 'A2-Broll-10-NgonApUt-KhongDinhDa' },
  { file: 'c11_tinh_duyen_studded.mp4', durUs: 1600000, desc: 'A2-Broll-11-TinhDuyen-DinhDaTron' },
  { file: 'c12_may_man_plain.mp4',      durUs: 1066667, desc: 'A2-Broll-12-NgonApUt-KhongDinhDa' },
  { file: 'c13_ngon_ut_plain.mp4',      durUs: 2300000, desc: 'A2-Broll-13-NgonUt-KhongDinhDa' },
  { file: 'c14_quy_nhan_plain.mp4',     durUs: 2466666, desc: 'A2-Broll-14-QuyNhan-KhongDinhDa' },
  { file: 'c15_nam_tay_trai_stud.mp4',  durUs: 2233334, desc: 'A2-Broll-15-NamTayTrai-DinhDa' },
  { file: 'c16_nu_tay_phai_stud.mp4',   durUs: 2366666, desc: 'A2-Broll-16-NuTayPhai-DinhDa' },
];

// Mandatory A2 UTM Bebas 5.0pt ALL CAPS #FFFFFF subtitles at y=-0.48 (every line <= 8 words!)
const SUBTITLES = [
  { startS: 0.000, endS: 1.500, text: 'NHẪN KIM TIỀN ĐEO NGÓN NÀO' },
  { startS: 1.500, endS: 3.267, text: 'ĐỂ THU HÚT TÀI LỘC VÀ MAY MẮN?' },
  { startS: 3.267, endS: 5.400, text: 'NGÓN TRỎ HỢP NGƯỜI MỆNH HỎA VÀ THỔ' },
  { startS: 5.400, endS: 6.800, text: 'GIÚP TĂNG THÊM SỰ TỰ TIN' },
  { startS: 6.800, endS: 7.900, text: 'KHẢ NĂNG LÃNH ĐẠO' },
  { startS: 7.900, endS: 9.400, text: 'VÀ MỞ RỘNG CƠ HỘI SỰ NGHIỆP' },
  { startS: 9.400, endS: 11.767, text: 'NGÓN GIỮA DÀNH CHO MỆNH THỔ VÀ KIM' },
  { startS: 11.767, endS: 12.867, text: 'GIÚP TÍCH LŨY CỦA CẢI' },
  { startS: 12.867, endS: 14.100, text: 'THU HÚT TÀI LỘC' },
  { startS: 14.100, endS: 16.333, text: 'NGÓN ÁP ÚT HỢP MỆNH KIM VÀ THỦY' },
  { startS: 16.333, endS: 17.933, text: 'GIÚP ĐƯỜNG TÌNH DUYÊN THÊM SUÔN SẺ' },
  { startS: 17.933, endS: 19.000, text: 'VÀ MAY MẮN' },
  { startS: 19.000, endS: 21.300, text: 'NGÓN ÚT HỢP NGƯỜI MỆNH MỘC VÀ THỦY' },
  { startS: 21.300, endS: 23.767, text: 'GẶP NHIỀU QUÝ NHÂN VÀ CƠ HỘI MỚI' },
  { startS: 23.767, endS: 26.000, text: 'CUỐI CÙNG NÊN NHỚ NAM ĐEO TAY TRÁI' },
  { startS: 26.000, endS: 28.367, text: 'CÒN NỮ THÌ ĐEO TAY PHẢI NHÉ' },
];

// Modern A2 Editorial Highlight Callouts (2 tracks: frosted pill badge + crisp multi-color headline)
const EDITORIAL_CALLOUTS = [
  {
    startS: 0.06, endS: 3.20,
    badge: 'PHONG THỦY ĐEO NHẪN',
    headline: 'NHẪN KIM TIỀN ĐEO NGÓN NÀO?',
    accentSubstr: 'NHẪN KIM TIỀN',
    accentHex: '#FFE066',
  },
  {
    startS: 3.30, endS: 9.33,
    badge: 'NGÓN TRỎ',
    headline: 'MỆNH HỎA & THỔ',
    accentSubstr: 'HỎA & THỔ',
    accentHex: '#FF9F68',
  },
  {
    startS: 9.43, endS: 14.03,
    badge: 'NGÓN GIỮA',
    headline: 'MỆNH THỔ & KIM',
    accentSubstr: 'THỔ & KIM',
    accentHex: '#FFE066',
  },
  {
    startS: 14.13, endS: 18.93,
    badge: 'NGÓN ÁP ÚT',
    headline: 'MỆNH KIM & THỦY',
    accentSubstr: 'KIM & THỦY',
    accentHex: '#7CE8FF',
  },
  {
    startS: 19.03, endS: 23.70,
    badge: 'NGÓN ÚT',
    headline: 'MỆNH MỘC & THỦY',
    accentSubstr: 'MỘC & THỦY',
    accentHex: '#7BF1A8',
  },
  {
    startS: 23.80, endS: 28.30,
    badge: 'LƯU Ý ĐEO NHẪN',
    headline: 'NAM TAY TRÁI · NỮ TAY PHẢI',
    accentSubstr: 'TAY TRÁI',
    accentHex: '#FFE066',
    accent2Substr: 'TAY PHẢI',
    accent2Hex: '#FF9F68',
  },
];

function createUuidGen(seed) {
  let c = 1;
  return () => {
    const h = crypto.createHash('sha256').update(`${seed}:${c++}`).digest('hex').toUpperCase();
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16).toLowerCase()}-A${h.slice(17, 20)}-${h.slice(20, 32)}`;
  };
}

function createMetaIdGen(seed) {
  let c = 1;
  return () => {
    const h = crypto.createHash('sha256').update(`meta:${seed}:${c++}`).digest('hex');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
  };
}

function md5Hex(s) {
  return crypto.createHash('md5').update(String(s)).digest('hex');
}

function hexToRgb(hex) {
  const c = String(hex).replace('#', '');
  return [
    parseInt(c.slice(0, 2), 16) / 255,
    parseInt(c.slice(2, 4), 16) / 255,
    parseInt(c.slice(4, 6), 16) / 255,
  ];
}

function createEmptyMaterials() {
  return {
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
}

function addVideoMaterial(materials, nextUuid, spec) {
  const id = nextUuid();
  const isPhoto = spec.type === 'photo';
  materials.videos.push({
    id,
    unique_id: md5Hex(`${spec.path}:${spec.type}:${spec.width}x${spec.height}`),
    type: spec.type || 'video',
    duration: isPhoto ? 10800000000 : spec.durUs,
    path: spec.path,
    media_path: '',
    local_id: '',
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
    material_name: path.basename(spec.path),
    material_url: '',
    crop: {
      upper_left_x: 0.0, upper_left_y: 0.0, upper_right_x: 1.0, upper_right_y: 0.0,
      lower_left_x: 0.0, lower_left_y: 1.0, lower_right_x: 1.0, lower_right_y: 1.0,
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
    video_mask_stroke: { resource_id: '', path: '', type: '', color: '', size: 0.0, alpha: 0.0, distance: 0.0, texture: 0.0, horizontal_shift: 0.0, vertical_shift: 0.0 },
    video_mask_shadow: { resource_id: '', path: '', color: '', alpha: 0.0, blur: 0.0, distance: 0.0, angle: 0.0 },
    pre_applied_vip_materials: [],
    workflow_node_id: '',
  });
  return id;
}

function addVideoHelpers(materials, nextUuid, speedVal = 1.0, extraIds = []) {
  const speedId = nextUuid();
  const placeholderId = nextUuid();
  const canvasId = nextUuid();
  const channelId = nextUuid();
  const colorId = nextUuid();
  const vocalId = nextUuid();
  materials.speeds.push({ id: speedId, type: 'speed', mode: 0, speed: speedVal, curve_speed: null });
  materials.placeholder_infos.push({ id: placeholderId, type: 'placeholder_info', meta_type: 'none', res_path: '', res_text: '', error_path: '', error_text: '' });
  materials.canvases.push({ id: canvasId, type: 'canvas_color', color: '', blur: 0.0, image: '', album_image: '', image_id: '', image_name: '', source_platform: 0, team_id: '' });
  materials.sound_channel_mappings.push({ id: channelId, type: '', audio_channel_mapping: 0, is_config_open: false });
  materials.material_colors.push({ id: colorId, is_color_clip: false, is_gradient: false, solid_color: '', gradient_colors: [], gradient_percents: [], gradient_angle: 90.0, width: 0.0, height: 0.0 });
  materials.vocal_separations.push({ id: vocalId, type: 'vocal_separation', choice: 0, removed_sounds: [], time_range: null, production_path: '', final_algorithm: '', enter_from: '' });
  return [speedId, placeholderId, canvasId, channelId, colorId, vocalId, ...extraIds];
}

function makeVideoSegment(materials, nextUuid, opts) {
  const refs = addVideoHelpers(materials, nextUuid, opts.speed ?? 1.0, opts.extraRefs || []);
  return {
    id: opts.segId || nextUuid(),
    source_timerange: { start: opts.srcStartUs ?? 0, duration: opts.srcDurUs },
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
      transform: { x: opts.x ?? 0.0, y: opts.y ?? 0.0 },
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
    lumi_occlusion: null,
  };
}

function addTextMaterial(materials, nextUuid, opts) {
  const id = nextUuid();
  const animId = nextUuid();
  const isSub = opts.kind === 'subtitle';
  const colorHex = opts.colorHex || '#FFFFFF';
  const colorRgb = hexToRgb(colorHex);
  const strokeW = opts.strokeWidth ?? (isSub ? 0.10 : 0.032);
  const borderW = opts.borderWidth ?? strokeW;
  const fontSize = opts.fontSize ?? 5.0;
  const fontPath = opts.fontPath;
  const useShadow = Boolean(opts.hasShadow);

  const makeStyle = (start, end, rgb) => {
    const entry = {
      fill: { alpha: 1.0, content: { render_type: 'solid', solid: { alpha: 1.0, color: rgb } } },
      font: { id: '', path: fontPath },
      range: [start, end],
      size: fontSize,
      useLetterColor: true,
    };
    if (strokeW > 0) {
      entry.strokes = [{ alpha: 1.0, content: { render_type: 'solid', solid: { alpha: 1.0, color: [0.0, 0.0, 0.0] } }, width: strokeW, mode: 0 }];
    }
    return entry;
  };

  let styles;
  if (Array.isArray(opts.spans) && opts.spans.length > 0) {
    styles = opts.spans.map((sp) => makeStyle(sp.start, sp.end, hexToRgb(sp.colorHex || colorHex)));
  } else {
    styles = [makeStyle(0, opts.text.length, colorRgb)];
  }

  const bgEnabled = Boolean(opts.background && (opts.background.alpha ?? 0) > 0);

  materials.texts.push({
    recognize_task_id: '', id, name: '', recognize_text: '', recognize_model: '', punc_model: '',
    type: isSub ? 'subtitle' : 'text',
    content: JSON.stringify({ text: opts.text, styles }),
    base_content: '',
    words: { start_time: [], end_time: [], text: [] },
    current_words: { start_time: [], end_time: [], text: [] },
    global_alpha: 1.0,
    combo_info: { text_templates: [] },
    caption_template_info: { resource_id: '', third_resource_id: '', resource_name: '', category_id: '', category_name: '', effect_id: '', request_id: '', path: '', is_new: false, source_platform: 0 },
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
    shadow_alpha: useShadow ? 0.58 : 0.9,
    shadow_smoothing: useShadow ? 0.65 : 0.45,
    shadow_distance: useShadow ? 4.0 : 5.0,
    shadow_point: { x: 0.6363961030678928, y: -0.6363961030678928 },
    shadow_angle: -45.0,
    shadow_thickness_projection_enable: false,
    shadow_thickness_projection_angle: 0.0,
    shadow_thickness_projection_distance: 0.0,
    border_alpha: borderW > 0 ? 1.0 : 0.0,
    border_color: '#000000',
    border_width: borderW,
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
    is_rich_text: styles.length > 1,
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
    add_type: isSub ? 1 : 0,
    operation_type: 0,
    recognize_type: 0,
    fonts: [],
    background_color: bgEnabled ? (opts.background.color || '#0E1016') : '#000000',
    background_alpha: bgEnabled ? (opts.background.alpha ?? 0.78) : 0.0,
    background_style: bgEnabled ? 1 : 0,
    background_round_radius: bgEnabled ? 0.42 : 0.0,
    background_width: bgEnabled ? 0.26 : 0.14,
    background_height: bgEnabled ? 0.22 : 0.14,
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
    line_max_width: opts.lineMaxWidth ?? 0.84,
    oneline_cutoff: false,
    cutoff_postfix: '',
    subtitle_template_original_fontsize: 0.0,
    subtitle_keywords: null,
    inner_padding: -1,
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

function buildGentleKeyframes(nextUuid, durUs, baseY) {
  if (durUs < 500000) return [];
  const fadeIn = Math.min(260000, Math.floor(durUs * 0.25));
  const fadeOut = Math.min(200000, Math.floor(durUs * 0.22));
  const slideY = 0.020;
  const pt = (offset, val) => ({
    id: nextUuid(),
    time_offset: Math.round(offset),
    values: [Number(val.toFixed(4))],
    curveType: 'Line',
    graphID: '',
    left_control: { x: 0, y: 0 },
    right_control: { x: 0, y: 0 },
  });
  return [
    {
      id: nextUuid(),
      property_type: 'KFTypeAlpha',
      material_id: '',
      keyframe_list: [
        pt(0, 0.0),
        pt(fadeIn * 0.5, 0.72),
        pt(fadeIn, 1.0),
        pt(durUs - fadeOut, 1.0),
        pt(durUs - fadeOut * 0.45, 0.35),
        pt(durUs, 0.0),
      ],
    },
    {
      id: nextUuid(),
      property_type: 'KFTypePositionY',
      material_id: '',
      keyframe_list: [
        pt(0, baseY - slideY),
        pt(fadeIn * 0.45, baseY - slideY * 0.25),
        pt(fadeIn, baseY),
      ],
    },
  ];
}

function makeTextSegment(nextUuid, opts) {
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
      scale: { x: opts.scale ?? 1.0, y: opts.scale ?? 1.0 },
      rotation: 0.0,
      rotation3d: [],
      transform: { x: opts.x ?? 0.0, y: opts.y ?? 0.0 },
      flip: { vertical: false, horizontal: false },
      alpha: 1.0,
    },
    uniform_scale: { on: true, value: 1.0 },
    material_id: opts.materialId,
    extra_material_refs: [opts.animId],
    render_index: opts.renderIndex ?? 14000,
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
    common_keyframes: opts.commonKeyframes || [],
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
    lumi_occlusion: null,
  };
}

function buildMultiColorSpans(text, baseHex, accents) {
  // Split string into clean non-overlapping ranges matching accent substrings
  const markers = [];
  for (const acc of accents) {
    if (!acc.substr) continue;
    const idx = text.indexOf(acc.substr);
    if (idx >= 0) markers.push({ start: idx, end: idx + acc.substr.length, colorHex: acc.hex });
  }
  markers.sort((a, b) => a.start - b.start);
  const spans = [];
  let cur = 0;
  for (const m of markers) {
    if (m.start > cur) spans.push({ start: cur, end: m.start, colorHex: baseHex });
    spans.push({ start: m.start, end: m.end, colorHex: m.colorHex });
    cur = m.end;
  }
  if (cur < text.length) spans.push({ start: cur, end: text.length, colorHex: baseHex });
  return spans;
}

function splitJsonAtSafeCommas(jsonStr, maxBytes) {
  const chunks = [];
  let start = 0;
  let lastSafe = -1;
  let inStr = false;
  let esc = false;
  for (let i = 0; i < jsonStr.length; i++) {
    const ch = jsonStr[i];
    if (esc) { esc = false; continue; }
    if (ch === '\\' && inStr) { esc = true; continue; }
    if (ch === '"') { inStr = !inStr; continue; }
    if (!inStr && ch === ',') {
      if (Buffer.byteLength(jsonStr.slice(start, i + 1), 'utf8') <= maxBytes) {
        lastSafe = i + 1;
      } else {
        if (lastSafe <= start) throw new Error(`Token exceeds maxBytes=${maxBytes} near ${start}`);
        chunks.push(jsonStr.slice(start, lastSafe));
        start = lastSafe;
        lastSafe = Buffer.byteLength(jsonStr.slice(start, i + 1), 'utf8') <= maxBytes ? i + 1 : -1;
      }
    }
  }
  if (start < jsonStr.length) {
    const tail = jsonStr.slice(start);
    if (Buffer.byteLength(tail, 'utf8') > maxBytes) {
      if (lastSafe > start) {
        chunks.push(jsonStr.slice(start, lastSafe));
        chunks.push(jsonStr.slice(lastSafe));
      } else {
        throw new Error(`Final chunk exceeds maxBytes=${maxBytes}`);
      }
    } else {
      chunks.push(tail);
    }
  }
  return chunks;
}

function renderStandaloneThumbnail() {
  const outThumb = `${PROJ_DIR}/thumb_nhan-kim-tien.jpg`;
  const tmpFont = `${OUT_DIR}/utm_bebas.ttf`;
  fs.copyFileSync(FONT_BEBAS, tmpFont);
  // 5-layer preview matching our CapCut thumbnail layout:
  // 1. Dark zoomed corner BG from hero
  // 2. Hero coin ring positioned cleanly in upper half above HuyK's head with soft linear bottom fade
  // 3. HuyK cutout underneath (scale 0.75, bottom aligned)
  // 4. Official orange left sidebar on top
  // 5. UTM Bebas neon green #00FF18 title with black stroke
  const fc = [
    '[0:v]crop=360:640:680:0,scale=1080:1920:flags=lanczos[bg]',
    '[0:v]scale=1080:1920:flags=lanczos,crop=1080:1080:0:460,format=rgba,geq=r=\'r(X,Y)\':g=\'g(X,Y)\':b=\'b(X,Y)\':a=\'if(gt(Y,760),max(0,255*(1-(Y-760)/300)),255)\'[hero]',
    '[bg][hero]overlay=x=0:y=0[l1]',
    '[1:v]scale=810:-1:flags=lanczos[huyk]',
    '[l1][huyk]overlay=x=210:y=H-h+120[l2]',
    '[2:v]scale=1080:1920:flags=lanczos[bar]',
    '[l2][bar]overlay=x=0:y=0[l3]',
    `[l3]drawtext=fontfile='${tmpFont.replace(/:/g, '\\:')}':text='NHẪN KIM TIỀN':fontcolor=#00FF18:borderw=10:bordercolor=black:fontsize=148:x=(w-text_w)/2+50:y=1170,drawtext=fontfile='${tmpFont.replace(/:/g, '\\:')}':text='ĐEO NGÓN NÀO':fontcolor=#00FF18:borderw=10:bordercolor=black:fontsize=148:x=(w-text_w)/2+50:y=1330[out]`
  ].join(';');

  execFileSync(FFMPEG_BIN, [
    '-y',
    '-i', ASSET_THUMB_HERO,
    '-i', ASSET_HUYK_CUTOUT,
    '-i', ASSET_ORANGE_BAR,
    '-filter_complex', fc,
    '-map', '[out]', '-frames:v', '1', '-q:v', '2',
    outThumb,
  ], { stdio: 'pipe' });
  console.log('Rendered standalone Thumbnail preview ->', outThumb);
}

function main() {
  // 1. Verify 100% of external media & fonts exist on disk
  const diskFiles = [
    FONT_BEBAS, FONT_AVO_BOLD, FONT_HELVE_BOLD,
    ASSET_THUMB_HERO, ASSET_HUYK_CUTOUT, ASSET_ORANGE_BAR, ASSET_OUTRO, ASSET_AUDIO,
    ...BODY_CUTS.map((c) => `${CUTS_DIR}/${c.file}`),
  ];
  for (const fp of diskFiles) {
    if (!fs.existsSync(fp)) throw new Error(`Missing required file on disk: ${fp}`);
  }
  const sumBody = BODY_CUTS.reduce((a, c) => a + c.durUs, 0);
  if (sumBody !== BODY_US) throw new Error(`Body sum mismatch: ${sumBody} !== ${BODY_US}`);

  const nextUuid = createUuidGen(SEED);
  const nextMetaId = createMetaIdGen(SEED);
  const materials = createEmptyMaterials();
  const tracks = [];
  const metaVideoEntries = [];
  const metaAudioEntries = [];
  const segmentExtraInfo = [];
  const nowSec = Math.floor(Date.now() / 1000);
  const nowUs = Date.now() * 1000;

  const regMetaVideo = (filePath, width, height, durUs, isPhoto) => {
    const lid = nextMetaId();
    metaVideoEntries.push({
      ai_group_type: '', create_time: nowSec, duration: isPhoto ? 5000000 : durUs,
      enter_from: 0, extra_info: path.basename(filePath), file_Path: filePath,
      height, id: lid, import_time: nowSec, import_time_ms: nowUs, item_source: 1,
      material_color_tag: '', md5: '', metetype: isPhoto ? 'photo' : 'video',
      roughcut_time_range: { duration: isPhoto ? 5000000 : durUs, start: 0 },
      sub_time_range: { duration: -1, start: -1 }, type: 0, width,
    });
    return lid;
  };

  const regMetaAudio = (filePath, durUs) => {
    const lid = nextMetaId();
    metaAudioEntries.push({
      ai_group_type: '', create_time: nowSec, duration: durUs,
      enter_from: 0, extra_info: path.basename(filePath), file_Path: filePath,
      height: 0, id: lid, import_time: nowSec, import_time_ms: nowUs, item_source: 1,
      material_color_tag: '', md5: '', metetype: 'music',
      roughcut_time_range: { duration: durUs, start: 0 },
      sub_time_range: { duration: -1, start: -1 }, type: 0, width: 0,
    });
    return lid;
  };

  // --- TRACK 0 (Main video: 2-frame Thumb BG + 16 fresh straight-cut B-roll + Official Outro) ---
  const t0Segs = [];
  const thumbHeroLid = regMetaVideo(ASSET_THUMB_HERO, 1080, 1920, 5000000, true);
  const thumbBgMatId = addVideoMaterial(materials, nextUuid, {
    type: 'photo', path: ASSET_THUMB_HERO, width: 1080, height: 1920, localMaterialId: thumbHeroLid,
  });
  // Zoom into clean top-right deep red/black corner -> zero duplicate ring!
  t0Segs.push(makeVideoSegment(materials, nextUuid, {
    materialId: thumbBgMatId, srcStartUs: 0, srcDurUs: THUMB_US,
    tgtStartUs: 0, tgtDurUs: THUMB_US, volume: 0.0,
    scale: 3.6, x: -2.2, y: 1.8, renderIndex: 0, trackRenderIndex: 0, desc: 'A2-Thumb-BG',
  }));

  // Official Outro "Kéo vào" transition (ONLY between last body cut #16 and Outro!)
  const keoVaoId = nextUuid();
  materials.transitions.push({
    id: keoVaoId,
    type: 'transition',
    name: 'Kéo vào',
    effect_id: '6724226861666144779',
    resource_id: '6724226861666144779',
    third_resource_id: '6724226861666144779',
    source_platform: 1,
    sub_type: 0,
    adjust_params: [],
    path: EFFECT_KEO_VAO_PATH,
    duration: 466666,
    is_overlap: false,
    platform: 'all',
    category_id: '100000',
    category_name: '',
    request_id: '',
    is_ai_transition: false,
    video_path: '',
    task_id: '',
  });

  let cursorUs = THUMB_US;
  for (let i = 0; i < BODY_CUTS.length; i++) {
    const c = BODY_CUTS[i];
    const fullPath = `${CUTS_DIR}/${c.file}`;
    const lid = regMetaVideo(fullPath, 1080, 1920, c.durUs + 150000, false);
    const matId = addVideoMaterial(materials, nextUuid, {
      type: 'video', path: fullPath, width: 1080, height: 1920,
      durUs: c.durUs + 150000, hasAudio: false, localMaterialId: lid,
    });
    const extra = i === BODY_CUTS.length - 1 ? [keoVaoId] : [];
    t0Segs.push(makeVideoSegment(materials, nextUuid, {
      materialId: matId, srcStartUs: 0, srcDurUs: c.durUs,
      tgtStartUs: cursorUs, tgtDurUs: c.durUs, volume: 0.0,
      scale: 1.0, x: 0.0, y: 0.0, renderIndex: 0, trackRenderIndex: 0,
      desc: c.desc, extraRefs: extra,
    }));
    cursorUs += c.durUs;
  }

  // Official Outro E:/Outtro/0716 (1).mov
  const outroLid = regMetaVideo(ASSET_OUTRO, 1080, 1920, OUTRO_US, false);
  const outroMatId = addVideoMaterial(materials, nextUuid, {
    type: 'video', path: ASSET_OUTRO, width: 1080, height: 1920,
    durUs: OUTRO_US, hasAudio: true, localMaterialId: outroLid,
  });
  t0Segs.push(makeVideoSegment(materials, nextUuid, {
    materialId: outroMatId, srcStartUs: 0, srcDurUs: OUTRO_US,
    tgtStartUs: cursorUs, tgtDurUs: OUTRO_US, volume: 1.0,
    scale: 1.0, x: 0.0, y: 0.0, renderIndex: 0, trackRenderIndex: 0, desc: 'A2-Outro-0716',
  }));
  tracks.push({ id: nextUuid(), type: 'video', segments: t0Segs, flag: 0, attribute: 0, name: '', is_default_name: true });

  // --- TRACK 1 (Thumb Layer 2: Hero Coin Ring above HuyK's head with linear "Tách" feather mask) ---
  const heroOverlayMatId = addVideoMaterial(materials, nextUuid, {
    type: 'photo', path: ASSET_THUMB_HERO, width: 1080, height: 1920, localMaterialId: thumbHeroLid,
  });
  const maskId = nextUuid();
  // Exact Tách mask formula: scale=1.10, ty=0.45, seamFrac=0.44 -> centerY = -((2*0.44 - (1-0.45))/1.10) = -0.30
  materials.common_mask.push({
    id: maskId, type: 'mask', category: 'video', category_name: '', category_id: '', panel: '',
    is_old_version: false, resource_id: '7374020197990011409', constant_material_id: nextUuid(),
    name: 'Tách', resource_type: 'line', path: MASK_TACH_PATH, position_info: '',
    config: { width: 0.5, height: 0.0, centerX: 0.0, centerY: -0.30, rotation: 0.0, feather: 0.30, expansion: 0.0, roundCorner: 0.0, invert: false, aspectRatio: 1.0 },
    text_config: { content: '', font_name: '', font_path: '', font_resource_id: '', font_size: 15.0, bold_width: 0.0, italic_degree: 0, has_underline: false, line_gap: 0.0, char_spacing: 0.0, align_type: 15, scale: 1.0 },
    platform: 'all', loader_work_space: '', track_segment: '', contour_path: null, source_platform: 0,
  });
  const heroSegId = nextUuid();
  segmentExtraInfo.push({
    id: heroSegId,
    material_id: heroOverlayMatId,
    type: 'mask',
    mask_id: maskId,
  });
  tracks.push({
    id: nextUuid(), type: 'video', flag: 2, attribute: 0, name: '', is_default_name: true,
    segments: [makeVideoSegment(materials, nextUuid, {
      segId: heroSegId, materialId: heroOverlayMatId, srcStartUs: 0, srcDurUs: THUMB_US,
      tgtStartUs: 0, tgtDurUs: THUMB_US, volume: 0.0,
      scale: 1.10, x: 0.06, y: 0.45, renderIndex: 1, trackRenderIndex: 1,
      desc: 'A2-Thumb-HeroRing', extraRefs: [maskId],
    })],
  });

  // --- TRACK 2 (Thumb Layer 3: HuyK Cutout PNG strictly underneath orange bar) ---
  const huykLid = regMetaVideo(ASSET_HUYK_CUTOUT, 842, 1500, 5000000, true);
  const huykMatId = addVideoMaterial(materials, nextUuid, {
    type: 'photo', path: ASSET_HUYK_CUTOUT, width: 842, height: 1500, localMaterialId: huykLid,
  });
  tracks.push({
    id: nextUuid(), type: 'video', flag: 2, attribute: 0, name: '', is_default_name: true,
    segments: [makeVideoSegment(materials, nextUuid, {
      materialId: huykMatId, srcStartUs: 0, srcDurUs: THUMB_US,
      tgtStartUs: 0, tgtDurUs: THUMB_US, volume: 0.0,
      scale: 0.75, x: 0.155, y: -0.25, renderIndex: 2, trackRenderIndex: 2, desc: 'A2-Thumb-HuyK',
    })],
  });

  // --- TRACK 3 (Thumb Layer 4: Official Orange Left Sidebar @ Huyk kim hoàn & đá quý) ---
  const barLid = regMetaVideo(ASSET_ORANGE_BAR, 940, 1672, 5000000, true);
  const barMatId = addVideoMaterial(materials, nextUuid, {
    type: 'photo', path: ASSET_ORANGE_BAR, width: 940, height: 1672, localMaterialId: barLid,
  });
  tracks.push({
    id: nextUuid(), type: 'video', flag: 2, attribute: 0, name: '', is_default_name: true,
    segments: [makeVideoSegment(materials, nextUuid, {
      materialId: barMatId, srcStartUs: 0, srcDurUs: THUMB_US,
      tgtStartUs: 0, tgtDurUs: THUMB_US, volume: 0.0,
      scale: 1.0, x: 0.0, y: 0.0, renderIndex: 3, trackRenderIndex: 3, desc: 'A2-Thumb-OrangeBar',
    })],
  });

  // --- TRACK 4 (Thumb Title: 0 .. 66,666 us, UTM Bebas neon green #00FF18) ---
  const thumbTitle = addTextMaterial(materials, nextUuid, {
    kind: 'text', text: 'NHẪN KIM TIỀN\nĐEO NGÓN NÀO',
    colorHex: '#00ff18', fontPath: FONT_BEBAS, fontSize: 13.5,
    strokeWidth: 0.06, borderWidth: 0.08, hasShadow: false, lineMaxWidth: 0.82,
  });
  tracks.push({
    id: nextUuid(), type: 'text', flag: 0, attribute: 0, name: '', is_default_name: true,
    segments: [makeTextSegment(nextUuid, {
      materialId: thumbTitle.materialId, animId: thumbTitle.animId,
      startUs: 0, durUs: THUMB_US, x: 0.0926, y: -0.3646,
      renderIndex: 14000, trackRenderIndex: 4, desc: 'A2-Thumb-Title',
    })],
  });

  // --- TRACK 5 (Mandatory A2 Speech Subtitles: UTM Bebas 5.0pt ALL CAPS #FFFFFF at y=-0.48) ---
  const subSegs = [];
  for (let i = 0; i < SUBTITLES.length; i++) {
    const s = SUBTITLES[i];
    const startUs = THUMB_US + Math.round(s.startS * 1_000_000);
    const endUs = THUMB_US + Math.round(s.endS * 1_000_000);
    const durUs = endUs - startUs;
    const textUpper = s.text.toUpperCase();
    const words = textUpper.trim().split(/\s+/).filter(Boolean).length;
    if (words > 8) throw new Error(`Subtitle ${i} exceeds 8 words (${words}): "${textUpper}"`);
    const tm = addTextMaterial(materials, nextUuid, {
      kind: 'subtitle', text: textUpper, colorHex: '#FFFFFF',
      fontPath: FONT_BEBAS, fontSize: 5.0, strokeWidth: 0.10, borderWidth: 0.10,
      hasShadow: false, lineMaxWidth: 0.84,
    });
    subSegs.push(makeTextSegment(nextUuid, {
      materialId: tm.materialId, animId: tm.animId,
      startUs, durUs, x: 0.0, y: -0.48,
      renderIndex: 14001, trackRenderIndex: 5, desc: `A2-Sub-${i + 1}`,
    }));
  }
  tracks.push({ id: nextUuid(), type: 'text', segments: subSegs, flag: 1, attribute: 0, name: '', is_default_name: true });

  // --- TRACK 6 & TRACK 7 (Modern A2 Editorial Highlight Callouts: Badge @ y=0.56 + Headline @ y=0.44) ---
  const badgeSegs = [];
  const headlineSegs = [];
  for (let i = 0; i < EDITORIAL_CALLOUTS.length; i++) {
    const ec = EDITORIAL_CALLOUTS[i];
    const startUs = THUMB_US + Math.round(ec.startS * 1_000_000);
    const durUs = Math.round((ec.endS - ec.startS) * 1_000_000);

    // Track 6: Frosted dark pill chapter badge
    const bm = addTextMaterial(materials, nextUuid, {
      kind: 'text', text: ec.badge, colorHex: '#F5D061',
      fontPath: FONT_AVO_BOLD, fontSize: 4.6, strokeWidth: 0.0, borderWidth: 0.0,
      hasShadow: false, letterSpacing: 0.08, lineMaxWidth: 0.86,
      background: { color: '#0E1016', alpha: 0.78 },
    });
    badgeSegs.push(makeTextSegment(nextUuid, {
      materialId: bm.materialId, animId: bm.animId,
      startUs, durUs, x: 0.0, y: 0.56,
      renderIndex: 14002, trackRenderIndex: 6,
      desc: `A2-Editorial-Badge-${i + 1}`,
      commonKeyframes: buildGentleKeyframes(nextUuid, durUs, 0.56),
    }));

    // Track 7: Crisp multi-color key-fact headline
    const spans = buildMultiColorSpans(ec.headline, '#FFFFFF', [
      { substr: ec.accentSubstr, hex: ec.accentHex },
      { substr: ec.accent2Substr, hex: ec.accent2Hex },
    ]);
    const hm = addTextMaterial(materials, nextUuid, {
      kind: 'text', text: ec.headline, colorHex: '#FFFFFF', spans,
      fontPath: FONT_HELVE_BOLD, fontSize: 7.6, strokeWidth: 0.032, borderWidth: 0.032,
      hasShadow: true, lineMaxWidth: 0.88,
    });
    headlineSegs.push(makeTextSegment(nextUuid, {
      materialId: hm.materialId, animId: hm.animId,
      startUs, durUs, x: 0.0, y: 0.44,
      renderIndex: 14003, trackRenderIndex: 7,
      desc: `A2-Editorial-Headline-${i + 1}`,
      commonKeyframes: buildGentleKeyframes(nextUuid, durUs, 0.44),
    }));
  }
  tracks.push({ id: nextUuid(), type: 'text', segments: badgeSegs, flag: 0, attribute: 0, name: '', is_default_name: true });
  tracks.push({ id: nextUuid(), type: 'text', segments: headlineSegs, flag: 0, attribute: 0, name: '', is_default_name: true });

  // --- TRACK 8 (Lossless Original Voice+BGM Audio: 66,666 .. 28,433,332 us, 1.0x, volume 1.0) ---
  const audioLid = regMetaAudio(ASSET_AUDIO, BODY_US);
  const voiceMatId = nextUuid();
  materials.audios.push({
    id: voiceMatId, unique_id: md5Hex(ASSET_AUDIO), type: 'extract_music',
    name: path.basename(ASSET_AUDIO), duration: BODY_US, path: ASSET_AUDIO,
    category_name: 'local', wave_points: [], music_id: '', app_id: 0, text_id: '',
    tone_type: '', source_platform: 0, video_id: '', effect_id: '', resource_id: '',
    third_resource_id: '', category_id: '', intensifies_path: '', formula_id: '',
    check_flag: 1, team_id: '', local_material_id: audioLid, tone_speaker: '',
    mock_tone_speaker: '', tone_effect_id: '', tone_effect_name: '', tone_platform: '',
    cloned_model_type: '', tone_category_id: '', tone_category_name: '',
    tone_second_category_id: '', tone_second_category_name: '', tone_emotion_name_key: '',
    tone_emotion_style: '', tone_emotion_role: '', tone_emotion_selection: '',
    tone_emotion_scale: 0.0, moyin_emotion: '', request_id: '', query: '', search_id: '',
    sound_separate_type: '', is_text_edit_overdub: false, is_ugc: false,
    is_ai_clone_tone: false, is_ai_clone_tone_post: false, source_from: '',
    copyright_limit_type: 'none', aigc_history_id: '', aigc_item_id: '', music_source: '',
    pgc_id: '', pgc_name: '', similiar_music_info: { original_song_id: '', original_song_name: '' },
    ai_music_type: 0, ai_music_enter_from: '', lyric_type: 0, tts_task_id: '',
    tts_generate_scene: '', ai_music_generate_scene: 0,
    tts_benefit_info: { benefit_type: 'none', benefit_log_id: '', benefit_log_extra: '', benefit_amount: -1 },
    tts_language_info: null, is_ai_generate_content: false, aigc_audio_type: 'none', aigc_audio_generate_info: null,
  });
  const addAudioHelpers = () => {
    const sp = nextUuid(), ph = nextUuid(), bt = nextUuid(), ch = nextUuid(), vs = nextUuid();
    materials.speeds.push({ id: sp, type: 'speed', mode: 0, speed: 1.0, curve_speed: null });
    materials.placeholder_infos.push({ id: ph, type: 'placeholder_info', meta_type: 'none', res_path: '', res_text: '', error_path: '', error_text: '' });
    materials.beats.push({ id: bt, type: 'beats', enable_ai_beats: false, gear: 404, gear_count: 0, mode: 404, user_beats: [], user_delete_ai_beats: null, ai_beats: { melody_url: '', melody_path: '', beats_url: '', beats_path: '', melody_percents: [0.0], beat_speed_infos: [] } });
    materials.sound_channel_mappings.push({ id: ch, type: '', audio_channel_mapping: 0, is_config_open: false });
    materials.vocal_separations.push({ id: vs, type: 'vocal_separation', choice: 0, removed_sounds: [], time_range: null, production_path: '', final_algorithm: '', enter_from: '' });
    return [sp, ph, bt, ch, vs];
  };
  const makeAudioSeg = (matId, startUs, durUs, renderIdx, desc) => ({
    id: nextUuid(),
    source_timerange: { start: 0, duration: durUs },
    target_timerange: { start: startUs, duration: durUs },
    render_timerange: { start: 0, duration: 0 },
    desc, state: 0, speed: 1.0, is_loop: false, is_tone_modify: false, reverse: false,
    intensifies_audio: false, cartoon: false, volume: 1.0, last_nonzero_volume: 1.0,
    clip: null, uniform_scale: null, material_id: matId, extra_material_refs: addAudioHelpers(),
    render_index: 0, keyframe_refs: [], enable_lut: false, enable_adjust: false, enable_hsl: false,
    visible: true, group_id: '', enable_color_curves: true, enable_hsl_curves: true,
    track_render_index: renderIdx, hdr_settings: null, hdr_vivid_settings: null,
    enable_color_wheels: true, track_attribute: 0, is_placeholder: false, template_id: '',
    enable_smart_color_adjust: false, template_scene: 'default', common_keyframes: [],
    caption_info: null, responsive_layout: { enable: false, target_follow: '', size_layout: 0, horizontal_pos_layout: 0, vertical_pos_layout: 0 },
    enable_color_match_adjust: false, enable_color_correct_adjust: false, enable_adjust_mask: false,
    raw_segment_id: '', lyric_keyframes: null, enable_video_mask: true,
    digital_human_template_group_id: '', color_correct_alg_result: '', source: 'segmentsourcenormal',
    enable_mask_stroke: false, enable_mask_shadow: false, enable_color_adjust_pro: false,
    segment_color_tag: '', lumi_occlusion: null,
  });
  tracks.push({
    id: nextUuid(), type: 'audio', flag: 0, attribute: 0, name: '', is_default_name: true,
    segments: [makeAudioSeg(voiceMatId, THUMB_US, BODY_US, 8, 'A2-OrigAudio-VoiceBGM')],
  });

  // --- TRACK 9 (Outro WhooshCartoon SFX at outro - 0.233s = 28,200,000 us) ---
  const whooshMatId = nextUuid();
  materials.audios.push({
    id: whooshMatId, unique_id: '', type: 'sound', name: 'WhooshCartoon CTE02_88.2',
    duration: 533333, path: ASSET_WHOOSH, category_name: 'Yêu thích', wave_points: [],
    music_id: '', app_id: 1775, text_id: '', tone_type: '', source_platform: 0, video_id: '',
    effect_id: '7571292748121573385', resource_id: '', third_resource_id: '', category_id: '-100',
    intensifies_path: '', formula_id: '', check_flag: 1, team_id: '', local_material_id: '',
    tone_speaker: '', mock_tone_speaker: '', tone_effect_id: '', tone_effect_name: '',
    tone_platform: '', cloned_model_type: '', tone_category_id: '', tone_category_name: '',
    tone_second_category_id: '', tone_second_category_name: '', tone_emotion_name_key: '',
    tone_emotion_style: '', tone_emotion_role: '', tone_emotion_selection: '', tone_emotion_scale: 0.0,
    moyin_emotion: '', request_id: '', query: '', search_id: '', sound_separate_type: '',
    is_text_edit_overdub: false, is_ugc: false, is_ai_clone_tone: false, is_ai_clone_tone_post: false,
    source_from: '', copyright_limit_type: 'none', aigc_history_id: '', aigc_item_id: '',
    music_source: '', pgc_id: '', pgc_name: '', similiar_music_info: { original_song_id: '', original_song_name: '' },
    ai_music_type: 0, ai_music_enter_from: '', lyric_type: 0, tts_task_id: '',
    tts_generate_scene: '', ai_music_generate_scene: 0,
    tts_benefit_info: { benefit_type: 'none', benefit_log_id: '', benefit_log_extra: '', benefit_amount: -1 },
    tts_language_info: null, is_ai_generate_content: false, aigc_audio_type: 'none', aigc_audio_generate_info: null,
  });
  tracks.push({
    id: nextUuid(), type: 'audio', flag: 0, attribute: 0, name: '', is_default_name: true,
    segments: [makeAudioSeg(whooshMatId, THUMB_US + BODY_US - 233333, 433333, 9, 'A2-Outro-Whoosh')],
  });

  // Assemble draft_content.json (exact CapCut Desktop v9.9.0 root schema)
  const draftContent = {
    id: nextUuid(),
    version: 360000,
    new_version: '195.0.0',
    name: '',
    duration: TOTAL_US,
    create_time: 0,
    update_time: 0,
    fps: 30.0,
    is_drop_frame_timecode: false,
    color_space: 0,
    config: {
      video_mute: false, record_audio_last_index: 1, extract_audio_last_index: 1,
      original_sound_last_index: 1, subtitle_recognition_id: '', subtitle_taskinfo: [],
      lyrics_recognition_id: '', lyrics_taskinfo: [], subtitle_sync: true, lyrics_sync: true,
      voice_change_sync: false, sticker_max_index: 1, adjust_max_index: 1,
      material_save_mode: 0, export_range: null, maintrack_adsorb: true,
      combination_max_index: 1, attachment_info: [], zoom_info_params: null,
      system_font_list: [], multi_language_mode: 'none', multi_language_main: 'none',
      multi_language_current: 'none', multi_language_list: [], subtitle_keywords_config: null,
      use_float_render: false, hdr_vivid: false,
    },
    canvas_config: { ratio: 'original', width: 1080, height: 1920, background: null },
    tracks,
    group_container: null,
    materials,
    keyframes: { videos: [], audios: [], texts: [], stickers: [], filters: [], adjusts: [], handwrites: [], effects: [] },
    keyframe_graph_list: [],
    platform: { os: 'windows', os_version: '10.0.26300', app_id: 359289, app_version: '9.9.0', app_source: 'cc', device_id: '1f4003f3da7a08de7ce424401dcc8baf', hard_disk_id: '', mac_address: '40a148d1d2eeaedfaee28c0078efd389' },
    last_modified_platform: { os: 'windows', os_version: '10.0.26300', app_id: 359289, app_version: '9.9.0', app_source: 'cc', device_id: '1f4003f3da7a08de7ce424401dcc8baf', hard_disk_id: '', mac_address: '40a148d1d2eeaedfaee28c0078efd389' },
    mutable_config: null, cover: null, retouch_cover: null, extra_info: null,
    relationships: [], mixed_track_mode_on: false, render_index_track_mode_on: true,
    free_render_index_mode_on: false, static_cover_image_path: '', source: 'default',
    time_marks: null, path: '', lyrics_effects: [],
    uneven_animation_template_info: { composition: '', content: '', order: '', sub_template_info_list: [] },
    draft_type: 'video',
    smart_ads_info: { page_from: '', routine: '', draft_url: '' },
    function_assistant_info: {
      smart_rec_applied: false, fixed_rec_applied: false, auto_adjust: false, auto_adjust_segid_list: [],
      color_correction: false, color_correction_segid_list: [], enhance_quality: false,
      smooth_slow_motion: false, deflicker_segid_list: [], video_noise_segid_list: [],
      enhance_quality_segid_list: [], smart_segid_list: [], retouch: false, retouch_segid_list: [],
      enhande_voice: false, enhance_voice_segid_list: [], audio_noise_segid_list: [],
      auto_caption: false, auto_caption_segid_list: [], auto_caption_template_id: '',
      caption_opt: false, caption_opt_segid_list: [], eye_correction: false, eye_correction_segid_list: [],
      normalize_loudness: false, normalize_loudness_segid_list: [], normalize_loudness_audio_denoise_segid_list: [],
      auto_adjust_fixed: false, auto_adjust_fixed_value: 50.0, color_correction_fixed: false,
      color_correction_fixed_value: 50.0, normalize_loudness_fixed: false, enhande_voice_fixed: false,
      retouch_fixed: false, enhance_quality_fixed: false, smooth_slow_motion_fixed: false,
      fps: { num: 0, den: 1 },
    },
  };

  // Assemble draft_meta_info.json
  const draftMeta = {
    cloud_draft_cover: false, cloud_draft_sync: false, cloud_package_completed_time: '',
    draft_cloud_capcut_purchase_info: '', draft_cloud_last_action_download: false,
    draft_cloud_package_type: '', draft_cloud_purchase_info: '', draft_cloud_template_id: '',
    draft_cloud_tutorial_info: '', draft_cloud_videocut_purchase_info: '',
    draft_cover: 'draft_cover.jpg', draft_deeplink_url: '',
    draft_enterprise_info: { draft_enterprise_extra: '', draft_enterprise_id: '', draft_enterprise_name: '', enterprise_material: [] },
    draft_fold_path: DRAFT_FOLD_PATH,
    draft_has_unfinished_aigc_video_effect: false,
    draft_id: DRAFT_ID,
    draft_is_ae_produce: false, draft_is_ai_packaging_used: false, draft_is_ai_shorts: false,
    draft_is_ai_translate: false, draft_is_article_video_draft: false, draft_is_cloud_temp_draft: false,
    draft_is_from_deeplink: 'false', draft_is_infinite_canvas_draft: false, draft_is_invisible: false,
    draft_is_pippit_draft: false, draft_is_web_article_video: false,
    draft_materials: [
      { type: 0, value: metaVideoEntries },
      { type: 1, value: [] },
      { type: 2, value: [] },
      { type: 3, value: [] },
      { type: 6, value: metaAudioEntries },
      { type: 7, value: [] },
    ],
    draft_materials_copied_info: [],
    draft_name: DRAFT_NAME,
    draft_need_rename_folder: false,
    draft_new_version: '',
    draft_removable_storage_device: '',
    draft_root_path: 'C:\\Users\\dochu\\AppData\\Local\\CapCut\\User Data\\Projects\\com.lveditor.draft',
    draft_segment_extra_info: segmentExtraInfo,
    draft_timeline_materials_size_: 48000000,
    draft_type: '',
    draft_web_article_video_enter_from: '',
    pippit_avatar_url: '', pippit_extra_info: '', pippit_id: '', pippit_user_name: '',
    tm_draft_cloud_completed: '', tm_draft_cloud_entry_id: -1, tm_draft_cloud_modified: 0,
    tm_draft_cloud_parent_entry_id: -1, tm_draft_cloud_space_id: -1, tm_draft_cloud_user_id: -1,
    tm_draft_create: 1796708286421250,
    tm_draft_modified: nowUs,
    tm_draft_removed: 0,
    tm_duration: TOTAL_US,
  };

  // Validate structural integrity before writing
  const allMatIds = new Set();
  for (const arr of Object.values(draftContent.materials)) {
    if (Array.isArray(arr)) arr.forEach((m) => { if (m?.id) allMatIds.add(m.id); });
  }
  for (let ti = 0; ti < tracks.length; ti++) {
    for (let si = 0; si < tracks[ti].segments.length; si++) {
      const seg = tracks[ti].segments[si];
      if (!allMatIds.has(seg.material_id)) throw new Error(`Broken material_id at track[${ti}][${si}]`);
      for (const ref of seg.extra_material_refs || []) {
        if (!allMatIds.has(ref)) throw new Error(`Broken extra_ref at track[${ti}][${si}]: ${ref}`);
      }
    }
  }
  // Track 0 contiguity check
  for (let i = 1; i < t0Segs.length; i++) {
    const prevEnd = t0Segs[i - 1].target_timerange.start + t0Segs[i - 1].target_timerange.duration;
    if (prevEnd !== t0Segs[i].target_timerange.start) {
      throw new Error(`Track 0 gap before seg[${i}]: ${prevEnd} !== ${t0Segs[i].target_timerange.start}`);
    }
  }
  const t0FinalEnd = t0Segs[t0Segs.length - 1].target_timerange.start + t0Segs[t0Segs.length - 1].target_timerange.duration;
  if (t0FinalEnd !== TOTAL_US) throw new Error(`Track 0 end ${t0FinalEnd} !== ${TOTAL_US}`);

  // Write outputs + comma-safe <= 14.5 KB chunks
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (/^dc_part_\d+\.txt$/.test(f)) fs.unlinkSync(path.join(OUT_DIR, f));
  }
  const draftStr = JSON.stringify(draftContent);
  const metaStr = JSON.stringify(draftMeta);
  const chunks = splitJsonAtSafeCommas(draftStr, CHUNK_MAX_BYTES);

  fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), draftStr, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), metaStr, 'utf8');
  chunks.forEach((ch, idx) => fs.writeFileSync(path.join(OUT_DIR, `dc_part_${idx + 1}.txt`), ch, 'utf8'));

  // Round-trip verify joined chunks!
  const reparsed = JSON.parse(chunks.join('\n'));
  const tailOk = draftStr.endsWith('"fps":{"num":0,"den":1}}}');
  if (!tailOk) throw new Error('Unexpected draft_content.json tail');

  // Render standalone 5-layer thumbnail preview
  renderStandaloneThumbnail();

  console.log(JSON.stringify({
    status: 'PASS',
    draftName: DRAFT_NAME,
    totalDurationUs: TOTAL_US,
    totalDurationSec: Number((TOTAL_US / 1e6).toFixed(3)),
    trackCount: reparsed.tracks.length,
    track0Segments: reparsed.tracks[0].segments.length,
    subtitles: reparsed.tracks[5].segments.length,
    editorialBadges: reparsed.tracks[6].segments.length,
    editorialHeadlines: reparsed.tracks[7].segments.length,
    draftBytes: Buffer.byteLength(draftStr, 'utf8'),
    metaBytes: Buffer.byteLength(metaStr, 'utf8'),
    chunkCount: chunks.length,
    chunkBytes: chunks.map((c) => Buffer.byteLength(c, 'utf8')),
    tailOk,
    tmDraftModified: nowUs,
  }, null, 2));
}

main();
