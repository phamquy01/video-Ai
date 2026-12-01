import type { GeoStoryboard, PolygonGeoJsonMap } from '../skills/geo-map/types';
import type {
  MixedCaption,
  ObsidianBeat,
  ObsidianStoryboard,
} from '../skills/obsidian-debate/types';
import type { PodcastStoryboard } from '../skills/podcast-typo/types';
import type { VoxStoryboard } from '../skills/vox-collage/types';
import rawPolygons from './diamond-polygons.json';

export const FPS = 30;

// 10-segment timeline synced frame-accurately to `voice_master_48k.wav` + 4 real HuyK segments
export const SEG1A_FRAMES = 112; // 0.000s - 3.733s (Obsidian Hook + Prism Crystal B-roll)
export const SEG1B_FRAMES = 144; // 3.733s - 8.533s (Real HuyK #1: 1130(5) Part A f0..144)
export const SEG2_FRAMES = 495; // 8.533s - 25.033s (Satellite Geo-Map: IND -> BRA -> ZAF)
export const SEG3A_FRAMES = 138; // 25.033s - 29.633s (Real HuyK #2: 1130(5) Part B f145..283)
export const SEG3B_FRAMES = 314; // 29.633s - 40.100s (Vox Part A: De Beers + ĐỘC QUYỀN Stamp)
export const SEG3C_FRAMES = 124; // 40.100s - 44.233s (Real HuyK #3: 1130(6) Full f0..124)
export const SEG3D_FRAMES = 242; // 44.233s - 52.300s (Vox Part B: Phim/PR Collage + Newspaper 1947)
export const SEG4_FRAMES = 348; // 52.300s - 63.900s (Podcast Lowercase Stacked Typo)
export const SEG5_FRAMES = 264; // 63.900s - 72.700s (Real HuyK #4: 1130(4) Full f0..264)
export const SEG6_FRAMES = 75; // 72.700s - 75.200s (SOP §8 Signature Outro 2.50s)

export const TOTAL_FRAMES =
  SEG1A_FRAMES +
  SEG1B_FRAMES +
  SEG2_FRAMES +
  SEG3A_FRAMES +
  SEG3B_FRAMES +
  SEG3C_FRAMES +
  SEG3D_FRAMES +
  SEG4_FRAMES +
  SEG5_FRAMES +
  SEG6_FRAMES; // 2256

export const DIAMOND_POLYGONS = rawPolygons as unknown as PolygonGeoJsonMap;

/**
 * SEGMENT 1A (0.000s - 3.733s | local 0.0 - 3.733s) — obsidian-editorial-debate
 * Narration: "Tại sao một viên kim cương lại có thể trở thành biểu tượng của tình yêu?"
 */
export const ACT1A_OBSIDIAN_STORYBOARD: ObsidianStoryboard = {
  meta: {
    title: 'Seg 1A — Bí Ẩn Biểu Tượng Tình Yêu',
    width: 1080,
    height: 1920,
    fps: FPS,
    durationSec: SEG1A_FRAMES / FPS,
    sfxBasePath: 'diamond-video/obsidian-sfx',
  },
  speakerClips: [
    {
      id: 'diamond-prism-hook',
      mediaType: 'video',
      src: 'b-roll/vid_09_prism_crystal.mp4',
      mediaStartSec: 1.0,
      startSec: 0.0,
      endSec: 3.8,
      objectPositionY: '48%',
    },
  ],
  beats: [
    {
      id: 'act1-beat-01',
      beatNumber: '01',
      kickerLabel: 'BÍ ẨN GIÁ TRỊ',
      stageMode: 'split_speaker',
      template: 'editorial_statement_pills',
      startSec: 0.0,
      endSec: SEG1A_FRAMES / FPS,
      headlineTokens: [
        { text: 'Biểu tượng ', style: 'caps_sans' },
        { text: 'tình yêu?', style: 'italic_serif' },
      ],
      pills: [
        { label: 'Vĩnh cửu', active: true },
        { label: 'Hay chiến lược?', active: false },
      ],
    },
  ],
  captions: [
    {
      id: 'act1-cap-01',
      startSec: 0.15,
      endSec: 3.65,
      tokens: [
        { text: 'BIỂU TƯỢNG CỦA', style: 'caps_sans' },
        { text: 'tình yêu?', style: 'italic_serif' },
      ],
    },
  ],
  sfxCues: [{ timeSec: 0.15, sfxId: 'node_ping', volumeDb: -20 }],
};

