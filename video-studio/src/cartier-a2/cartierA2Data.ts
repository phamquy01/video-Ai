import type { HeritageStoryboard } from '../skills/luxury-heritage/types';
import type { VoxStoryboard } from '../skills/vox-collage/types';
import type { CinematicBrollShot, MinimalAccentLabel } from '../jade-a2/CinematicBrollStage';
import type { LuxurySplitHostStageProps } from './LuxurySplitHostStage';

export const CARTIER_A2_FPS = 30;
export const CARTIER_MAIN_BODY_FRAMES = 3249; // 108.300s (source 0.800s -> 109.100s)
export const CARTIER_OUTRO_DUR = 75; // 2.500s official Signature Outro
export const CARTIER_A2_TOTAL_FRAMES = CARTIER_MAIN_BODY_FRAMES + CARTIER_OUTRO_DUR; // 3324 frames = 110.800s

export const CARTIER_MASTER_AUDIO = 'cartier-a2/cartier_master_mix.wav';
export const CARTIER_OUTRO_VIDEO = 'outro/signature_outro_real_huyk.mp4';

// Exact contiguous 18-sequence frame map (sum = 3324 frames, zero gaps/overlaps)
export const ACT1_HOOK_FROM = 0;
export const ACT1_HOOK_DUR = 127; // 0.000s - 4.240s (HuyK #1)

export const ACT1_PROOF_FROM = 127;
export const ACT1_PROOF_DUR = 223; // 4.240s - 11.680s

export const ACT2_HUYK2_FROM = 350;
export const ACT2_HUYK2_DUR = 125; // 11.680s - 15.840s (HuyK #2)

export const ACT2_ORIGIN_FROM = 475;
export const ACT2_ORIGIN_DUR = 329; // 15.840s - 26.800s

export const ACT3_HUYK3_FROM = 804;
export const ACT3_HUYK3_DUR = 120; // 26.800s - 30.800s (HuyK #3)

export const ACT3_GEO_FROM = 924;
export const ACT3_GEO_DUR = 171; // 30.800s - 36.500s (Geo-Map Paris -> London -> NY)

export const ACT4_DEAL_FROM = 1095;
export const ACT4_DEAL_DUR = 219; // 36.500s - 43.800s

export const ACT4_HUYK4_FROM = 1314;
export const ACT4_HUYK4_DUR = 148; // 43.800s - 48.720s (HuyK #4)

export const ACT4_TODAY_FROM = 1462;
export const ACT4_TODAY_DUR = 89; // 48.720s - 51.700s

export const ACT4_VOX_FROM = 1551;
export const ACT4_VOX_DUR = 157; // 51.700s - 56.920s (Vox 1957 Auction Crash)

export const ACT5_HUYK5_FROM = 1708;
export const ACT5_HUYK5_DUR = 164; // 56.920s - 62.400s (HuyK #5)

export const ACT5_CULTURED_FROM = 1872;
export const ACT5_CULTURED_DUR = 130; // 62.400s - 66.720s

export const ACT5_HUYK6_FROM = 2002;
export const ACT5_HUYK6_DUR = 187; // 66.720s - 72.960s (HuyK #6)

export const ACT6_ICONS_FROM = 2189;
export const ACT6_ICONS_DUR = 373; // 72.960s - 85.400s (1904 Santos & 1969 Love SVG)

export const ACT7_HUYK7_FROM = 2562;
export const ACT7_HUYK7_DUR = 320; // 85.400s - 96.080s (HuyK #7)

export const ACT7_DIAMOND_FROM = 2882;
export const ACT7_DIAMOND_DUR = 60; // 96.080s - 98.080s (Bright full-screen diamond pivot)

export const ACT7_HUYK8_FROM = 2942;
export const ACT7_HUYK8_DUR = 98; // 98.080s - 101.320s (HuyK #8)

export const ACT7_CONTRAST_FROM = 3040;
export const ACT7_CONTRAST_DUR = 93; // 101.320s - 104.440s

export const ACT8_BOOKEND_FROM = 3133;
export const ACT8_BOOKEND_DUR = 116; // 104.440s - 108.300s (Continuous HuyK #9)

export const CARTIER_OUTRO_FROM = 3249; // 108.300s - 110.800s

/**
 * SEQ 1 (0.000s - 4.240s): Split-Horizon Hook + Lip-Synced HuyK #1 (No small kicker!)
 */
