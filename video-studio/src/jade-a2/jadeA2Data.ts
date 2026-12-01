import type { HeritageStoryboard } from '../skills/luxury-heritage/types';
import type { ObsidianStoryboard } from '../skills/obsidian-debate/types';
import type { PodcastStoryboard } from '../skills/podcast-typo/types';

export const JADE_A2_FPS = 30;
export const JADE_A2_TOTAL_FRAMES = 3221; // 107.367s matching voice.MP3 (107.363s)

export const JADE_A2_MASTER_AUDIO = 'jade-a2/jade_a2_master_mix.wav';

/**
 * TẬP 03 v7 — EXACT v4 7-SEQUENCE MULTI-SKILL ARCHITECTURE + 100% UNIQUE ON-TOPIC JADEITE CLIPS
 *
 * Preserves 100% of v4's acclaimed multi-skill style & pacing (StarMontage -> Obsidian -> Podcast -> Obsidian
 * -> Heritage -> Obsidian -> Continuous 3-Beat Split-Horizon Finale), upgraded with:
 * 1. Steady non-jumping titles across multi-angle star cuts (`StarJadeDynamicMontage.tsx`).
 * 2. Targeted replacement of generic/off-topic stock (water/tea/incense/candle/bamboo/forest) with 100% authentic
 *    Douyin jadeite footage (`v6_douyin/` + `v7_douyin/`) and editorial jadeite clips (`v3_vids/` + `v5_vids/`).
 * 3. STRICT ZERO-REPETITION BUDGET: Every B-roll & backdrop clip across all 7 Sequences appears AT MOST ONCE
 *    (except the 2 Phạm Băng Băng clips spaced >55s apart when the voice explicitly names Phạm Băng Băng again).
 * 4. `hideCutout: true` on Act IV Heritage scenes where real Douyin jadeite pieces sit centered in the backdrop.
 */
export const ACT1_MONTAGE_FROM = 0;
export const ACT1_MONTAGE_DUR = 320; // 0.000s - 10.667s (HuyK #1 at 4.60s-6.60s)

export const ACT1_OBSIDIAN_FROM = 320;
export const ACT1_OBSIDIAN_DUR = 148; // 10.667s - 15.600s (HuyK #2 at 0.00s-1.57s + moving jadeite card)

export const ACT2_PODCAST_FROM = 468;
export const ACT2_PODCAST_DUR = 624; // 15.600s - 36.400s (8 unique cuts, HuyK #3 at 11.20s-14.93s)

export const ACT3_OBSIDIAN_FROM = 1092;
export const ACT3_OBSIDIAN_DUR = 729; // 36.400s - 60.700s (HuyK #4 at 0.00s-2.33s + HuyK #5 at 13.83s-18.90s)

export const ACT4_HERITAGE_FROM = 1821;
export const ACT4_HERITAGE_DUR = 787; // 60.700s - 86.933s (HuyK #6 at 10.10s-14.93s + HuyK #7 at 18.63s-21.00s)

export const ACT5_OBSIDIAN_FROM = 2608;
export const ACT5_OBSIDIAN_DUR = 389; // 86.933s - 99.900s (HuyK #8 at 0.00s-3.73s + Sức hút riêng + So sánh giá trị)

export const ACT5_FINALE_FROM = 2997;
export const ACT5_FINALE_DUR = 224; // 99.900s - 107.367s (Continuous lip-synced HuyK #9 across 3 split-horizon beats)

/**
 * SEQ 2 — ACT I Pivot (10.667s - 15.600s, local 0.00s - 4.933s) — `obsidian-editorial-debate`
 * Unique real Douyin jadeite rings & necklaces replace water/candle/incense stock + repeated opening suite!
 */