/**
 * SEGMENT 1B (3.733s - 8.533s | local 0.0 - 4.800s)
 * Real HuyK #1 (`huyk_mid1_1130_5.mp4`, startFrom = 0, duration = 144 frames):
 * Narration: "Nếu quay ngược thời gian hơn 200 năm trước, câu trả lời có lẽ sẽ khiến nhiều người bất ngờ."
 */
export const SEG1B_BEAT: ObsidianBeat = {
  id: 'seg1b-beat-02',
  beatNumber: '02',
  kickerLabel: 'NGƯỢC DÒNG LỊCH SỬ',
  stageMode: 'split_speaker',
  template: 'horizontal_year_timeline',
  startSec: 0.0,
  endSec: 2.45,
  startYear: '2026',
  endYear: '1800',
  subLabel: 'HƠN 200 NĂM TRƯỚC',
};

export const SEG1B_CAPTIONS: MixedCaption[] = [
  {
    id: 'seg1b-cap-01',
    startSec: 0.1,
    endSec: 2.38,
    tokens: [
      { text: 'QUAY NGƯỢC', style: 'caps_sans' },
      { text: '200 năm trước', style: 'italic_serif' },
    ],
  },
  {
    id: 'seg1b-cap-02',
    startSec: 2.45,
    endSec: 4.68,
    tokens: [
      { text: 'CÂU TRẢ LỜI', style: 'caps_sans' },
      { text: 'đầy bất ngờ', style: 'italic_serif' },
    ],
  },
];

/**
 * SEGMENT 2 (8.533s - 25.033s | local 0.0 - 16.500s) — geo-map-explainer
 * Narration:
 *   0.0-2.0s: "Ngày đó, kim cương thực sự rất hiếm."
 *   2.0-6.5s: "Trên thế giới chỉ có một vài khu vực như Ấn Độ và Brazil khai thác được..."
 *   6.5-11.3s: "Vì số lượng quá ít nên kim cương gần như chỉ xuất hiện trong giới hoàng gia và quý tộc."
 *   11.3-16.5s: "Rồi vào cuối thế kỷ 19, những mỏ kim cương khổng lồ được phát hiện tại Nam Phi, sản lượng tăng vọt."
 */