export const act1HookHeritage: HeritageStoryboard = {
  meta: {
    title: 'Cartier A2 — Split-Horizon Hook (HuyK #1)',
    width: 1080,
    height: 1920,
    fps: CARTIER_A2_FPS,
    durationSec: 4.24,
    safeZoneMode: 'classic_12pct',
    channelWatermark: 'HUYK · VIỄN CHÍ BẢO',
  },
  scenes: [
    {
      id: 'cartier-seq1-hook',
      type: 'split_horizon_hook',
      startSec: 0.0,
      endSec: 4.24,
      heroTitle: 'TỪ CẬU HỌC VIỆC',
      heroItalicSub: 'từng bị đánh roi',
      straddleYear: 'CARTIER',
      straddleRevealSec: 1.95,
      splitRatioY: 0.44,
      topMedia: {
        src: 'cartier-a2/vids/live_royal_necklace.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 42%',
      },
      bottomMedia: {
        src: 'cartier-a2/huyk/huyk_01.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 100%',
      },
    },
  ],
  subtitles: [],
};

/**
 * SEQ 2 (4.240s - 11.680s): 1917 Pearl Necklace -> NY Mansion -> Pierre Cartier
 */
export const act1ProofShots: CinematicBrollShot[] = [
  {
    id: 'c-s2-pearl',
    startSec: 0.0,
    endSec: 2.26,
    videoSrc: 'cartier-a2/vids/b01_pearl_1917_hook.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s2-mansion',
    startSec: 2.26,
    endSec: 4.31,
    videoSrc: 'cartier-a2/vids/b02_fifth_ave_1917_mansion.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s2-pierre',
    startSec: 4.31,
    endSec: 7.44,
    videoSrc: 'cartier-a2/vids/b03_pierre_cartier_portrait.mp4',
    objectPosition: '50% 24%',
    tone: 'bright',
  },
];

export const act1ProofLabels: MinimalAccentLabel[] = [
  {
    id: 'lbl-1917-pearl',
    startSec: 0.0,
    endSec: 2.26,
    text: '1917 · CHUỖI NGỌC',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
  {
    id: 'lbl-ny-mansion',
    startSec: 2.26,
    endSec: 4.31,
    text: 'DINH THỰ NEW YORK',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
  {
    id: 'lbl-pierre',
    startSec: 4.31,
    endSec: 7.44,
    text: 'PIERRE CARTIER',
    subtext: 'Cháu nội cậu học việc',
    styleKind: 'light_pill',
    position: 'lower_third',
  },
];

/**
 * SEQ 3 (11.680s - 15.840s): 45/55 Luxury Split + HuyK #2 (Big High-Contrast Headlines)
 */
export const act2Huyk2Stage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h2-molten-gold',
      startSec: 0.0,
      endSec: 4.16,
      videoSrc: 'cartier-a2/vids/live_molten_gold.mp4',
    },
  ],
  hostVideoSrc: 'cartier-a2/huyk/huyk_02.mp4',
  cues: [
    {
      id: 'h2-c1',
      startSec: 0.0,
      endSec: 2.0,
      line1: 'LOUIS-FRANÇOIS',
      line1Color: 'white',
      line1SizePx: 82,
      line2: 'CARTIER',
      line2Color: 'gold',
      line2SizePx: 116,
    },
    {
      id: 'h2-c2',
      startSec: 2.0,
      endSec: 4.16,
      line1: 'CHA THỢ KIM LOẠI',
      line1Color: 'gold',
      line1SizePx: 84,
      line2: 'MẸ ĐI GIẶT THUÊ',
      line2Color: 'white',
      line2SizePx: 84,
    },
  ],
};

/**
 * SEQ 4 (15.840s - 26.800s): Paris Apprentice -> Vintage Tools -> 1847 Atelier -> Empress
 */
export const act2OriginShots: CinematicBrollShot[] = [
  {
    id: 'c-s4-bench',
    startSec: 0.0,
    endSec: 2.56,
    videoSrc: 'cartier-a2/vids/b04_paris_apprentice_bench.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s4-tools',
    startSec: 2.56,
    endSec: 4.56,
    videoSrc: 'cartier-a2/vids/b05_vintage_jeweler_tools.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s4-atelier',
    startSec: 4.56,
    endSec: 7.76,
    videoSrc: 'cartier-a2/vids/b06_paris_atelier_1847.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s4-empress',
    startSec: 7.76,
    endSec: 10.96,
    videoSrc: 'cartier-a2/vids/b07_empress_eugenie_court.mp4',
    objectPosition: '50% 24%',
    tone: 'bright',
  },
];