export const act1ObsidianStoryboard: ObsidianStoryboard = {
  meta: {
    title: 'Sao Hoa Ngữ — Act I HuyK #2',
    width: 1080,
    height: 1920,
    fps: JADE_A2_FPS,
    durationSec: 4.933,
  },
  backdropClips: [
    {
      id: 'obs1-bg-1',
      src: 'jade-a2/v7_douyin/dy22_bangle_shearling.mp4',
      startSec: 0.0,
      endSec: 1.57,
      opacity: 0.44,
    },
    {
      id: 'obs1-bg-2',
      src: 'jade-a2/v7_douyin/dy09_ring_icy.mp4',
      startSec: 1.57,
      endSec: 3.3,
      opacity: 0.52,
    },
    {
      id: 'obs1-bg-3',
      src: 'jade-a2/v7_douyin/dy11_ring_vivid.mp4',
      startSec: 3.3,
      endSec: 4.94,
      opacity: 0.54,
    },
  ],
  speakerClips: [
    {
      id: 'a2-spk-ok2',
      mediaType: 'video',
      src: 'jade-a2/huyk_ok/huyk_ok_02.mp4',
      mediaStartSec: 0.0,
      startSec: 0.0,
      endSec: 1.57,
      objectPositionY: '54%',
    },
  ],
  beats: [
    {
      // 10.67s - 12.23s: "Nhưng điều thú vị là, với cô,"
      id: 'a2-beat-01a',
      beatNumber: '01',
      kickerLabel: 'ĐIỀU THÚ VỊ PHÍA SAU',
      stageMode: 'split_speaker',
      template: 'editorial_statement_pills',
      startSec: 0.0,
      endSec: 1.57,
      headlineTokens: [
        { text: 'NHƯNG ĐIỀU THÚ VỊ LÀ ', style: 'caps_sans' },
        { text: 'với riêng cô', style: 'italic_serif' },
      ],
      pills: [
        { label: 'GIÁ TRỊ VĂN HÓA', active: true },
        { label: 'CHIỀU SÂU', active: true },
      ],
    },
    {
      // 12.23s - 15.60s: "ngọc dường như không chỉ đơn thuần là một món trang sức đắt tiền."
      id: 'a2-beat-01b',
      beatNumber: '01',
      kickerLabel: 'KHÔNG CHỈ ĐƠN THUẦN LÀ',
      stageMode: 'full_dark',
      template: 'photo_stat_split',
      startSec: 1.57,
      endSec: 4.933,
      subtitleAbove: 'VƯỢT LÊN VẬT CHẤT',
      heroText: 'TRANG SỨC',
      heroItalicWord: 'đắt tiền',
      photoVideoSrc: 'jade-a2/v7_douyin/dy21_lavender_box.mp4',
      photoCaptionTop: 'PHỈ THÚY THƯỢNG HẠNG',
      photoCaptionBottom: 'Linh hồn Á Đông',
    },
  ],
  captions: [],
};

/**
 * SEQ 3 — ACT II (15.600s - 36.400s, local 0.00s - 20.800s) — `podcast-stacked-typo`
 * Exact v4 stacked typography & timing; generic bamboo/water/tea replaced with 100% unique real jadeite shots!
 */
