#!/usr/bin/env node
/**
 * Builds and validates the upgraded CapCut Desktop v9.9.0 draft for:
 *   "4 - đừng ai như vậy nha"
 *
 * Strategy ("trám source sát nhất với phiên bản cũ đã có sẵn"):
 *   - Keeps the original VO+BGM audio track (0 -> 37.10s, 1.0x) and exact spoken pacing.
 *   - Upgrades opening to the 4-layer @ Huyk orange-sidebar Thumbnail (0..66,666 us).
 *   - Replaces dirty/Chinese-text/meme/cutout/outro shots with clean E:\ gold & HuyK raw clips,
 *     while retaining clean Vietnamese gag/counter moments (sleeping boy, calculator, 9999 gold bar,
 *     raw studio HuyK with pink phone, HuyK counting at counter) at matching voice timestamps.
 *   - Adds full UTM Bebas Vietnamese subtitles (<= 8 words/line, y = -0.46875) and
 *     stepped center math/hook callout overlays (non-overlapping, black-stroked, no shadow).
 *   - Replaces legacy blue outro with E:/Outtro/0716 (1).mov + "Kéo vào" transition + 2 SFX.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { buildDraftPackage } from '../.agents/skills/A4/modules/moissanite-craft-showcase/scripts/build_a4_moissanite_draft.mjs';
import { validateA4Draft } from '../.agents/skills/A4/modules/moissanite-craft-showcase/scripts/validate_a4_capcut_draft.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(WORKSPACE_ROOT, 'exports', 'capcut-4-dung-ai-nhu-vay-nha');

const OLD_SRC =
  'D:/K4/T12/3/A1 - cái nào nặng hơn/Mọi người đừng như vậy nha #k111 #a1 #c #huykvienchibao #trangsuc #vang.mp4';
const THUMB_GOLD_PATH = path.join(WORKSPACE_ROOT, 'assets', 'thumb_vang_9999.jpg').replace(/\\/g, '/');

const FONT_UTM_BEBAS = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf';
const FONT_ITALIC_LEAD = 'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM TimesItalic.ttf';
const FONT_BOLD_KEYWORD =
  'C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/Big Shoulders ExtraBold Viet Hoa.otf';

const THUMB_US = 66666; // 2 frames @ 30fps (matches 3 - đeo kiềng đúng cách / 4 - đừng mua vàng 24k)
const BODY_DUR_US = 37100000; // 0 .. 37.10s (ends cleanly right after "cái nào nặng hơn?", before old outro)
const OUTRO_START_US = THUMB_US + BODY_DUR_US; // 37,166,666 us

function splitJsonCommaSafe(jsonStr, maxBytes = 34000) {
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

function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return [
    parseInt(c.slice(0, 2), 16) / 255,
    parseInt(c.slice(2, 4), 16) / 255,
    parseInt(c.slice(4, 6), 16) / 255,
  ];
}

function makeUuidFactory(seed) {
  let n = 1;
  return () => {
    const h = crypto.createHash('sha256').update(`${seed}:${n++}`).digest('hex');
    return `${h.slice(0, 8).toUpperCase()}-${h.slice(8, 12).toUpperCase()}-4${h.slice(13, 16).toLowerCase()}-${
      ['8', '9', 'A', 'B'][parseInt(h[16], 16) % 4]
    }${h.slice(17, 20).toUpperCase()}-${h.slice(20, 32).toUpperCase()}`;
  };
}

function appendSteppedCalloutTracks(draft, calloutGroups) {
  const nextUuid = makeUuidFactory('callout-4-dung-ai');
  const maxTiers = calloutGroups.reduce((m, g) => Math.max(m, g.tiers.length), 0);
  const tierTracks = Array.from({ length: maxTiers }, () => []);
  const baseTrackRenderIndex = draft.tracks.length;

  for (let gi = 0; gi < calloutGroups.length; gi += 1) {
    const grp = calloutGroups[gi];
    for (let ti = 0; ti < grp.tiers.length; ti += 1) {
      const tier = grp.tiers[ti];
      const matId = nextUuid();
      const animId = nextUuid();
      const colorHex = tier.colorHex || '#FFFFFF';
      const colorRgb = hexToRgb(colorHex);
      const fontSize = tier.fontSize ?? 14.0;
      const fontPath = tier.fontPath;

      const contentPayload = {
        text: tier.text,
        styles: [
          {
            fill: { content: { render_type: 'solid', solid: { color: colorRgb } } },
            font: { path: fontPath, id: '' },
            strokes: [{ content: { render_type: 'solid', solid: { color: [0, 0, 0] } }, width: 0.032, mode: 0 }],
            size: fontSize,
            useLetterColor: true,
            range: [0, tier.text.length],
          },
        ],
      };

      draft.materials.texts.push({
        recognize_task_id: '',
        id: matId,
        name: '',
        recognize_text: '',
        recognize_model: '',
        punc_model: '',
        type: 'text',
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
        border_width: 0.032,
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
        is_rich_text: false,
        shape_clip_x: false,
        shape_clip_y: false,
        ktv_color: '',
        text_to_audio_ids: [],
        bold_width: 0.0,
        italic_degree: tier.italic ? 10 : 0,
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
        background_alpha: 0.0,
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
        language: 'vi-VN',
        relevance_segment: [],
        original_size: [],
        fixed_width: -1.0,
        fixed_height: -1.0,
        autoAdaptCanvasEnabled: false,
        line_max_width: 0.86,
        oneline_cutoff: false,
        cutoff_postfix: '',
        subtitle_template_original_fontsize: 0.0,
        subtitle_keywords: null,
        inner_padding: -1.0,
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

      draft.materials.material_animations.push({
        id: animId,
        type: 'sticker_animation',
        animations: [],
        multi_language_current: 'none',
      });

      tierTracks[ti].push({
        id: nextUuid(),
        source_timerange: null,
        target_timerange: { start: tier.startUs, duration: grp.endUs - tier.startUs },
        render_timerange: { start: 0, duration: 0 },
        desc: `Callout-${gi + 1}-T${ti + 1}`,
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
          transform: { x: tier.x ?? 0.0, y: tier.y },
          flip: { vertical: false, horizontal: false },
          alpha: 1.0,
        },
        uniform_scale: { on: true, value: 1.0 },
        material_id: matId,
        extra_material_refs: [animId],
        render_index: 14100 + ti * 20 + gi,
        keyframe_refs: [],
        enable_lut: false,
        enable_adjust: false,
        enable_hsl: false,
        visible: true,
        group_id: '',
        enable_color_curves: true,
        enable_hsl_curves: true,
        track_render_index: baseTrackRenderIndex + ti,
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
      });
    }
  }

  for (const segs of tierTracks) {
    if (segs.length > 0) {
      draft.tracks.push({
        id: nextUuid(),
        type: 'text',
        segments: segs,
        flag: 0,
        attribute: 0,
        name: '',
        is_default_name: true,
      });
    }
  }
}

const config = {
  project: {
    draftName: '4 - đừng ai như vậy nha',
    draftId: '86A72BC0-BE0F-4004-9C92-E97DAC9F28CC',
    draftContentId: '266BC49A-5D4E-40a0-8CEB-662B7C7BC15C',
    width: 1080,
    height: 1920,
    fps: 30,
    thumbDurationUs: THUMB_US,
  },
  thumbnail: {
    bgLayer: {
      path: THUMB_GOLD_PATH,
      name: 'thumb_vang_9999.jpg',
      width: 720,
      height: 1280,
      scale: 2.8,
      transform: { x: -1.3, y: -1.6 },
    },
    heroLayer: {
      path: THUMB_GOLD_PATH,
      name: 'thumb_vang_9999.jpg',
      width: 720,
      height: 1280,
      scale: 1.05,
      transform: { x: 0.14, y: 0.46 },
      seamFrac: 0.58,
      mask: { feather: 0.36 },
    },
    huykCutoutLayer: {
      path: 'E:/Ảnh THUM OK/t7pw4es0d9rmt0czkbcr18n64w_preview_0.png',
      name: 't7pw4es0d9rmt0czkbcr18n64w_preview_0.png',
      width: 842,
      height: 1500,
      scale: 0.75,
      transform: { x: 0.13, y: -0.25 },
    },
    orangeSidebarLayer: {
      path: 'E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png',
      name: '1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png',
      width: 940,
      height: 1672,
      scale: 1.0,
      transform: { x: 0.0, y: 0.0 },
    },
    title: {
      text: '1 ký vàng mấy chỉ?',
      fontPath: FONT_UTM_BEBAS,
      fontSize: 13.0,
      colorHex: '#00ff18',
      transform: { x: 0.0925925925925926, y: -0.3645833333333333 },
    },
  },
  mediaCatalog: {
    OLD_SRC: {
      path: OLD_SRC,
      name: 'Mọi người đừng như vậy nha #k111 #a1 #c #huykvienchibao #trangsuc #vang.mp4',
      width: 1080,
      height: 1920,
      durUs: 39200000,
      hasAudio: true,
      localId: 'fb89423b-224a-4031-a12c-903eb1af891f',
    },
    BOC_VANG: {
      path: 'E:/Source ngẫu nhiên/bốc vàng.mp4',
      name: 'bốc vàng.mp4',
      width: 720,
      height: 1280,
      durUs: 15139000,
      hasAudio: false,
    },
    HOOOK_VANG: {
      path: 'E:/Source ngẫu nhiên/hoook vàng.mp4',
      name: 'hoook vàng.mp4',
      width: 720,
      height: 1280,
      durUs: 9684000,
      hasAudio: false,
    },
    CUC_VANG_9999: {
      path: 'E:/Source ngẫu nhiên/cục vàng 9999.mp4',
      name: 'cục vàng 9999.mp4',
      width: 720,
      height: 1280,
      durUs: 13333000,
      hasAudio: false,
    },
    HUYK_PHONE_STUDIO: {
      path: 'E:/Stock huyk/xem điện thoại/260601_DL_HK_Xem-dien-thoai_DTA01_3.MP4',
      name: '260601_DL_HK_Xem-dien-thoai_DTA01_3.MP4',
      width: 1920,
      height: 1080,
      durUs: 55055000,
      hasAudio: false,
    },
    HUYK_SAP_XEP: {
      path: 'E:/Stock huyk/260826_ST_HK_HuyK-sap-xep-do-trang-suc/260826_ST_HK_HuyK-sap-xep-do-trang-suc_MDA04_01.mp4',
      name: '260826_ST_HK_HuyK-sap-xep-do-trang-suc_MDA04_01.mp4',
      width: 2160,
      height: 3840,
      durUs: 28600000,
      hasAudio: false,
    },
    HUYK_DEM_SO_1: {
      path: 'E:/Stock huyk/Stock order thêm/260628_ST_HK_HuyK-dem-so/260628_ST_HK_HuyK-dem-so_MDA04_01.mp4',
      name: '260628_ST_HK_HuyK-dem-so_MDA04_01.mp4',
      width: 2160,
      height: 3840,
      durUs: 31400000,
      hasAudio: false,
    },
    HUYK_DEM_SO_2: {
      path: 'E:/Stock huyk/Stock order thêm/260628_ST_HK_HuyK-dem-so/260628_ST_HK_HuyK-dem-so_MDA04_02.mp4',
      name: '260628_ST_HK_HuyK-dem-so_MDA04_02.mp4',
      width: 2160,
      height: 3840,
      durUs: 37570000,
      hasAudio: false,
    },
    MOT_CHI_VANG: {
      path: 'E:/Source ngẫu nhiên/1 chỉ vàng làm vòng.mp4',
      name: '1 chỉ vàng làm vòng.mp4',
      width: 720,
      height: 1634,
      durUs: 116657000,
      hasAudio: false,
    },
    DO_VANG_1: {
      path: 'E:/Chế tác có Huyk/STOCK ALL/2. Do vang/261010_ST_Do-vang_DTA01_1.mp4',
      name: '261010_ST_Do-vang_DTA01_1.mp4',
      width: 1080,
      height: 1920,
      durUs: 6037000,
      hasAudio: false,
    },
    DO_VANG_7: {
      path: 'E:/Chế tác có Huyk/STOCK ALL/2. Do vang/261010_ST_Do-vang_DTA01_7.mp4',
      name: '261010_ST_Do-vang_DTA01_7.mp4',
      width: 1080,
      height: 1920,
      durUs: 12051000,
      hasAudio: false,
    },
    DO_VANG_10: {
      path: 'E:/Chế tác có Huyk/STOCK ALL/2. Do vang/261010_ST_Do-vang_DTA01_10.mp4',
      name: '261010_ST_Do-vang_DTA01_10.mp4',
      width: 1080,
      height: 1920,
      durUs: 13537000,
      hasAudio: false,
    },
    DO_VANG_15: {
      path: 'E:/Chế tác có Huyk/STOCK ALL/2. Do vang/261010_ST_Do-vang_DTA01_15.mp4',
      name: '261010_ST_Do-vang_DTA01_15.mp4',
      width: 1080,
      height: 1920,
      durUs: 7067000,
      hasAudio: false,
    },
    SOURCE_VANG: {
      path: 'E:/Source ngẫu nhiên/source vàng.mp4',
      name: 'source vàng.mp4',
      width: 1080,
      height: 1920,
      durUs: 13300000,
      hasAudio: false,
    },
    DAT_MONG_VANG: {
      path: 'E:/Source ngẫu nhiên/dát mỏng vàng.mp4',
      name: 'dát mỏng vàng.mp4',
      width: 720,
      height: 1280,
      durUs: 20000000,
      hasAudio: false,
    },
    OUTRO: {
      path: 'E:/Outtro/0716 (1).mov',
      name: '0716 (1).mov',
      width: 1080,
      height: 1920,
      durUs: 2252000,
      hasAudio: true,
    },
  },
  // Sum of bodySegments tgtDurUs === 37,100,000 us (exact match to voiceover srcDurUs)
  bodySegments: [
    // 1. "Đừng có ai đến tiệm vàng hô to..." (0.000 -> 2.200s)
    { key: 'BOC_VANG', srcStartUs: 3500000, srcDurUs: 2200000, tgtDurUs: 2200000, scale: 1.0 },
    // 2. "...cho anh 1 ký vàng nha, bán nhà thật đó." (2.200 -> 4.333s)
    { key: 'HOOOK_VANG', srcStartUs: 1000000, srcDurUs: 2133333, tgtDurUs: 2133333, scale: 1.0 },
    // 3. "Mấy ông có biết 1 ký vàng là bao nhiêu chỉ không?" (4.333 -> 6.733s) — 999.9 gold bar on scale!
    { key: 'CUC_VANG_9999', srcStartUs: 9000000, srcDurUs: 2400000, tgtDurUs: 2400000, scale: 1.0 },
    // 4. "Cũng may ngày xưa học giỏi toán," (6.733 -> 8.167s) — exact raw HuyK studio phone (+10% zoom over 3.16 cover)
    { key: 'HUYK_PHONE_STUDIO', srcStartUs: 12000000, srcDurUs: 1433334, tgtDurUs: 1433334, scale: 3.26 },
    // 5. "có bao giờ bỏ tiết đi chơi net đâu," (8.167 -> 10.933s) — clean Vietnamese classroom sleeping boy from original
    { key: 'OLD_SRC', srcStartUs: 8200000, srcDurUs: 2766666, tgtDurUs: 2766666, scale: 1.0 },
    // 6. "nên tính toán mấy cái vàng bạc này HuyK cũng nhanh lắm." (10.933 -> 13.433s) — HuyK at counter organizing tray
    { key: 'HUYK_SAP_XEP', srcStartUs: 1000000, srcDurUs: 2500000, tgtDurUs: 2500000, scale: 1.1 },
    // 7. "Nghe kỹ nha," (13.433 -> 15.000s) — clean calculator + gold tray close-up from original (stops well before 16.9s text)
    { key: 'OLD_SRC', srcStartUs: 15000000, srcDurUs: 1566667, tgtDurUs: 1566667, scale: 1.0 },
    // 8. "HuyK chỉ tính toán một lần duy nhất thôi." (15.000 -> 16.533s) — HuyK holds up 1 finger (+10% zoom)
    { key: 'HUYK_DEM_SO_1', srcStartUs: 1200000, srcDurUs: 1533333, tgtDurUs: 1533333, scale: 1.1 },
    // 9. "1 chỉ vàng nặng 3,75 gam," (16.533 -> 19.000s) — jeweler loupe inspecting 1-chi gold bead (1.30 cover scale for 720x1634)
    { key: 'MOT_CHI_VANG', srcStartUs: 6200000, srcDurUs: 2466667, tgtDurUs: 2466667, scale: 1.3 },
    // 10. "suy ra 10 chỉ bằng 37,5 gam vàng." (19.000 -> 21.700s) — pouring gold beads into crucible
    { key: 'DO_VANG_1', srcStartUs: 1500000, srcDurUs: 2700000, tgtDurUs: 2700000, scale: 1.0 },
    // 11. "Tương tự nếu muốn có 1 ký vàng" (21.700 -> 23.800s) — pouring stack of mini 9999 gold bars
    { key: 'DO_VANG_7', srcStartUs: 6000000, srcDurUs: 2100000, tgtDurUs: 2100000, scale: 1.0 },
    // 12. "ta sẽ cần hơn 266 chỉ vàng," (23.800 -> 25.800s) — golden pan overflowing with gold grains & ingots
    { key: 'SOURCE_VANG', srcStartUs: 1000000, srcDurUs: 2000000, tgtDurUs: 2000000, scale: 1.0 },
    // 13a. "tương đương với 26 lượng..." (25.800 -> 27.400s)
    { key: 'DO_VANG_15', srcStartUs: 2500000, srcDurUs: 1600000, tgtDurUs: 1600000, scale: 1.0 },
    // 13b. "...6 chỉ 6 phân 6 li." (27.400 -> 29.000s)
    { key: 'DAT_MONG_VANG', srcStartUs: 1000000, srcDurUs: 1600000, tgtDurUs: 1600000, scale: 1.0 },
    // 14. "Vậy nên tính theo giá vàng hiện nay" (29.000 -> 30.867s) — gold ingots poured in tray
    { key: 'DO_VANG_10', srcStartUs: 9000000, srcDurUs: 1866667, tgtDurUs: 1866667, scale: 1.0 },
    // 15. "là hơn 2 tỷ 5 rồi." (30.867 -> 32.467s) — close-up gleaming 999.9 gold bar in hand
    { key: 'CUC_VANG_9999', srcStartUs: 1000000, srcDurUs: 1600000, tgtDurUs: 1600000, scale: 1.0 },
    // 16. "Đến đây HuyK lại đố mọi người biết" (32.467 -> 34.800s) — HuyK at showroom counter asking viewer (+10% zoom)
    { key: 'HUYK_DEM_SO_2', srcStartUs: 2000000, srcDurUs: 2333333, tgtDurUs: 2333333, scale: 1.1 },
    // 17. "1 ký vàng với 1 ký bông gòn cái nào nặng hơn?" (34.800 -> 37.100s) — gold ingots in hand + Kéo vào transition
    { key: 'BOC_VANG', srcStartUs: 10500000, srcDurUs: 2300000, tgtDurUs: 2300000, scale: 1.0, transitionKeoVao: true },
  ],
  voiceover: {
    key: 'OLD_SRC',
    srcStartUs: 0,
    srcDurUs: BODY_DUR_US,
    tgtStartUs: THUMB_US,
    tgtDurUs: BODY_DUR_US,
    volume: 1.0,
  },
  outro: {
    key: 'OUTRO',
    srcStartUs: 0,
    srcDurUs: 2233333,
    tgtStartUs: OUTRO_START_US,
    tgtDurUs: 2233333,
    volume: 1.0,
    transition: {
      name: 'Kéo vào',
      effectId: '6724226861666144779',
      path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32',
      durationUs: 466666,
    },
    sfx: [
      {
        type: 'sound',
        name: 'WhooshCartoon CTE02_88.2',
        effectId: '7571292748121573385',
        path: 'C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/3f571711043595f7100c74eb6c88ab39.mp3',
        durUs: 533333,
        srcStartUs: 0,
        srcDurUs: 433334,
        tgtStartUs: OUTRO_START_US - 233334,
        tgtDurUs: 433334,
        volume: 1.0,
      },
      {
        type: 'music',
        name: 'Các kiểu cài sẵn của tôi2##0D43B41F-DA0A-4869-9426-5F652C2FE6D5',
        path: 'E:/Stock huyk/xem điện thoại/JianyingPro Presets/Combination/Resources/4a631359eb9d678e41b8811d3d587d81.aac',
        durUs: 557000,
        srcStartUs: 0,
        srcDurUs: 533333,
        tgtStartUs: OUTRO_START_US + 466666,
        tgtDurUs: 533334,
        volume: 1.0,
      },
    ],
  },
  subtitleStyle: {
    fontPath: FONT_UTM_BEBAS,
    fontSize: 5.0,
    y: -0.46875,
    strokeWidth: 0.1,
  },
  // All cues <= 8 words, uppercase, synced to 50ms voice RMS profile + 66,666us thumb offset
  subtitles: [
    { startUs: 200000, durUs: 1933333, text: 'ĐỪNG AI ĐẾN TIỆM VÀNG HÔ TO' },
    { startUs: 2133333, durUs: 1000000, text: 'CHO ANH 1 KÝ VÀNG NHA' },
    { startUs: 3133333, durUs: 966667, text: 'BÁN NHÀ THẬT ĐÓ' },
    { startUs: 4100000, durUs: 1166667, text: 'MẤY ÔNG CÓ BIẾT 1 KÝ VÀNG' },
    { startUs: 5266667, durUs: 1200000, text: 'LÀ BAO NHIÊU CHỈ KHÔNG?' },
    { startUs: 6733333, durUs: 1866667, text: 'CŨNG MAY NGÀY XƯA HỌC GIỎI TOÁN' },
    { startUs: 8600000, durUs: 1066667, text: 'CÓ BAO GIỜ BỎ TIẾT' },
    { startUs: 9666667, durUs: 1066666, text: 'ĐI CHƠI NET ĐÂU' },
    { startUs: 10733333, durUs: 1433334, text: 'NÊN TÍNH TOÁN MẤY CÁI VÀNG BẠC' },
    { startUs: 12166667, durUs: 1266666, text: 'NÀY HUYK CŨNG NHANH LẮM' },
    { startUs: 13500000, durUs: 1066667, text: 'NGHE KỸ NHA' },
    { startUs: 14566667, durUs: 900000, text: 'HUYK CHỈ TÍNH TOÁN' },
    { startUs: 15466667, durUs: 1033333, text: 'MỘT LẦN DUY NHẤT THÔI' },
    { startUs: 16500000, durUs: 2533333, text: '1 CHỈ VÀNG NẶNG 3,75 GAM' },
    { startUs: 19033333, durUs: 2733334, text: 'SUY RA 10 CHỈ BẰNG 37,5 GAM VÀNG' },
    { startUs: 21766667, durUs: 1900000, text: 'TƯƠNG TỰ NẾU MUỐN CÓ 1 KÝ VÀNG' },
    { startUs: 23666667, durUs: 2200000, text: 'TA SẼ CẦN HƠN 266 CHỈ VÀNG' },
    { startUs: 25866667, durUs: 1500000, text: 'TƯƠNG ĐƯƠNG VỚI 26 LƯỢNG' },
    { startUs: 27366667, durUs: 1700000, text: '6 CHỈ 6 PHÂN 6 LI' },
    { startUs: 29066667, durUs: 1800000, text: 'VẬY NÊN TÍNH THEO GIÁ VÀNG HIỆN NAY' },
    { startUs: 30866667, durUs: 1633333, text: 'LÀ HƠN 2 TỶ 5 RỒI' },
    { startUs: 32500000, durUs: 1966667, text: 'ĐẾN ĐÂY HUYK LẠI ĐỐ MỌI NGƯỜI BIẾT' },
    { startUs: 34466667, durUs: 1400000, text: '1 KÝ VÀNG VỚI 1 KÝ BÔNG GÒN' },
    { startUs: 35866667, durUs: 1266666, text: 'CÁI NÀO NẶNG HƠN?' },
  ],
};

// Stepped Text Hook + Math Breakdown overlays (upper-center zone, never colliding with y=-0.46875 subtitles)
const calloutGroups = [
  {
    endUs: 4100000,
    tiers: [
      {
        text: 'Đừng hô to',
        startUs: 200000,
        fontPath: FONT_ITALIC_LEAD,
        fontSize: 10.2,
        colorHex: '#FFFFFF',
        italic: true,
        y: 0.30,
      },
      {
        text: '1 KÝ VÀNG',
        startUs: 1466667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 16.0,
        colorHex: '#FFE629',
        y: 0.14,
      },
      {
        text: 'BÁN NHÀ THẬT ĐÓ',
        startUs: 2966667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 13.5,
        colorHex: '#FFFFFF',
        y: 0.0,
      },
    ],
  },
  {
    endUs: 21766667,
    tiers: [
      {
        text: '1 CHỈ = 3,75 GAM',
        startUs: 16600000,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 15.0,
        colorHex: '#FFE629',
        y: 0.22,
      },
      {
        text: '10 CHỈ = 37,5 GAM',
        startUs: 19066667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 15.5,
        colorHex: '#FFFFFF',
        y: 0.05,
      },
    ],
  },
  {
    endUs: 25866667,
    tiers: [
      {
        text: '1 KÝ VÀNG',
        startUs: 21766667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 14.5,
        colorHex: '#FFFFFF',
        y: 0.22,
      },
      {
        text: '> 266 CHỈ',
        startUs: 23866667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 17.5,
        colorHex: '#FFE629',
        y: 0.05,
      },
    ],
  },
  {
    endUs: 29066667,
    tiers: [
      {
        text: '26 LƯỢNG 6 CHỈ',
        startUs: 25866667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 15.0,
        colorHex: '#FFE629',
        y: 0.20,
      },
      {
        text: '6 PHÂN 6 LI',
        startUs: 27366667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 15.0,
        colorHex: '#FFFFFF',
        y: 0.04,
      },
    ],
  },
  {
    endUs: 32533333,
    tiers: [
      {
        text: 'GIÁ TRỊ HIỆN TẠI',
        startUs: 30933333,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 12.5,
        colorHex: '#FFFFFF',
        y: 0.22,
      },
      {
        text: '> 2,5 TỶ',
        startUs: 30933333,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 19.0,
        colorHex: '#FFE629',
        y: 0.05,
      },
    ],
  },
  {
    endUs: OUTRO_START_US,
    tiers: [
      {
        text: '1 KG VÀNG vs 1 KG BÔNG',
        startUs: 34466667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 13.5,
        colorHex: '#FFFFFF',
        y: 0.22,
      },
      {
        text: 'CÁI NÀO NẶNG HƠN?',
        startUs: 35866667,
        fontPath: FONT_BOLD_KEYWORD,
        fontSize: 16.0,
        colorHex: '#FFE629',
        y: 0.05,
      },
    ],
  },
];

// Verify fonts exist before building
for (const fp of [FONT_UTM_BEBAS, FONT_ITALIC_LEAD, FONT_BOLD_KEYWORD]) {
  if (!fs.existsSync(fp)) {
    throw new Error(`Missing required font on disk: ${fp}`);
  }
}

const built = buildDraftPackage(config, { skipDiskCheck: false, chunkBytes: 34000 });
appendSteppedCalloutTracks(built.draftContent, calloutGroups);

// Re-serialize & re-chunk after adding stepped callout tracks
const finalDraftJson = JSON.stringify(built.draftContent);
const chunks = splitJsonCommaSafe(finalDraftJson, 34000);
const reassembled = JSON.parse(chunks.join('\n'));
if (reassembled.duration !== built.draftContent.duration) {
  throw new Error('Chunk reassembly verification failed!');
}

const validation = validateA4Draft(built.draftContent, built.draftMeta, { allowNoSubtitles: false });
console.log('VALIDATION SUMMARY:', JSON.stringify(validation.summary));
if (validation.warnings.length) {
  console.warn('WARNINGS:\n' + validation.warnings.map((w) => `  - ${w}`).join('\n'));
}
if (!validation.ok) {
  console.error('ERRORS:\n' + validation.errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

const chunksDir = path.join(OUT_DIR, 'chunks');
fs.mkdirSync(chunksDir, { recursive: true });
for (const old of fs.readdirSync(chunksDir)) {
  if (/^dc_part_\d+\.txt$/.test(old)) fs.unlinkSync(path.join(chunksDir, old));
}
chunks.forEach((c, i) => fs.writeFileSync(path.join(chunksDir, `dc_part_${i + 1}.txt`), c, 'utf8'));
fs.writeFileSync(path.join(OUT_DIR, 'draft_content.json'), finalDraftJson, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'draft_meta_info.json'), built.metaJson, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'root_meta_patch.json'), JSON.stringify(built.rootMetaPatch, null, 2), 'utf8');

console.log(`[PASS] Built & validated "${config.project.draftName}": ${chunks.length} chunks, ${(Buffer.byteLength(finalDraftJson) / 1024).toFixed(1)} KB, total ${(built.draftContent.duration / 1e6).toFixed(3)}s`);