export const act2OriginLabels: MinimalAccentLabel[] = [
  {
    id: 'lbl-paris-bench',
    startSec: 0.0,
    endSec: 2.56,
    text: 'XƯỞNG KIM HOÀN PARIS',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
  {
    id: 'lbl-1847',
    startSec: 4.56,
    endSec: 7.76,
    text: '1847',
    subtext: 'Tiếp quản xưởng của thầy',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
  {
    id: 'lbl-empress',
    startSec: 7.76,
    endSec: 10.96,
    text: 'HOÀNG HẬU NƯỚC PHÁP',
    subtext: 'Chưa đầy 15 năm sau',
    styleKind: 'light_pill',
    position: 'lower_third',
  },
];

/**
 * SEQ 5 (26.800s - 30.800s): 45/55 Luxury Split + HuyK #3 (3 Grandsons)
 */
export const act3Huyk3Stage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h3-gold-ring',
      startSec: 0.0,
      endSec: 4.0,
      videoSrc: 'cartier-a2/vids/live_gold_ring.mp4',
    },
  ],
  hostVideoSrc: 'cartier-a2/huyk/huyk_03.mp4',
  cues: [
    {
      id: 'h3-c1',
      startSec: 0.0,
      endSec: 2.1,
      line1: 'CARTIER BÙNG NỔ',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'NHỜ 3 CHÁU NỘI',
      line2Color: 'gold',
      line2SizePx: 98,
    },
    {
      id: 'h3-c2',
      startSec: 2.1,
      endSec: 4.0,
      line1: 'LOUIS · JACQUES',
      line1Color: 'gold',
      line1SizePx: 88,
      line2: 'PIERRE CARTIER',
      line2Color: 'white',
      line2SizePx: 92,
    },
  ],
};

/**
 * SEQ 7 (36.500s - 43.800s): NY Lady -> $1M Double-Strand Pearls -> Fifth Avenue Mansion
 */
export const act4DealShots: CinematicBrollShot[] = [
  {
    id: 'c-s7-lady',
    startSec: 0.0,
    endSec: 2.6,
    videoSrc: 'cartier-a2/vids/b08_gilded_lady_pearls.mp4',
    objectPosition: '50% 25%',
    tone: 'bright',
  },
  {
    id: 'c-s7-pearls-1m',
    startSec: 2.6,
    endSec: 4.6,
    videoSrc: 'cartier-a2/vids/b09_pearl_double_strand_macro.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s7-fifth-ave',
    startSec: 4.6,
    endSec: 7.3,
    videoSrc: 'cartier-a2/vids/b10_morton_mansion_facade.mp4',
    tone: 'bright',
  },
];

export const act4DealLabels: MinimalAccentLabel[] = [
  {
    id: 'lbl-1m-pearls',
    startSec: 2.6,
    endSec: 4.6,
    text: '$1.000.000',
    subtext: 'Chuỗi ngọc trai hai tầng · 1917',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
  {
    id: 'lbl-fifth-ave',
    startSec: 4.6,
    endSec: 7.3,
    text: 'ĐẠI LỘ SỐ 5 · NEW YORK',
    styleKind: 'light_pill',
    position: 'lower_third',
  },
];

/**
 * SEQ 8 (43.800s - 48.720s): 45/55 Luxury Split + HuyK #4 ($100 Mansion Swap)
 */
export const act4Huyk4Stage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h4-pearls-key',
      startSec: 0.0,
      endSec: 4.92,
      videoSrc: 'cartier-a2/vids/b11_swap_backdrop_pearls_key.mp4',
    },
  ],
  hostVideoSrc: 'cartier-a2/huyk/huyk_04.mp4',
  cues: [
    {
      id: 'h4-c1',
      startSec: 0.0,
      endSec: 1.95,
      line1: 'CHUỖI NGỌC TRAI',
      line1Color: 'white',
      line1SizePx: 84,
      line2: '+ $100 TIỀN MẶT',
      line2Color: 'gold',
      line2SizePx: 102,
    },
    {
      id: 'h4-c2',
      startSec: 1.95,
      endSec: 3.5,
      line1: 'ĐỔI LẤY NGUYÊN',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'TÒA DINH THỰ',
      line2Color: 'gold',
      line2SizePx: 106,
    },
    {
      id: 'h4-c3',
      startSec: 3.5,
      endSec: 4.92,
      line1: 'CHỐT THƯƠNG VỤ',
      line1Color: 'gold',
      line1SizePx: 100,
      line2: 'ĐẠI LỘ SỐ 5',
      line2Color: 'white',
      line2SizePx: 86,
    },
  ],
};