export const act2PodcastStoryboard: PodcastStoryboard = {
  meta: {
    title: 'Sao Hoa Ngữ — Act II Văn Hóa Quân Tử',
    width: 1080,
    height: 1920,
    fps: JADE_A2_FPS,
    durationSec: 20.8,
  },
  shots: [
    {
      // 15.60s - 17.45s: "Trong văn hóa Trung Hoa..."
      id: 'a2-pod-s1-pagoda',
      role: 'broll',
      mediaType: 'video',
      src: 'jade-a2/v3_vids/live_cn_pagoda_night.mp4',
      startSec: 0.0,
      endSec: 1.85,
      transitionIn: 'hard_cut',
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.04,
    },
    {
      // 17.45s - 19.15s: "...thì ngọc từ lâu đã gắn liền với hình ảnh của người quân tử."
      id: 'a2-pod-s1b-saucer-jade',
      role: 'broll',
      mediaType: 'video',
      src: 'jade-a2/v7_douyin/dy13_earrings_saucer.mp4',
      startSec: 1.85,
      endSec: 3.55,
      transitionIn: 'cross_dissolve',
      transitionDurationSec: 0.35,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.04,
    },
    {
      // 19.15s - 21.00s: "Người xưa có câu: Quân tử ôn nhuận như ngọc"
      id: 'a2-pod-s2-scholar',
      role: 'broll',
      mediaType: 'video',
      src: 'jade-a2/v5_vids/dyn_bright_scholar.mp4',
      startSec: 3.55,
      endSec: 5.4,
      transitionIn: 'hard_cut',
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.04,
    },
    {
      // 21.00s - 23.80s: "dùng vẻ đẹp trong sáng ôn hòa của ngọc..."
      id: 'a2-pod-s3-icy-clean',
      role: 'broll',
      mediaType: 'video',
      src: 'jade-a2/v6_douyin/dy04_icy_clean.mp4',
      startSec: 5.4,
      endSec: 8.2,
      transitionIn: 'cross_dissolve',
      transitionDurationSec: 0.4,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.04,
    },
    {
      // 23.80s - 26.80s: "...để nói về phẩm hạnh và nhân cách của con người."
      id: 'a2-pod-s4-mist',
      role: 'broll',
      mediaType: 'video',
      src: 'jade-a2/v3_vids/dyn_jade_mist.mp4',
      startSec: 8.2,
      endSec: 11.2,
      transitionIn: 'cross_dissolve',
      transitionDurationSec: 0.4,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.03,
    },
    {
      // EXACT LIP-SYNCED HUYK #3 (global 26.80s - 30.53s = local 11.20s - 14.933s)
      id: 'a2-pod-s5-huyk3',
      role: 'cam_a',
      mediaType: 'video',
      src: 'jade-a2/huyk_ok/huyk_ok_03.mp4',
      mediaStartSec: 0.0,
      startSec: 11.2,
      endSec: 14.933,
      transitionIn: 'hard_cut',
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.0,
    },
    {
      // 30.53s - 32.55s: "mà nó còn là sự kết tinh của năm tháng," -> Real Douyin imperial raw jadeite cut!
      id: 'a2-pod-s6-raw-jade',
      role: 'broll',
      mediaType: 'video',
      src: 'jade-a2/v6_douyin/dy06_raw_a.mp4',
      startSec: 14.933,
      endSec: 16.95,
      transitionIn: 'hard_cut',
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.04,
    },
    {
      // 32.55s - 36.40s: "khí chất và cả sự tĩnh lặng trong tâm hồn người phụ nữ." -> Serene woman in black turtleneck wearing emerald jadeite earrings!
      id: 'a2-pod-s7-serene-woman',
      role: 'broll',
      mediaType: 'video',
      src: 'jade-a2/v7_douyin/dy12_earrings_model.mp4',
      startSec: 16.95,
      endSec: 20.8,
      transitionIn: 'cross_dissolve',
      transitionDurationSec: 0.35,
      bgLuminance: 'dark',
      kenBurnsScaleFrom: 1.0,
      kenBurnsScaleTo: 1.04,
    },
  ],
  textStacks: [
    {
      // 15.60s - 19.15s: "Trong văn hóa Trung Hoa thì ngọc từ lâu đã gắn liền với hình ảnh của người quân tử."
      id: 'a2-stack-01',
      startSec: 0.1,
      endSec: 3.5,
      zone: 'upper_sky',
      polarity: 'light_on_dark',
      align: 'center',
      rows: [
        { segments: [{ text: 'văn hóa trung hoa', tier: 'micro', appearSec: 0.15 }] },
        {
          marginTopPx: -4,
          segments: [{ text: 'người quân tử', tier: 'hero', appearSec: 2.05 }],
        },
      ],
    },
    {
      // 19.15s - 21.00s: "Người xưa có câu: Quân tử ôn nhuận như ngọc"
      id: 'a2-stack-02',
      startSec: 3.55,
      endSec: 5.38,
      zone: 'upper_sky',
      polarity: 'light_on_dark',
      align: 'center',
      rows: [
        { segments: [{ text: 'người xưa có câu', tier: 'micro', appearSec: 3.58 }] },
        {
          marginTopPx: -4,
          segments: [
            { text: 'ôn nhuận', tier: 'hero', appearSec: 4.15 },
            { text: 'như', tier: 'micro', appearSec: 4.72, gapLeftPx: 14 },
          ],
        },
        {
          marginTopPx: -8,
          segments: [{ text: 'ngọc', tier: 'hero', appearSec: 4.88 }],
        },
      ],
    },
    {
      // 21.00s - 26.80s: "dùng vẻ đẹp trong sáng ôn hòa của ngọc để nói về phẩm hạnh và nhân cách của con người."
      id: 'a2-stack-03',
      startSec: 5.45,
      endSec: 11.1,
      zone: 'upper_sky',
      polarity: 'light_on_dark',
      align: 'center',
      rows: [
        { segments: [{ text: 'vẻ đẹp trong sáng · ôn hòa', tier: 'micro', appearSec: 5.5 }] },
        {
          marginTopPx: -4,
          segments: [{ text: 'phẩm hạnh', tier: 'hero', appearSec: 7.75 }],
        },
        {
          marginTopPx: -6,
          segments: [
            { text: 'và', tier: 'micro', appearSec: 8.65 },
            { text: 'nhân cách', tier: 'hero', appearSec: 8.9, gapLeftPx: 14 },
          ],
        },
      ],
    },
    {
      // 26.80s - 30.53s: HuyK #3 "Vì vậy, một chiếc vòng ngọc ở trên tay không chỉ đơn giản là trang sức,"
      id: 'a2-stack-04-huyk3',
      startSec: 11.25,
      endSec: 14.88,
      zone: 'top_shelf',
      polarity: 'light_on_dark',
      align: 'center',
      rows: [
        { segments: [{ text: 'một chiếc vòng ngọc trên tay', tier: 'micro', appearSec: 11.3 }] },
        {
          marginTopPx: -4,
          segments: [{ text: 'không chỉ là', tier: 'hero', appearSec: 13.0 }],
        },
        {
          marginTopPx: -2,
          segments: [{ text: 'trang sức', tier: 'micro', appearSec: 13.95 }],
        },
      ],
    },
    {
      // 30.53s - 32.55s: "mà nó còn là sự kết tinh của năm tháng,"
      id: 'a2-stack-05',
      startSec: 14.98,
      endSec: 16.92,
      zone: 'upper_sky',
      polarity: 'light_on_dark',
      align: 'center',
      rows: [
        { segments: [{ text: 'mà còn là sự', tier: 'micro', appearSec: 15.0 }] },
        {
          marginTopPx: -4,
          segments: [{ text: 'kết tinh', tier: 'hero', appearSec: 15.45 }],
        },
        {
          marginTopPx: -2,
          segments: [{ text: 'của năm tháng', tier: 'micro', appearSec: 16.05 }],
        },
      ],
    },
    {
      // 32.55s - 36.40s: "khí chất và cả sự tĩnh lặng trong tâm hồn của người phụ nữ."
      id: 'a2-stack-06',
      startSec: 16.98,
      endSec: 20.72,
      zone: 'upper_sky',
      polarity: 'light_on_dark',
      align: 'center',
      rows: [
        { segments: [{ text: 'khí chất', tier: 'hero', appearSec: 17.02 }] },
        {
          marginTopPx: -6,
          segments: [
            { text: 'và sự', tier: 'micro', appearSec: 17.75 },
            { text: 'tĩnh lặng', tier: 'hero', appearSec: 18.1, gapLeftPx: 14 },
          ],
        },
        {
          marginTopPx: -2,
          segments: [{ text: 'trong tâm hồn người phụ nữ', tier: 'micro', appearSec: 19.05 }],
        },
      ],
    },
  ],
};