export const ACT2_GEO_STORYBOARD: GeoStoryboard = {
  meta: {
    title: 'Seg 2 — Từ Ấn Độ & Brazil Đến Mỏ Nam Phi',
    width: 1080,
    height: 1920,
    fps: FPS,
    durationSec: 16.5,
    tileBasePath: 'diamond-video/geo-assets/tiles',
    sfxBasePath: 'diamond-video/geo-sfx',
  },
  cameraKeyframes: [
    { timeSec: 0.0, lon: 78.5, lat: 20.5, zoom: 3.6, easing: 'easeInOut' },
    { timeSec: 2.2, lon: 78.9, lat: 18.5, zoom: 4.6, easing: 'easeInOut' },
    { timeSec: 4.8, lon: -48.0, lat: -14.5, zoom: 3.8, easing: 'easeInOut' },
    { timeSec: 6.7, lon: -51.9, lat: -15.0, zoom: 4.3, easing: 'easeInOut' },
    { timeSec: 11.2, lon: -10.0, lat: -18.0, zoom: 2.5, easing: 'easeInOut' },
    { timeSec: 13.2, lon: 24.76, lat: -28.74, zoom: 5.4, easing: 'easeInOut' },
    { timeSec: 16.5, lon: 24.76, lat: -28.74, zoom: 6.2, easing: 'easeInOut' },
  ],
  polygons: [
    {
      id: 'poly-india',
      isoA3: 'IND',
      startSec: 0.2,
      endSec: 6.5,
      fadeInSec: 0.5,
      fadeOutSec: 0.5,
      color: '#FACC15',
      strokeColor: '#FFFFFF',
      fillOpacity: 0.34,
      strokeWidth: 2.5,
    },
    {
      id: 'poly-brazil',
      isoA3: 'BRA',
      startSec: 3.6,
      endSec: 11.2,
      fadeInSec: 0.5,
      fadeOutSec: 0.5,
      color: '#38BDF8',
      strokeColor: '#E0F2FE',
      fillOpacity: 0.34,
      strokeWidth: 2.5,
    },
    {
      id: 'poly-south-africa',
      isoA3: 'ZAF',
      startSec: 11.5,
      endSec: 16.5,
      fadeInSec: 0.4,
      fadeOutSec: 0.2,
      color: '#FACC15',
      strokeColor: '#FFFFFF',
      fillOpacity: 0.36,
      strokeWidth: 2.5,
      morphToColor: '#EF4444',
      morphStartSec: 13.5,
      morphEndSec: 15.5,
    },
  ],
  routes: [
    {
      id: 'royal-trade-flow',
      style: 'glow_arc',
      waypoints: [
        [78.9, 17.4],
        [45.0, 28.0],
        [2.3, 48.8],
      ],
      startSec: 6.6,
      drawDurationSec: 2.0,
      endSec: 11.2,
      fadeOutSec: 0.4,
      color: '#FACC15',
      strokeWidth: 5,
    },
  ],
  radars: [
    {
      id: 'kimberley-mine-radar',
      lon: 24.76,
      lat: -28.74,
      startSec: 12.6,
      endSec: 16.5,
      color: '#EF4444',
      maxRadiusPx: 170,
      ringCount: 3,
      periodSec: 1.15,
    },
  ],
  labels: [
    {
      id: 'lbl-india',
      text: 'ẤN ĐỘ',
      lon: 78.9,
      lat: 21.5,
      startSec: 0.4,
      endSec: 6.2,
      color: '#FACC15',
      fontSizePx: 34,
    },
    {
      id: 'lbl-brazil',
      text: 'BRAZIL',
      lon: -52.0,
      lat: -12.0,
      startSec: 4.0,
      endSec: 11.0,
      color: '#FFFFFF',
      fontSizePx: 34,
    },
    {
      id: 'lbl-zaf-kimberley',
      text: 'NAM PHI · KIMBERLEY',
      lon: 24.76,
      lat: -26.0,
      startSec: 12.4,
      endSec: 16.5,
      color: '#FACC15',
      fontSizePx: 30,
      pulse: true,
    },
  ],
  cards: [
    {
      id: 'rarity-kpi',
      type: 'kpi_countup',
      title: 'THẾ KỶ 18 · CỰC KỲ HIẾM',
      subtitle: 'CHỦ YẾU TRONG HOÀNG GIA & QUÝ TỘC',
      fromValue: 0,
      toValue: 2,
      decimals: 0,
      suffix: ' VÙNG MỎ',
      countDurationSec: 1.2,
      startSec: 6.7,
      endSec: 11.2,
      topPercent: 21,
    },
    {
      id: 'supply-explosion-line',
      type: 'line_chart',
      title: 'SẢN LƯỢNG KIM CƯƠNG THẾ KỶ 19',
      lineColor: '#EF4444',
      points: [
        { xRatio: 0.14, yRatio: 0.84, label: 'CỰC HIẾM', revealDelaySec: 0.1 },
        { xRatio: 0.5, yRatio: 0.72, label: 'MỎ NAM PHI', revealDelaySec: 0.8 },
        { xRatio: 0.86, yRatio: 0.22, label: 'TĂNG VỌT', isClimax: true, revealDelaySec: 1.6 },
      ],
      startSec: 12.8,
      endSec: 16.3,
      topPercent: 20,
    },
  ],
  sfxCues: [
    { timeSec: 0.2, sfxId: 'whoosh', volumeDb: -21 },
    { timeSec: 6.7, sfxId: 'soft_tick', volumeDb: -21 },
    { timeSec: 12.6, sfxId: 'radar_ping', volumeDb: -20 },
  ],
};

/**
 * SEGMENT 3A (25.033s - 29.633s | local 0.0 - 4.600s)
 * Real HuyK #2 (`huyk_mid1_1130_5.mp4`, startFrom = 145, duration = 138 frames):
 * Narration: "Lúc này, một câu hỏi xuất hiện: nếu kim cương ngày càng nhiều, tại sao giá của nó không giảm mạnh?"
 */
export const SEG3A_CAPTIONS: MixedCaption[] = [
  {
    id: 'seg3a-cap-01',
    startSec: 0.1,
    endSec: 1.85,
    tokens: [
      { text: 'KIM CƯƠNG', style: 'caps_sans' },
      { text: 'ngày càng nhiều', style: 'italic_serif' },
    ],
  },
  {
    id: 'seg3a-cap-02',
    startSec: 1.92,
    endSec: 4.48,
    tokens: [
      { text: 'TẠI SAO GIÁ', style: 'caps_sans' },
      { text: 'không giảm mạnh?', style: 'italic_serif' },
    ],
  },
];