/**
 * SEQ 9 (48.720s - 51.700s): Cartier US Flagship Mansion Today
 */
export const act4TodayShots: CinematicBrollShot[] = [
  {
    id: 'c-s9-flagship',
    startSec: 0.0,
    endSec: 2.98,
    videoSrc: 'cartier-a2/vids/b12_cartier_flagship_today.mp4',
    tone: 'bright',
  },
];

export const act4TodayLabels: MinimalAccentLabel[] = [
  {
    id: 'lbl-today-flagship',
    startSec: 0.0,
    endSec: 2.98,
    text: 'ĐẾN HÔM NAY',
    subtext: 'Cửa hàng chính của Cartier ở Mỹ',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
];

/**
 * SEQ 10 (51.700s - 56.920s): Vox Paper Collage — Giant 1957 Stat + $1M -> $170K Bar Chart
 */
export const act4VoxAuction: VoxStoryboard = {
  meta: {
    title: 'Cartier A2 — 1957 Auction Crash',
    width: 1080,
    height: 1920,
    fps: CARTIER_A2_FPS,
    durationSec: 5.22,
    masthead: {
      left: 'HỒ SƠ CARTIER',
      center: 'NEW YORK · 1957',
      right: 'ĐẤU GIÁ',
    },
  },
  scenes: [
    {
      id: 'vox-1957-stat',
      template: 'big_stat_kinetic',
      startSec: 0.0,
      endSec: 2.55,
      transitionIn: 'hard_cut',
      kickerText: 'ĐEM RA ĐẤU GIÁ',
      statText: '1957',
      subheadline: 'CHUỖI NGỌC TRAI $1 TRIỆU',
      useSerif: false,
      showCompass: true,
      showBurstLines: true,
    },
    {
      id: 'vox-1957-chart',
      template: 'editorial_bar_chart',
      startSec: 2.55,
      endSec: 5.22,
      transitionIn: 'slide_wipe',
      transitionDurationSec: 0.35,
      headline: 'CHỈ CÒN $170.000',
      subheadline: 'GIẢM 83% SAU 40 NĂM',
      bars: [
        {
          label: '1917',
          valueText: '$1.000.000',
          heightRatio: 1.0,
          color: '#141414',
          delaySec: 0.05,
        },
        {
          label: '1957',
          valueText: '$170.000',
          heightRatio: 0.22,
          color: '#D32F2F',
          delaySec: 0.3,
        },
      ],
    },
  ],
};

/**
 * SEQ 11A (56.920s - 62.400s): 45/55 Luxury Split + HuyK #5 (Rarity Value)
 */
export const act5Huyk5Stage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h5-oyster-pearl',
      startSec: 0.0,
      endSec: 5.48,
      videoSrc: 'cartier-a2/vids/b13_obsidian_natural_oyster_pearl.mp4',
    },
  ],
  hostVideoSrc: 'cartier-a2/huyk/huyk_05.mp4',
  cues: [
    {
      id: 'h5-c1',
      startSec: 0.0,
      endSec: 2.65,
      line1: 'VÌ SAO RỚT GIÁ?',
      line1Color: 'gold',
      line1SizePx: 108,
      line2: 'GÓC NHÌN NGƯỜI THỢ',
      line2Color: 'white',
      line2SizePx: 72,
    },
    {
      id: 'h5-c2',
      startSec: 2.65,
      endSec: 5.48,
      line1: 'GIÁ TRỊ NGỌC TRAI',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'NẰM Ở ĐỘ HIẾM',
      line2Color: 'gold',
      line2SizePx: 106,
    },
  ],
};

/**
 * SEQ 11B (62.400s - 66.720s): Cultured Pearls Harvest -> Abundance & Price Drop
 */