/**
 * SEQ 4 — ACT III (36.400s - 60.700s, local 0.00s - 24.300s) — `obsidian-editorial-debate`
 * Exact v4 beats & timing; all 7 backdrops replaced with 7 UNIQUE real Ping An Kou, jade carving & ring clips!
 */
export const act3ObsidianStoryboard: ObsidianStoryboard = {
  meta: {
    title: 'Sao Hoa Ngữ — Act III Phong Thủy & Hộ Mệnh',
    width: 1080,
    height: 1920,
    fps: JADE_A2_FPS,
    durationSec: 24.3,
  },
  backdropClips: [
    {
      id: 'obs3-bg-1',
      src: 'jade-a2/v7_douyin/dy16_pingankou_float.mp4',
      startSec: 0.0,
      endSec: 2.333,
      opacity: 0.48,
    },
    {
      id: 'obs3-bg-2',
      src: 'jade-a2/v7_douyin/dy18_pingankou_skyblue.mp4',
      startSec: 2.333,
      endSec: 6.4,
      opacity: 0.56,
    },
    {
      id: 'obs3-bg-3',
      src: 'jade-a2/v6_douyin/dy07_bamboo_a.mp4',
      startSec: 6.4,
      endSec: 9.7,
      opacity: 0.56,
    },
    {
      id: 'obs3-bg-4',
      src: 'jade-a2/v6_douyin/dy08_guanyin_a.mp4',
      startSec: 9.7,
      endSec: 13.833,
      opacity: 0.62,
    },
    {
      id: 'obs3-bg-5',
      src: 'jade-a2/v7_douyin/dy17_pingankou_snow.mp4',
      startSec: 13.833,
      endSec: 18.9,
      opacity: 0.46,
    },
    {
      id: 'obs3-bg-6',
      src: 'jade-a2/v5_vids/dyn_bright_talisman_hands.mp4',
      startSec: 18.9,
      endSec: 21.1,
      opacity: 0.56,
    },
    {
      id: 'obs3-bg-7',
      src: 'jade-a2/v7_douyin/dy10_ring_yanggreen.mp4',
      startSec: 21.1,
      endSec: 24.3,
      opacity: 0.52,
    },
  ],
  speakerClips: [
    {
      // EXACT LIP-SYNCED HUYK #4 (global 36.40s - 38.733s = local 0.00s - 2.333s)
      id: 'a2-spk-ok4',
      mediaType: 'video',
      src: 'jade-a2/huyk_ok/huyk_ok_04.mp4',
      mediaStartSec: 0.0,
      startSec: 0.0,
      endSec: 2.333,
      objectPositionY: '54%',
    },
    {
      // EXACT LIP-SYNCED HUYK #5 (global 50.233s - 55.300s = local 13.833s - 18.900s)
      id: 'a2-spk-ok5',
      mediaType: 'video',
      src: 'jade-a2/huyk_ok/huyk_ok_05.mp4',
      mediaStartSec: 0.0,
      startSec: 13.833,
      endSec: 18.9,
      objectPositionY: '54%',
    },
  ],
  beats: [
    {
      // 36.40s - 38.73s: "Bên cạnh đó, theo quan niệm của phong thủy truyền thống,"
      id: 'a2-beat-02a',
      beatNumber: '02',
      kickerLabel: 'QUAN NIỆM TRUYỀN THỐNG',
      stageMode: 'split_speaker',
      template: 'editorial_statement_pills',
      startSec: 0.0,
      endSec: 2.333,
      headlineTokens: [
        { text: 'PHONG THỦY ', style: 'caps_sans' },
        { text: 'truyền thống Á Đông', style: 'italic_serif' },
      ],
      pills: [
        { label: 'BÌNH AN', active: true },
        { label: 'HÒA HỢP', active: true },
        { label: 'MAY MẮN', active: true },
      ],
    },
    {
      // 38.73s - 42.80s: "ngọc phỉ thúy còn tượng trưng cho sự bình an, hòa hợp và may mắn."
      id: 'a2-beat-02b',
      beatNumber: '02',
      kickerLabel: 'BIỂU TƯỢNG PHỈ THÚY',
      stageMode: 'full_dark',
      template: 'icon_pills_focus',
      startSec: 2.333,
      endSec: 6.4,
      icon: 'scales',
      pills: [
        { label: 'BÌNH AN', active: true },
        { label: 'HÒA HỢP', active: true },
        { label: 'MAY MẮN', active: true },
      ],
    },
    {
      // 42.80s - 46.10s: "Những hình tượng được chạm khắc ở trên ngọc cũng thường mang những lời chúc riêng như:"
      id: 'a2-beat-03a',
      beatNumber: '03',
      kickerLabel: 'HÌNH TƯỢNG CHẠM KHẮC',
      stageMode: 'full_dark',
      template: 'editorial_statement_pills',
      startSec: 6.4,
      endSec: 9.7,
      headlineTokens: [
        { text: 'MỖI NÉT CHẠM KHẮC ', style: 'caps_sans' },
        { text: 'mang một lời chúc riêng', style: 'italic_serif' },
      ],
      pills: [
        { label: 'NGHỆ THUẬT ĐIÊU KHẮC', active: true },
        { label: 'CÁT TƯỜNG', active: true },
      ],
    },
    {
      // 46.10s - 50.23s: "cầu tài lộc, gia đình êm ấm hay sự nghiệp thuận lợi." (3 exact 1.37s intervals!)
      id: 'a2-beat-03b',
      beatNumber: '03',
      kickerLabel: 'LỜI CHÚC CÁT TƯỜNG',
      stageMode: 'full_dark',
      template: 'process_flow_nodes',
      startSec: 9.7,
      endSec: 13.833,
      nodes: [
        { label: 'CẦU TÀI LỘC', icon: 'eye', active: true },
        { label: 'GIA ĐÌNH ÊM ẤM', icon: 'user', active: true },
        { label: 'SỰ NGHIỆP THUẬN', icon: 'courthouse', active: true },
      ],
    },
    {
      // 50.23s - 55.30s: HuyK #5 "Cho dù những ý nghĩa này còn phụ thuộc vào niềm tin văn hóa, chúng vẫn khiến ngọc trở thành vật hộ mệnh..."
      id: 'a2-beat-04-huyk5',
      beatNumber: '04',
      kickerLabel: 'NIỀM TIN VĂN HÓA',
      stageMode: 'split_speaker',
      template: 'dark_quote_card',
      startSec: 13.833,
      endSec: 18.9,
      quoteText: 'Cho dù phụ thuộc niềm tin văn hóa, ngọc vẫn trở thành vật hộ mệnh quý giá.',
      quoteParts: [
        { text: 'Phụ thuộc niềm tin văn hóa, ' },
        { text: 'vẫn khiến ngọc trở thành ' },
        { text: 'vật hộ mệnh', highlight: true },
      ],
      attribution: 'TÍN NGƯỠNG Á ĐÔNG',
    },
    {
      // 55.30s - 57.50s: "...mang nhiều giá trị tinh thần đối với người sử dụng."
      id: 'a2-beat-04b',
      beatNumber: '04',
      kickerLabel: 'VẬT HỘ MỆNH GẮN BÓ',
      stageMode: 'full_dark',
      template: 'editorial_statement_pills',
      startSec: 18.9,
      endSec: 21.1,
      headlineTokens: [
        { text: 'MANG NHIỀU ', style: 'caps_sans' },
        { text: 'giá trị tinh thần', style: 'italic_serif' },
      ],
      pills: [{ label: 'ĐỐI VỚI NGƯỜI SỞ HỮU', active: true }],
    },
    {
      // 57.50s - 60.70s: "Và với Phạm Băng Băng, đó cũng là tuyên ngôn riêng của cô."
      id: 'a2-beat-05',
      beatNumber: '05',
      kickerLabel: 'VÀ VỚI PHẠM BĂNG BĂNG',
      stageMode: 'full_dark',
      template: 'photo_stat_split',
      startSec: 21.1,
      endSec: 24.3,
      subtitleAbove: 'KHÔNG CHỈ HỘ THÂN',
      heroText: 'TUYÊN NGÔN',
      heroItalicWord: 'riêng của cô',
      photoVideoSrc: 'jade-a2/v3_vids/dyn_pbb_jade_01.mp4',
      photoCaptionTop: 'PHẠM BĂNG BĂNG',
      photoCaptionBottom: 'Dấu ấn thảm đỏ',
    },
  ],
  captions: [],
};