/**
 * SEGMENT 3B (29.633s - 40.100s | local 0.0 - 10.467s) — vox-paper-collage Part A
 * Narration:
 *   0.00-2.70s: "Câu trả lời nằm ở một cái tên: De Beers."
 *   2.70-10.467s: "Công ty này dần kiểm soát nguồn cung và định vị kim cương như biểu tượng của sự sang trọng."
 */
export const ACT3B_VOX_STORYBOARD: VoxStoryboard = {
  meta: {
    title: 'Seg 3B — Đế Chế De Beers & Kiểm Soát Nguồn Cung',
    width: 1080,
    height: 1920,
    fps: FPS,
    durationSec: SEG3B_FRAMES / FPS,
    masthead: {
      left: 'HUYK · VIỄN CHÍ BẢO',
      center: 'GIẢI MÃ ĐÁ QUÝ',
      right: 'HỒ SƠ 1888',
    },
    sfxBasePath: 'diamond-video/vox-sfx',
  },
  scenes: [
    {
      id: 'vox-02-de-beers',
      template: 'hero_cutout_circle',
      startSec: 0.0,
      endSec: 2.7,
      transitionIn: 'fade',
      transitionDurationSec: 0.25,
      headline: 'DE BEERS',
      circleColor: '#C13224',
      cutoutSrc: 'diamond-video/vox-cuts/kimberley_mine.jpg',
      fallbackIcon: 'landfill',
      tagPrimary: 'DE BEERS · 1888',
      tagSecondary: 'KIMBERLEY, NAM PHI',
      subtitleText: 'Câu trả lời nằm ở một cái tên: De Beers.',
      subtitleDelaySec: 0.15,
    },
    {
      id: 'vox-03-monopoly-supply',
      template: 'money_stamp_stat',
      startSec: 2.7,
      endSec: SEG3B_FRAMES / FPS,
      transitionIn: 'slide_wipe',
      transitionDurationSec: 0.35,
      headline: 'KIỂM SOÁT CUNG',
      headlineCondensed: true,
      subheadline: 'BIỂU TƯỢNG SANG TRỌNG & GIÁ TRỊ',
      stampText: 'ĐỘC QUYỀN',
      circleColor: '#507E74',
      cutoutSrc: 'diamond-video/vox-cuts/diamond_vault.jpg',
      fallbackIcon: 'cash_stack',
      tagPrimary: 'NGUỒN CUNG TOÀN CẦU',
      tagSecondary: 'TÁI ĐỊNH VỊ ĐẲNG CẤP',
      subtitleText:
        'Công ty này dần kiểm soát nguồn cung và xây dựng biểu tượng của sự sang trọng.',
      subtitleDelaySec: 0.2,
    },
  ],
  sfxCues: [
    { timeSec: 0.1, sfxId: 'paper_slide', volumeDb: -20 },
    { timeSec: 2.7, sfxId: 'paper_slide', volumeDb: -20 },
    { timeSec: 3.3, sfxId: 'stamp_thud', volumeDb: -20 },
  ],
};

/**
 * SEGMENT 3C (40.100s - 44.233s | local 0.0 - 4.133s)
 * Real HuyK #3 (`huyk_mid2_1130_6.mp4`, startFrom = 0, duration = 124 frames):
 * Narration: "Nhưng nước đi thiên tài nhất của họ lại không nằm ở khai thác, mà nằm ở marketing."
 */
export const SEG3C_CAPTIONS: MixedCaption[] = [
  {
    id: 'seg3c-cap-01',
    startSec: 0.1,
    endSec: 2.35,
    tokens: [
      { text: 'KHÔNG NẰM Ở', style: 'caps_sans' },
      { text: 'khai thác', style: 'italic_serif' },
    ],
  },
  {
    id: 'seg3c-cap-02',
    startSec: 2.42,
    endSec: 4.02,
    tokens: [
      { text: 'MÀ NẰM Ở', style: 'caps_sans' },
      { text: 'Marketing!', style: 'italic_serif' },
    ],
  },
];

/**
 * SEGMENT 3D (44.233s - 52.300s | local 0.0 - 8.067s) — vox-paper-collage Part B
 * Narration:
 *   0.00-5.05s: "Kim cương liên tục xuất hiện trong phim ảnh, quảng cáo và các câu chuyện tình yêu."
 *   5.05-8.067s: "Đỉnh điểm là câu khẩu hiệu nổi tiếng: Kim cương là mãi mãi."
 */