export const act5CulturedShots: CinematicBrollShot[] = [
  {
    id: 'c-s11-harvest',
    startSec: 0.0,
    endSec: 2.15,
    videoSrc: 'cartier-a2/vids/b14_cultured_pearl_harvest.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s11-abundance',
    startSec: 2.15,
    endSec: 4.32,
    videoSrc: 'cartier-a2/vids/b15_cultured_pearls_abundance.mp4',
    tone: 'bright',
  },
];

export const act5CulturedLabels: MinimalAccentLabel[] = [
  {
    id: 'lbl-cultured-harvest',
    startSec: 0.0,
    endSec: 2.15,
    text: 'NGỌC TRAI NUÔI CẤY',
    styleKind: 'light_pill',
    position: 'top_safe',
  },
  {
    id: 'lbl-price-drop',
    startSec: 2.15,
    endSec: 4.32,
    text: 'HẾT HIẾM · GIÁ RỚT',
    styleKind: 'gold_minimal',
    position: 'lower_third',
  },
];

/**
 * SEQ 11C (66.720s - 72.960s): 45/55 Luxury Split + HuyK #6 (Craftsmanship Endures)
 */
export const act5Huyk6Stage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h6-gold-bullion',
      startSec: 0.0,
      endSec: 6.24,
      videoSrc: 'cartier-a2/vids/live_gold_bullion.mp4',
    },
  ],
  hostVideoSrc: 'cartier-a2/huyk/huyk_06.mp4',
  cues: [
    {
      id: 'h6-c1',
      startSec: 0.0,
      endSec: 2.4,
      line1: 'VẬT LIỆU',
      line1Color: 'white',
      line1SizePx: 88,
      line2: 'CÓ THỂ MẤT GIÁ',
      line2Color: 'red',
      line2SizePx: 98,
    },
    {
      id: 'h6-c2',
      startSec: 2.4,
      endSec: 4.7,
      line1: 'NHƯNG TAY NGHỀ',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'KHÔNG MẤT GIÁ',
      line2Color: 'gold',
      line2SizePx: 104,
    },
    {
      id: 'h6-c3',
      startSec: 4.7,
      endSec: 6.24,
      line1: 'DI SẢN CARTIER',
      line1Color: 'gold',
      line1SizePx: 96,
      line2: 'CÒN NHIỀU HƠN THẾ',
      line2Color: 'white',
      line2SizePx: 78,
    },
  ],
};

/**
 * SEQ 12 (72.960s - 85.400s): Luxury Heritage — 1904 Santos & 1969 Love Bracelet SVG
 */
export const act6IconsHeritage: HeritageStoryboard = {
  meta: {
    title: 'Cartier A2 — 1904 Santos & 1969 Love',
    width: 1080,
    height: 1920,
    fps: CARTIER_A2_FPS,
    durationSec: 12.44,
    safeZoneMode: 'reels_safe_22pct',
    channelWatermark: 'HUYK · VIỄN CHÍ BẢO',
  },
  backdropClips: [
    {
      id: 'her6-santos-watch',
      src: 'cartier-a2/vids/b17_santos_wristwatch_macro.mp4',
      startSec: 4.0,
      endSec: 7.74,
      opacity: 0.86,
    },
    {
      id: 'her6-love-bracelet',
      src: 'cartier-a2/vids/b18_love_bracelet_screwdriver.mp4',
      startSec: 7.74,
      endSec: 12.44,
      opacity: 0.86,
    },
  ],
  scenes: [
    {
      id: 'her6-1904-biplane',
      type: 'framed_era_counter',
      startSec: 0.0,
      endSec: 4.0,
      entryFlash: true,
      originYear: 1847,
      targetYear: 1904,
      rollStartSec: 0.15,
      rollDurationSec: 0.9,
      kickerLabel: 'BẠN PHI CÔNG PARIS',
      italicComeback: 'xem giờ không buông tay lái',
      frameMedia: {
        src: 'cartier-a2/vids/b16_santos_1904_biplane.mp4',
        mediaType: 'video',
        muted: true,
        objectPosition: '50% 45%',
      },
    },
    {
      id: 'her6-santos-lockup',
      type: 'encore_hero_lockup',
      startSec: 4.0,
      endSec: 7.74,
      entryFlash: true,
      hideCutout: true,
      headlineTop: 'ĐỒNG HỒ ĐEO TAY',
      headlineBottom: 'ĐẦU TIÊN THẾ GIỚI',
    },
    {
      id: 'her6-love-svg',
      type: 'svg_motif_outline_reveal',
      startSec: 7.74,
      endSec: 12.44,
      motifPreset: 'custom',
      customSvgPath:
        'M 188 18 C 280 18 310 120 310 260 C 310 400 280 502 188 502 C 96 502 66 400 66 260 C 66 120 96 18 188 18 Z',
      hideCutout: true,
      drawStartSec: 7.9,
      drawEndSec: 10.6,
      phaseSplitSec: 10.7,
      finalTitle: 'CARTIER LOVE · 1969',
      finalItalicSub: 'dùng tuốc nơ vít mới tháo được',
      traits: [
        { text: '1969', highlight: true, revealSec: 7.9 },
        { text: 'VÒNG TAY KHÓA VÍT', revealSec: 9.1 },
        { text: 'DÙNG TUỐC NƠ VÍT', highlight: true, revealSec: 10.3 },
      ],
    },
  ],
  subtitles: [],
};