/**
 * SEQ 5 — ACT IV (60.700s - 86.933s, local 0.00s - 26.233s) — `luxury-motif-heritage`
 * Exact v4 6 scenes; real Douyin Glassy Thủy Tinh Chủng, Dragon Stone & High-Ice cabochons + lavender/emerald
 * jadeite replace water/candle/bamboo/forest stock, with `hideCutout: true` so ZERO fake PNGs sit on real gems!
 */
export const act4HeritageStoryboard: HeritageStoryboard = {
  meta: {
    title: 'Sao Hoa Ngữ — Act IV Thủy Tinh Chủng & Bản Ngã',
    width: 1080,
    height: 1920,
    fps: JADE_A2_FPS,
    durationSec: 26.233,
    safeZoneMode: 'reels_safe_22pct',
    channelWatermark: 'HUYK · VIỄN CHÍ BẢO',
  },
  backdropClips: [
    {
      id: 'her4-bg-1',
      src: 'jade-a2/v6_douyin/dy05_glassy_a.mp4',
      startSec: 0.0,
      endSec: 4.25,
      opacity: 0.84,
    },
    {
      id: 'her4-bg-2',
      src: 'jade-a2/v7_douyin/dy25_cabochon_dragon.mp4',
      startSec: 4.25,
      endSec: 6.95,
      opacity: 0.84,
    },
    {
      id: 'her4-bg-3',
      src: 'jade-a2/v7_douyin/dy26_cabochon_highice.mp4',
      startSec: 6.95,
      endSec: 10.1,
      opacity: 0.82,
    },
    {
      id: 'her4-bg-4',
      src: 'jade-a2/v7_douyin/dy15_earrings_gourd.mp4',
      startSec: 14.933,
      endSec: 18.633,
      opacity: 0.56,
    },
    {
      id: 'her4-bg-5',
      src: 'jade-a2/v7_douyin/dy24_bangle_lavender.mp4',
      startSec: 21.0,
      endSec: 23.4,
      opacity: 0.8,
    },
    {
      id: 'her4-bg-6',
      src: 'jade-a2/v7_douyin/dy14_buttons_antique.mp4',
      startSec: 23.4,
      endSec: 26.24,
      opacity: 0.8,
    },
  ],
  scenes: [
    {
      // 60.70s - 64.95s: "Ngọc phỉ thúy mà Phạm Băng Băng yêu thích thường là loại Thủy Tinh Chủng cực kỳ quý hiếm"
      id: 'a2-act4-thuy-tinh-chung',
      type: 'encore_hero_lockup',
      startSec: 0.0,
      endSec: 4.25,
      entryFlash: true,
      headlineTop: 'THỦY TINH CHỦNG',
      headlineBottom: 'CỰC KỲ QUÝ HIẾM',
      hideCutout: true,
      signatureText: 'PHỈ THÚY THƯỢNG HẠNG',
    },
    {
      // 64.95s - 70.80s: "trong suốt, đều màu, phản chiếu ánh sáng từ bên trong. Đẹp đến mức dường như không cần lời giải thích nào thêm."
      id: 'a2-act4-svg-glassy',
      type: 'svg_motif_outline_reveal',
      startSec: 4.25,
      endSec: 10.1,
      motifPreset: 'oval_link',
      hideCutout: true,
      traits: [
        { text: 'TRONG SUỐT', highlight: false, revealSec: 4.3 },
        { text: 'ĐỀU MÀU', highlight: true, revealSec: 5.05 },
        { text: 'PHẢN QUANG', highlight: false, revealSec: 5.7 },
      ],
      drawStartSec: 4.3,
      drawEndSec: 6.85,
      phaseSplitSec: 7.0,
      finalTitle: 'VẺ ĐẸP THUẦN KHIẾT',
      finalItalicSub: 'không cần lời giải thích',
    },
    {
      // EXACT LIP-SYNCED HUYK #6 (global 70.800s - 75.633s = local 10.100s - 14.933s)
      id: 'a2-act4-huyk6-split',
      type: 'split_horizon_hook',
      startSec: 10.1,
      endSec: 14.933,
      kicker: 'SO VỚI TRANG SỨC KHÁC',
      heroTitle: 'PHỈ THÚY',
      heroItalicSub: 'hơn là phô trương',
      straddleYear: 'BẢN NGÃ',
      straddleRevealSec: 12.2,
      splitRatioY: 0.4,
      topMedia: {
        src: 'jade-a2/v6_douyin/dy02_icy_wrist_a.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 48%',
      },
      bottomMedia: {
        src: 'jade-a2/huyk_ok/huyk_ok_06.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 56%',
      },
    },
    {
      // 75.63s - 79.33s: "Với một người từng trải qua đủ đỉnh cao và thăng trầm của danh vọng"
      id: 'a2-act4-archival-peaks',
      type: 'archival_press_card',
      startSec: 14.933,
      endSec: 18.633,
      kicker: 'TRẢI QUA DANH VỌNG',
      cardVideoSrc: 'jade-a2/v3_vids/dyn_pbb_jade_02.mp4',
      cardTiltDeg: -1.8,
      subjectName: 'ĐỈNH CAO & THĂNG TRẦM',
      subjectItalicAction: 'của danh vọng',
      subjectRevealSec: 15.9,
    },
    {
      // EXACT LIP-SYNCED HUYK #7 (global 79.333s - 81.700s = local 18.633s - 21.000s)
      id: 'a2-act4-huyk7-split',
      type: 'split_horizon_hook',
      startSec: 18.633,
      endSec: 21.0,
      kicker: 'NHƯ PHẠM BĂNG BĂNG',
      heroTitle: 'LỰA CHỌN NÀY',
      heroItalicSub: 'không chỉ là',
      straddleYear: 'THẨM MỸ',
      straddleRevealSec: 19.95,
      splitRatioY: 0.4,
      topMedia: {
        src: 'jade-a2/v3_vids/dyn_jade_oriental_hook.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 26%',
      },
      bottomMedia: {
        src: 'jade-a2/huyk_ok/huyk_ok_07.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 56%',
      },
    },
    {
      // 81.70s - 86.93s: "mà chính là không gian tâm linh cá nhân, nơi sự tinh khiết, may mắn và cân bằng được trân trọng hơn cả."
      id: 'a2-act4-quadrants',
      type: 'quadrant_trait_showcase',
      startSec: 21.0,
      endSec: 26.233,
      hideCutout: true,
      quadrants: [
        { position: 'top_left', text: 'TÂM LINH', tone: 'white', revealSec: 21.35 },
        { position: 'top_right', text: 'TINH KHIẾT', tone: 'cream', revealSec: 23.25 },
        { position: 'bottom_left', text: 'MAY MẮN', tone: 'white', revealSec: 24.05 },
        { position: 'bottom_right', text: 'CÂN BẰNG', tone: 'cream', revealSec: 24.75 },
      ],
    },
  ],
  subtitles: [],
};