export const ACT3D_VOX_STORYBOARD: VoxStoryboard = {
  meta: {
    title: 'Seg 3D — Phim Ảnh, Quảng Cáo & Khẩu Hiệu 1947',
    width: 1080,
    height: 1920,
    fps: FPS,
    durationSec: SEG3D_FRAMES / FPS,
    masthead: {
      left: 'HUYK · VIỄN CHÍ BẢO',
      center: 'GIẢI MÃ ĐÁ QUÝ',
      right: 'HỒ SƠ 1947',
    },
    sfxBasePath: 'diamond-video/vox-sfx',
  },
  scenes: [
    {
      id: 'vox-05-cinema-romance',
      template: 'scrapbook_collage_split',
      startSec: 0.0,
      endSec: 5.05,
      transitionIn: 'fade',
      transitionDurationSec: 0.25,
      equationText: 'PHIM + PR = TÌNH YÊU',
      tiles: [
        {
          badge: 'ĐIỆN ẢNH',
          cutoutSrc: 'diamond-video/vox-cuts/vintage_romance_ring.jpg',
          fallbackIcon: 'portrait',
        },
        {
          badge: 'QUẢNG CÁO',
          cutoutSrc: 'diamond-video/vox-cuts/kimberley_mine.jpg',
          fallbackIcon: 'landfill',
        },
      ],
      subtitleText:
        'Kim cương liên tục xuất hiện trong phim ảnh, quảng cáo và các câu chuyện tình yêu.',
      subtitleDelaySec: 0.2,
    },
    {
      id: 'vox-06-forever-slogan',
      template: 'torn_newspaper_clipping',
      startSec: 5.05,
      endSec: SEG3D_FRAMES / FPS,
      transitionIn: 'slide_wipe',
      transitionDurationSec: 0.32,
      paperName: 'A Diamond Is Forever',
      section: 'CHIẾN DỊCH 1947',
      date: 'N.W. AYER',
      articleHeadline: 'Kim cương trở thành chuẩn mực lời cầu hôn thế kỷ 20',
      leftCol:
        'Khẩu hiệu bốn chữ biến một loại khoáng vật carbon thành biểu tượng tình yêu vĩnh cửu.',
      rightCol:
        'Khách hàng mua nhẫn không còn để bán lại, mà để giữ trọn một lời hứa suốt đời.',
      sourceNote: 'HỒ SƠ MARKETING NGÀNH KIM HOÀN',
      cutoutSrc: 'diamond-video/vox-cuts/vintage_romance_ring.jpg',
      subtitleText: 'Đỉnh điểm là câu khẩu hiệu nổi tiếng: Kim cương là mãi mãi.',
      subtitleDelaySec: 0.15,
    },
  ],
  sfxCues: [
    { timeSec: 0.1, sfxId: 'paper_slide', volumeDb: -20 },
    { timeSec: 5.05, sfxId: 'paper_slide', volumeDb: -20 },
  ],
};

/**
 * SEGMENT 4 (52.300s - 63.900s | local 0.0 - 11.600s) — podcast-stacked-typo
 * Narration:
 *   0.0-3.0s: "Kể từ đó, kim cương không còn đơn thuần là một loại đá quý nữa..."
 *   3.0-6.5s: "...nó trở thành biểu tượng của lời hứa, sự gắn bó và tình yêu lâu dài."
 *   6.5-11.6s: "Cho đến ngày nay, rất nhiều người mua kim cương không chỉ vì vẻ đẹp của nó, mà còn vì ý nghĩa mà nó mang theo."
 */