/**
 * SEQ 13A (85.400s - 96.080s): 45/55 Luxury Split + Continuous HuyK #7 (Love Bracelet Precision)
 */
export const act7Huyk7Stage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h7-screw-macro',
      startSec: 0.0,
      endSec: 3.6,
      videoSrc: 'cartier-a2/vids/b19_love_screw_macro.mp4',
    },
    {
      id: 'h7-micrometer',
      startSec: 3.6,
      endSec: 10.68,
      videoSrc: 'cartier-a2/vids/b20_micrometer_precision.mp4',
    },
  ],
  hostVideoSrc: 'cartier-a2/huyk/huyk_07.mp4',
  cues: [
    {
      id: 'h7-c1',
      startSec: 0.0,
      endSec: 2.1,
      line1: 'KHÔNG CHỈ LÀ',
      line1Color: 'white',
      line1SizePx: 84,
      line2: '2 NỬA BẮT VÍT',
      line2Color: 'gold',
      line2SizePx: 102,
    },
    {
      id: 'h7-c2',
      startSec: 2.1,
      endSec: 3.6,
      line1: 'NGƯỜI LÀM NGHỀ',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'MỚI HIỂU ĐƯỢC',
      line2Color: 'gold',
      line2SizePx: 96,
    },
    {
      id: 'h7-c3',
      startSec: 3.6,
      endSec: 4.95,
      badge: '01',
      line1: 'HAI NỬA',
      line1Color: 'white',
      line1SizePx: 82,
      line2: 'KHỚP KHÍT',
      line2Color: 'gold',
      line2SizePx: 112,
    },
    {
      id: 'h7-c4',
      startSec: 4.95,
      endSec: 6.2,
      badge: '02',
      line1: 'CON VÍT',
      line1Color: 'white',
      line1SizePx: 82,
      line2: 'NẰM PHẲNG',
      line2Color: 'gold',
      line2SizePx: 112,
    },
    {
      id: 'h7-c5',
      startSec: 6.2,
      endSec: 7.5,
      badge: '03',
      line1: 'ĐEO LÊN TAY',
      line1Color: 'white',
      line1SizePx: 82,
      line2: 'KHÔNG CẤN',
      line2Color: 'gold',
      line2SizePx: 112,
    },
    {
      id: 'h7-c6',
      startSec: 7.5,
      endSec: 10.68,
      badge: '0.01 MM',
      line1: 'TỪNG PHẦN NHỎ',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'CỦA MILIMÉT',
      line2Color: 'gold',
      line2SizePx: 108,
    },
  ],
};

/**
 * SEQ 13B (96.080s - 98.080s): Bright Full-Screen Diamond Pivot
 */
export const act7DiamondStage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h7b-diamond',
      startSec: 0.0,
      endSec: 2.0,
      videoSrc: 'cartier-a2/vids/live_sparkle_diamond.mp4',
    },
  ],
  fullScreenBroll: true,
  cues: [
    {
      id: 'h7b-c1',
      startSec: 0.0,
      endSec: 2.0,
      line1: 'KHÔNG PHẢI KIM CƯƠNG',
      line1Color: 'white',
      line1SizePx: 80,
      line2: 'HAY VUA CHÚA',
      line2Color: 'gold',
      line2SizePx: 108,
    },
  ],
};