/**
 * SEQ 6 — ACT V Part A (86.933s - 99.900s, local 0.00s - 12.967s) — `obsidian-editorial-debate`
 * Exact v4 beats & scale comparison; 100% unique unused jadeite clips across all 5 slots!
 */
export const act5ObsidianStoryboard: ObsidianStoryboard = {
  meta: {
    title: 'Sao Hoa Ngữ — Act V Giá Trị Vượt Thời Gian',
    width: 1080,
    height: 1920,
    fps: JADE_A2_FPS,
    durationSec: 12.967,
  },
  backdropClips: [
    {
      id: 'obs5-bg-1',
      src: 'jade-a2/v3_vids/dyn_carved_ruyi_jade.mp4',
      startSec: 0.0,
      endSec: 3.733,
      opacity: 0.48,
    },
    {
      id: 'obs5-bg-2',
      src: 'jade-a2/v5_vids/dyn_bright_carved_jade.mp4',
      startSec: 3.733,
      endSec: 6.667,
      opacity: 0.56,
    },
    {
      id: 'obs5-bg-3',
      src: 'jade-a2/v5_vids/dyn_bright_jade_vs_sparkle.mp4',
      startSec: 6.667,
      endSec: 9.7,
      opacity: 0.62,
    },
    {
      id: 'obs5-bg-4',
      src: 'jade-a2/v3_vids/dyn_scholar_jade_bi.mp4',
      startSec: 9.7,
      endSec: 12.97,
      opacity: 0.58,
    },
  ],
  speakerClips: [
    {
      // EXACT LIP-SYNCED HUYK #8 (global 86.933s - 90.667s = local 0.00s - 3.733s)
      id: 'a2-spk-ok8',
      mediaType: 'video',
      src: 'jade-a2/huyk_ok/huyk_ok_08.mp4',
      mediaStartSec: 0.0,
      startSec: 0.0,
      endSec: 3.733,
      objectPositionY: '54%',
    },
  ],
  beats: [
    {
      // 86.93s - 90.67s: "Và có lẽ, chính sự kết hợp giữa vẻ đẹp tinh tế và chiều sâu văn hóa"
      id: 'a2-beat-06-huyk8',
      beatNumber: '06',
      kickerLabel: 'HỘI TỤ HAI GIÁ TRỊ',
      stageMode: 'split_speaker',
      template: 'editorial_statement_pills',
      startSec: 0.0,
      endSec: 3.733,
      headlineTokens: [
        { text: 'VẺ ĐẸP TINH TẾ ', style: 'caps_sans' },
        { text: '& chiều sâu văn hóa', style: 'italic_serif' },
      ],
      pills: [
        { label: 'TINH TẾ', active: true },
        { label: 'CHIỀU SÂU VĂN HÓA', active: true },
      ],
    },
    {
      // 90.67s - 93.60s: "...đã khiến cho phỉ thúy có sức hút riêng."
      id: 'a2-beat-06b',
      beatNumber: '06',
      kickerLabel: 'GIÁ TRỊ KHÁC BIỆT',
      stageMode: 'full_dark',
      template: 'photo_stat_split',
      startSec: 3.733,
      endSec: 6.667,
      subtitleAbove: 'KHIẾN PHỈ THÚY CÓ',
      heroText: 'SỨC HÚT',
      heroItalicWord: 'rất riêng',
      photoVideoSrc: 'jade-a2/v3_vids/dyn_glassy_cabochon.mp4',
      photoCaptionTop: 'NGỌC PHỈ THÚY',
      photoCaptionBottom: 'Vượt mọi thời đại',
    },
    {
      // 93.60s - 99.90s: "Bởi khác với những món trang sức chỉ gây ấn tượng bởi độ lấp lánh (0.2s),
      // một món ngọc đẹp còn khiến cho người ta tò mò về chất ngọc (3.0s)..."
      id: 'a2-beat-07',
      beatNumber: '07',
      kickerLabel: 'SO SÁNH GIÁ TRỊ',
      stageMode: 'full_dark',
      template: 'vertical_scale_bars',
      startSec: 6.667,
      endSec: 12.967,
      bars: [
        {
          label: 'TRANG SỨC KHÁC',
          badgeInside: 'ĐỘ LẤP LÁNH',
          heightRatio: 0.36,
          tone: 'muted',
          delaySec: 0.2,
        },
        {
          label: 'NGỌC PHỈ THÚY',
          badgeInside: 'CHẤT NGỌC · CÂU CHUYỆN',
          heightRatio: 0.9,
          tone: 'gold',
          delaySec: 2.95,
        },
      ],
    },
  ],
  captions: [],
};