export const ACT4_PODCAST_STORYBOARD: PodcastStoryboard = {
  meta: {
    title: 'Seg 4 — Từ Đá Quý Thành Lời Hứa',
    width: 1080,
    height: 1920,
    fps: FPS,
    durationSec: 11.6,
    sfxBasePath: 'diamond-video/vox-sfx',
    fontFamily: '"Montserrat", sans-serif',
  },
  shots: [
    {
      id: 'pod-shot-01',
      role: 'broll',
      mediaType: 'video',
      src: 'b-roll/vid_08_sparkle_diamond.mp4',
      mediaStartSec: 0.0,
      startSec: 0.0,
      endSec: 3.6,
      transitionIn: 'hard_cut',
      transitionDurationSec: 0,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.03,
    },
    {
      id: 'pod-shot-02',
      role: 'broll',
      mediaType: 'video',
      src: 'b-roll/vid_18_luxury_necklaces.mp4',
      mediaStartSec: 0.5,
      startSec: 3.6,
      endSec: 7.6,
      transitionIn: 'cross_dissolve',
      transitionDurationSec: 1.0,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.035,
    },
    {
      id: 'pod-shot-03',
      role: 'broll',
      mediaType: 'video',
      src: 'b-roll/vid_16_diamond_facets.mp4',
      mediaStartSec: 1.0,
      startSec: 7.6,
      endSec: 11.6,
      transitionIn: 'cross_dissolve',
      transitionDurationSec: 1.0,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.035,
    },
  ],
  textStacks: [
    {
      id: 'pod-stack-01',
      startSec: 0.15,
      endSec: 3.0,
      zone: 'mid_focus',
      polarity: 'light_on_dark',
      align: 'center',
      fadeOutSec: 0.25,
      rows: [
        {
          segments: [{ text: 'không đơn thuần là', tier: 'micro', appearSec: 0.25 }],
        },
        {
          marginTopPx: -6,
          segments: [{ text: 'đá quý', tier: 'hero', appearSec: 1.05 }],
        },
      ],
    },
    {
      id: 'pod-stack-02',
      startSec: 3.2,
      endSec: 6.5,
      zone: 'upper_sky',
      polarity: 'light_on_dark',
      align: 'center',
      fadeOutSec: 0.25,
      rows: [
        {
          segments: [{ text: 'lời hứa', tier: 'hero', appearSec: 3.35 }],
        },
        {
          marginTopPx: -6,
          segments: [
            { text: 'sự gắn bó', tier: 'micro', appearSec: 4.1 },
            { text: 'và', tier: 'micro', appearSec: 4.75, gapLeftPx: 8 },
          ],
        },
        {
          marginTopPx: -8,
          segments: [{ text: 'tình yêu', tier: 'hero', appearSec: 5.1 }],
        },
      ],
    },
    {
      id: 'pod-stack-03',
      startSec: 6.7,
      endSec: 11.4,
      zone: 'mid_focus',
      polarity: 'light_on_dark',
      align: 'center',
      fadeOutSec: 0.28,
      rows: [
        {
          segments: [{ text: 'không chỉ vì', tier: 'micro', appearSec: 6.85 }],
        },
        {
          marginTopPx: -6,
          segments: [{ text: 'vẻ đẹp', tier: 'hero', appearSec: 7.75 }],
        },
        {
          marginTopPx: -8,
          segments: [
            { text: 'mà còn vì', tier: 'micro', appearSec: 8.85 },
            { text: 'ý nghĩa', tier: 'hero', appearSec: 9.45, gapLeftPx: 12 },
          ],
        },
      ],
    },
  ],
};

/**
 * SEGMENT 5 (63.900s - 72.700s | local 0.0 - 8.800s)
 * Real HuyK #4 (`huyk_closing_1130.mp4`, startFrom = 0, duration = 264 frames):
 * Narration:
 *   0.0-5.2s: "Có thể nói, giá trị của kim cương được tạo nên bởi cả vẻ đẹp tự nhiên, lịch sử hàng trăm năm."
 *   5.2-8.8s: "Nếu được chọn, mọi người sẽ chọn kim cương hay một loại đá quý khác?"
 */
export const ACT5_CLOSING_BEAT: ObsidianBeat = {
  id: 'act5-beat-05',
  beatNumber: '05',
  kickerLabel: 'GIÁ TRỊ KẾT TINH',
  stageMode: 'split_speaker',
  template: 'process_flow_nodes',
  startSec: 0.0,
  endSec: 5.2,
  nodes: [
    { label: 'Vẻ đẹp tự nhiên', icon: 'eye', active: false },
    { label: 'Lịch sử trăm năm', icon: 'courthouse', active: true },
    { label: 'Ý nghĩa gắn kết', icon: 'scales', active: false },
  ],
};

export const ACT5_CAPTIONS: MixedCaption[] = [
  {
    id: 'act5-cap-01',
    startSec: 0.2,
    endSec: 5.05,
    tokens: [
      { text: 'VẺ ĐẸP TỰ NHIÊN &', style: 'caps_sans' },
      { text: 'lịch sử trăm năm', style: 'italic_serif' },
    ],
  },
  {
    id: 'act5-cap-02',
    startSec: 5.3,
    endSec: 8.65,
    tokens: [
      { text: 'BẠN CHỌN', style: 'caps_sans' },
      { text: 'Kim cương', style: 'italic_serif' },
      { text: 'HAY', style: 'caps_sans' },
      { text: 'Đá quý khác?', style: 'italic_serif' },
    ],
  },
];