/**
 * SEQ 13C (98.080s - 101.320s): 45/55 Luxury Split + HuyK #8 (Solve With Craftsmanship)
 */
export const act7Huyk8Stage: LuxurySplitHostStageProps = {
  topShots: [
    {
      id: 'h8-bench-sketch',
      startSec: 0.0,
      endSec: 3.24,
      videoSrc: 'cartier-a2/vids/b21_obsidian_bench_sketch.mp4',
    },
  ],
  hostVideoSrc: 'cartier-a2/huyk/huyk_08.mp4',
  cues: [
    {
      id: 'h8-c1',
      startSec: 0.0,
      endSec: 1.65,
      line1: 'BẮT ĐẦU TỪ',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'VẤN ĐỀ CÓ THẬT',
      line2Color: 'gold',
      line2SizePx: 96,
    },
    {
      id: 'h8-c2',
      startSec: 1.65,
      endSec: 3.24,
      line1: 'GIẢI QUYẾT BẰNG',
      line1Color: 'white',
      line1SizePx: 84,
      line2: 'TAY NGHỀ',
      line2Color: 'gold',
      line2SizePx: 118,
    },
  ],
};

/**
 * SEQ 14 (101.320s - 104.440s): Not From The Palace -> From The Workbench
 */
export const act7ContrastShots: CinematicBrollShot[] = [
  {
    id: 'c-s14-palace',
    startSec: 0.0,
    endSec: 1.53,
    videoSrc: 'cartier-a2/vids/b22_palace_hall_bright.mp4',
    tone: 'bright',
  },
  {
    id: 'c-s14-bench',
    startSec: 1.53,
    endSec: 3.12,
    videoSrc: 'cartier-a2/vids/b23_workbench_hands_bright.mp4',
    tone: 'bright',
  },
];

export const act7ContrastLabels: MinimalAccentLabel[] = [
  {
    id: 'lbl-not-palace',
    startSec: 0.0,
    endSec: 1.53,
    text: 'KHÔNG TỪ CUNG ĐIỆN',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
  {
    id: 'lbl-from-bench',
    startSec: 1.53,
    endSec: 3.12,
    text: 'BẮT ĐẦU TỪ BÀN THỢ',
    styleKind: 'gold_minimal',
    position: 'top_safe',
  },
];

/**
 * SEQ 15 (104.440s - 108.300s): Continuous Bookend Finale + Lip-Synced HuyK #9 (No tiny kicker!)
 */
export const act8BookendHeritage: HeritageStoryboard = {
  meta: {
    title: 'Cartier A2 — 1917 Closing Question (HuyK #9)',
    width: 1080,
    height: 1920,
    fps: CARTIER_A2_FPS,
    durationSec: 3.86,
    safeZoneMode: 'classic_12pct',
    channelWatermark: 'HUYK · VIỄN CHÍ BẢO',
  },
  scenes: [
    {
      id: 'cartier-seq15-a',
      type: 'split_horizon_hook',
      startSec: 0.0,
      endSec: 1.7,
      heroTitle: 'NẾU LÀ ANH CHỊ',
      heroItalicSub: 'ở đại lộ số 5 ngày ấy',
      straddleYear: '1917',
      straddleRevealSec: 0.35,
      splitRatioY: 0.44,
      topMedia: {
        src: 'cartier-a2/vids/b24a_finale_pearl_velvet.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 48%',
      },
      bottomMedia: {
        src: 'cartier-a2/huyk/huyk_09.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 100%',
      },
    },
    {
      id: 'cartier-seq15-b',
      type: 'split_horizon_hook',
      startSec: 1.7,
      endSec: 3.86,
      heroTitle: 'BẠN CHỌN GÌ?',
      straddleYear: 'CHỌN GÌ?',
      straddleRevealSec: 1.85,
      splitRatioY: 0.44,
      topMedia: {
        src: 'cartier-a2/vids/b24b_finale_split_compare.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 50%',
      },
      bottomMedia: {
        src: 'cartier-a2/huyk/huyk_09.mp4',
        mediaType: 'video',
        startFromSec: 1.7,
        muted: true,
        objectPosition: '50% 100%',
      },
    },
  ],
  subtitles: [],
};