/**
 * SEQ 7 — ACT V Finale (99.900s - 107.367s, local 0.00s - 7.467s) — Continuous Lip-Synced `HuyK #9`
 * Exact v4 3-beat Split-Horizon bookend CTA; all 3 top panels are 100% unique unused jadeite clips!
 */
export const act5FinaleStoryboard: HeritageStoryboard = {
  meta: {
    title: 'Sao Hoa Ngữ — Closing Bookend CTA (HuyK #9)',
    width: 1080,
    height: 1920,
    fps: JADE_A2_FPS,
    durationSec: 7.467,
    safeZoneMode: 'classic_12pct',
    channelWatermark: 'HUYK · VIỄN CHÍ BẢO',
  },
  scenes: [
    {
      id: 'a2-act5-huyk9-a',
      type: 'split_horizon_hook',
      startSec: 0.0,
      endSec: 2.367,
      kicker: 'CHẤT NGỌC & Ý NGHĨA',
      heroTitle: 'Ý NGHĨA',
      heroItalicSub: '& câu chuyện đằng sau',
      straddleYear: 'CÂU CHUYỆN',
      straddleRevealSec: 0.65,
      splitRatioY: 0.4,
      topMedia: {
        src: 'jade-a2/v3_vids/dyn_wrist_bangle_tea.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 48%',
      },
      bottomMedia: {
        src: 'jade-a2/huyk_ok/huyk_ok_09.mp4',
        mediaType: 'video',
        startFromSec: 0.0,
        muted: true,
        objectPosition: '50% 56%',
      },
    },
    {
      id: 'a2-act5-huyk9-b',
      type: 'split_horizon_hook',
      startSec: 2.367,
      endSec: 5.0,
      kicker: 'CỘNG ĐỒNG YÊU NGỌC',
      heroTitle: 'FAN CỨNG',
      heroItalicSub: 'Ngọc Phỉ Thúy?',
      straddleYear: 'FAN CỨNG?',
      straddleRevealSec: 3.15,
      splitRatioY: 0.4,
      topMedia: {
        src: 'jade-a2/v5_vids/dyn_bright_glassy_sunbeam.mp4',
        mediaType: 'video',
        startFromSec: 0.2,
        muted: true,
        objectPosition: '50% 48%',
      },
      bottomMedia: {
        src: 'jade-a2/huyk_ok/huyk_ok_09.mp4',
        mediaType: 'video',
        startFromSec: 2.367,
        muted: true,
        objectPosition: '50% 56%',
      },
    },
    {
      id: 'a2-act5-huyk9-c',
      type: 'split_horizon_hook',
      startSec: 5.0,
      endSec: 7.467,
      kicker: 'HUYK · VIỄN CHÍ BẢO',
      heroTitle: 'COMMENT',
      heroItalicSub: 'bên dưới cho HuyK nhé',
      straddleYear: 'BÌNH LUẬN',
      straddleRevealSec: 5.2,
      splitRatioY: 0.38,
      topMedia: {
        src: 'jade-a2/v5_vids/dyn_bright_wrist_daylight.mp4',
        mediaType: 'video',
        startFromSec: 0.2,
        muted: true,
        objectPosition: '50% 46%',
      },
      bottomMedia: {
        src: 'jade-a2/huyk_ok/huyk_ok_09.mp4',
        mediaType: 'video',
        startFromSec: 5.0,
        muted: true,
        objectPosition: '50% 56%',
      },
    },
  ],
  subtitles: [],
};
