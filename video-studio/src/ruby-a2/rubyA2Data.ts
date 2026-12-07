import type { VoxStoryboard } from '../skills/vox-collage/types';
import type { RubyHeadlineCue, RubyMediaShot } from './RubyCinemaStage';

export const RUBY_A2_FPS = 30;
export const RUBY_THUMB_FRAMES = 2; // Exact 2-frame opening HuyK Thumbnail (0..0.0667s, SOP §6.6 & A4 §4c)
export const RUBY_MAIN_BODY_FRAMES = 2100; // 70.000s synced 1:1 to `ruby_master_mix.wav`
export const RUBY_OUTRO_DUR = 67; // Exact 2.233s official E:\Outtro\0716 (1).mov
export const RUBY_A2_TOTAL_FRAMES = RUBY_THUMB_FRAMES + RUBY_MAIN_BODY_FRAMES + RUBY_OUTRO_DUR; // 2169 frames = 72.300s

export const RUBY_MASTER_AUDIO = 'ruby-a2/ruby_master_mix.wav';
export const RUBY_OUTRO_WHOOSH_SFX = 'ruby-a2/sfx_whoosh.wav';
export const RUBY_OUTRO_VIDEO = 'ruby-a2/official_outro_0716.mp4';

// Exact contiguous 14-sequence frame map (2-frame Thumb + 12 body seqs + 67-frame Official Outro 0716 = 2169 frames)
export const SEQ0_THUMB_FROM = 0;
export const SEQ0_THUMB_DUR = RUBY_THUMB_FRAMES; // frames 0..2 (0.000s - 0.067s)

export const SEQ1_HOOK_FROM = 2;
export const SEQ1_HOOK_DUR = 195; // 0.067s - 6.567s

export const SEQ2_REVEAL_FROM = 197;
export const SEQ2_REVEAL_DUR = 180; // 6.567s - 12.567s

export const SEQ3_SUNRISE_FROM = 377;
export const SEQ3_SUNRISE_DUR = 128; // 12.567s - 16.833s

export const SEQ4_VOX_RECORD_FROM = 505;
export const SEQ4_VOX_RECORD_DUR = 122; // 16.833s - 20.900s

export const SEQ5_FINGERTIP_FROM = 627;
export const SEQ5_FINGERTIP_DUR = 137; // 20.900s - 25.467s

export const SEQ6_COLOR_FROM = 764;
export const SEQ6_COLOR_DUR = 202; // 25.467s - 32.200s

export const SEQ7_GEO_MYANMAR_FROM = 966;
export const SEQ7_GEO_MYANMAR_DUR = 122; // 32.200s - 36.267s

export const SEQ8_SCARCITY_FROM = 1088;
export const SEQ8_SCARCITY_DUR = 115; // 36.267s - 40.100s

export const SEQ9_COUNTERFEIT_FROM = 1203;
export const SEQ9_COUNTERFEIT_DUR = 347; // 40.100s - 51.667s

export const SEQ10_POWER_FROM = 1550;
export const SEQ10_POWER_DUR = 206; // 51.667s - 58.533s

export const SEQ11_VOX_DEBEERS_FROM = 1756;
export const SEQ11_VOX_DEBEERS_DUR = 179; // 58.533s - 64.500s

export const SEQ12_CHOICE_CTA_FROM = 1935;
export const SEQ12_CHOICE_CTA_DUR = 167; // 64.500s - 70.067s

export const SEQ13_OUTRO_FROM = 2102; // 70.067s - 72.300s (Official 0716 (1).mov)

// ============================================================================
// SEQ 1 (0.00s - 6.50s): "Kim cương đã không hề hiếm. Vậy đá quý nào mới thật sự đắt? Hôm nay Huy K kể anh chị nghe. Câu trả lời sẽ khiến anh chị bất ngờ..."
// 100% BRAND-NEW Diamond visuals (ZERO recycled workspace diamond stock!)
// ============================================================================
export const seq1HookShots: RubyMediaShot[] = [
  {
    id: 'r-s1-fresh-diamond-6ct',
    startSec: 0.0,
    endSec: 1.48,
    kind: 'video',
    src: 'ruby-a2/vids/vid_fresh_diamond_01.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.08,
  },
  {
    id: 'r-s1-fresh-royal-necklace',
    startSec: 1.48,
    endSec: 3.22,
    kind: 'image',
    src: 'ruby-a2/fresh_diamonds/cat_neck_2.jpg',
    objectPosition: '50% 48%',
    scaleFrom: 1.04,
    scaleTo: 1.16,
    filterCss: 'contrast(1.10) saturate(1.16)',
  },
  {
    id: 'r-s1-met-jewel',
    startSec: 3.22,
    endSec: 6.55,
    kind: 'image',
    src: 'ruby-a2/imgs/s_ruby_finger_2.jpg',
    objectPosition: '50% 52%',
    scaleFrom: 1.04,
    scaleTo: 1.16,
    filterCss: 'contrast(1.08) saturate(1.16) brightness(0.98)',
  },
];

export const seq1HookHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s1-1',
    startSec: 0.0,
    endSec: 1.45,
    headline: 'KIM CƯƠNG',
    subline: 'KHÔNG HỀ HIẾM',
    tone: 'white',
    position: 'top_safe',
  },
  {
    id: 'h-s1-2',
    startSec: 1.48,
    endSec: 3.20,
    headline: 'ĐÁ QUÝ NÀO',
    subline: 'MỚI THẬT SỰ ĐẮT?',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h-s1-3',
    startSec: 3.24,
    endSec: 6.45,
    kicker: 'HUYK KỂ ANH CHỊ NGHE',
    headline: 'CÂU TRẢ LỜI',
    subline: 'SẼ KHIẾN BẠN BẤT NGỜ',
    tone: 'gold',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 2 (6.50s - 12.50s): "...đó là Ruby. Một viên Ruby huyết bồ câu Myanmar hoàn hảo có thể đắt hơn kim cương cùng kích cỡ."
// ============================================================================
export const seq2RevealShots: RubyMediaShot[] = [
  {
    id: 'r-s2-tweezers',
    startSec: 0.0,
    endSec: 1.95,
    kind: 'video',
    src: 'ruby-a2/vids/vid_02_ruby_tweezers.mp4',
    scaleFrom: 1.02,
    scaleTo: 1.08,
  },
  {
    id: 'r-s2-velvet',
    startSec: 1.95,
    endSec: 3.70,
    kind: 'video',
    src: 'ruby-a2/vids/vid_10_ruby_velvet_box.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.06,
  },
  {
    id: 'r-s2-sunlight-ring',
    startSec: 3.70,
    endSec: 6.05,
    kind: 'video',
    src: 'ruby-a2/vids/vid_12_ruby_sunlight_ring.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.06,
  },
];

export const seq2RevealHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s2-1',
    startSec: 0.0,
    endSec: 1.92,
    kicker: 'ĐÁP ÁN',
    headline: 'ĐÓ LÀ RUBY',
    tone: 'crimson',
    position: 'top_safe',
  },
  {
    id: 'h-s2-2',
    startSec: 1.95,
    endSec: 3.68,
    headline: 'HUYẾT BỒ CÂU',
    subline: 'MYANMAR HOÀN HẢO',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h-s2-3',
    startSec: 3.70,
    endSec: 5.95,
    kicker: 'SO SÁNH GIÁ TRỊ',
    headline: 'ĐẮT HƠN KIM CƯƠNG',
    subline: 'CÙNG KÍCH CỠ',
    tone: 'gold',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 3 (12.50s - 16.77s): "Viên Sunrise Ruby nặng 25 carat từng được bán với giá hơn 30 triệu đô la,"
// ============================================================================
export const seq3SunriseShots: RubyMediaShot[] = [
  {
    id: 'r-s3-sunrise-gem',
    startSec: 0.0,
    endSec: 2.25,
    kind: 'image',
    src: 'ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg',
    objectPosition: '50% 50%',
    scaleFrom: 1.0,
    scaleTo: 1.13,
    filterCss: 'contrast(1.10) saturate(1.20)',
  },
  {
    id: 'r-s3-sunrise-macro-value',
    startSec: 2.25,
    endSec: 4.30,
    kind: 'image',
    src: 'ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg',
    objectPosition: '50% 48%',
    scaleFrom: 1.26,
    scaleTo: 1.40,
    filterCss: 'contrast(1.14) saturate(1.28) brightness(1.06)',
  },
];

export const seq3SunriseHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s3-1',
    startSec: 0.0,
    endSec: 2.22,
    kicker: 'HUYỀN THOẠI ĐẤU GIÁ',
    headline: 'SUNRISE RUBY',
    subline: 'NẶNG 25 CARAT',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h-s3-2',
    startSec: 2.25,
    endSec: 4.22,
    kicker: 'ĐẤU GIÁ QUỐC TẾ · GENEVA',
    headline: 'HƠN $30 TRIỆU USD',
    subline: 'SOTHEBY\'S · 2015',
    tone: 'gold',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 4 (16.77s - 20.83s): "lập kỷ lục thế giới. 30 triệu đô, tức gần 800 tỷ đồng"
// Vox Archival Newsprint & Money Stamp Skill
// ============================================================================
export const seq4VoxRecordStoryboard: VoxStoryboard = {
  meta: {
    title: 'Sunrise Ruby — Kỷ lục thế giới $30 Triệu USD (~800 Tỷ đồng)',
    width: 1080,
    height: 1920,
    fps: RUBY_A2_FPS,
    durationSec: 4.07,
    masthead: {
      left: 'HUYK · VIỄN CHÍ BẢO',
      center: 'KỶ LỤC ĐÁ QUÝ',
      right: 'GENEVA · 2015',
    },
  },
  scenes: [
    {
      id: 'vox-record-30m',
      template: 'big_stat_kinetic',
      startSec: 0.0,
      endSec: 1.50,
      transitionIn: 'hard_cut',
      kickerText: 'LẬP KỶ LỤC THẾ GIỚI',
      statText: '$30 TRIỆU',
      statColor: '#B91C1C',
      subheadline: 'SUNRISE RUBY · 25 CARAT',
      showBurstLines: true,
      cutoutSrc: 'ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg',
    },
    {
      id: 'vox-record-800ty',
      template: 'money_stamp_stat',
      startSec: 1.50,
      endSec: 4.07,
      transitionIn: 'slide_wipe',
      transitionDurationSec: 0.28,
      headline: '~800 TỶ ĐỒNG',
      headlineCondensed: true,
      subheadline: 'CHO MỘT VIÊN RUBY DUY NHẤT',
      stampText: 'KỶ LỤC',
      circleColor: '#B91C1C',
      cutoutSrc: 'ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg',
      tagPrimary: '25 CARAT',
      tagSecondary: '~$30M USD',
    },
  ],
};

// ============================================================================
// SEQ 5 (20.83s - 25.40s): "cho một viên đá cỡ đầu ngón tay. Vì sao lại đắt như vậy? Huy K tóm gọn 3 lý do."
// ============================================================================
export const seq5FingertipShots: RubyMediaShot[] = [
  {
    id: 'r-s5-fingertip',
    startSec: 0.0,
    endSec: 1.72,
    kind: 'video',
    src: 'ruby-a2/vids/vid_13_ruby_fingertip.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.07,
  },
  {
    id: 'r-s5-three-reasons',
    startSec: 1.72,
    endSec: 4.60,
    kind: 'video',
    src: 'ruby-a2/vids/vid_08_ruby_facets_pan.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.06,
  },
];

export const seq5FingertipHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s5-1',
    startSec: 0.0,
    endSec: 1.70,
    headline: 'CỠ ĐẦU NGÓN TAY',
    subline: 'GIÁ ~800 TỶ ĐỒNG',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h-s5-2',
    startSec: 1.72,
    endSec: 4.52,
    kicker: 'HUYK TÓM GỌN',
    headline: 'VÌ SAO ĐẮT NHƯ VẬY?',
    subline: '3 LÝ DO CỐT LÕI',
    tone: 'gold',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 6 (25.40s - 32.13s): "Thứ nhất là màu sắc. Màu đỏ huyết bồ câu rực rỡ, càng nhìn càng mê. Mà trong tự nhiên, màu đỏ hoàn hảo gần như không tồn tại."
// ============================================================================
export const seq6ColorShots: RubyMediaShot[] = [
  {
    id: 'r-s6-ruby247',
    startSec: 0.0,
    endSec: 2.55,
    kind: 'video',
    src: 'ruby-a2/vids/vid_14_ruby_247_clean.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.07,
  },
  {
    id: 'r-s6-crystal-glow',
    startSec: 2.55,
    endSec: 3.85,
    kind: 'image',
    src: 'ruby-a2/imgs/wpage_ruby.jpg',
    objectPosition: '50% 50%',
    scaleFrom: 1.05,
    scaleTo: 1.16,
    filterCss: 'contrast(1.12) saturate(1.22)',
  },
  {
    id: 'r-s6-burma-marble',
    startSec: 3.85,
    endSec: 6.75,
    kind: 'image',
    src: 'ruby-a2/imgs/wiki_01_burma_ruby_marble.jpg',
    objectPosition: '50% 48%',
    scaleFrom: 1.04,
    scaleTo: 1.15,
    filterCss: 'contrast(1.08) saturate(1.18)',
  },
];

export const seq6ColorHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s6-1',
    startSec: 0.0,
    endSec: 2.52,
    kicker: '01 · MÀU SẮC',
    headline: 'ĐỎ HUYẾT BỒ CÂU',
    subline: 'RỰC RỠ QUYẾN RŨ',
    tone: 'crimson',
    position: 'top_safe',
  },
  {
    id: 'h-s6-2',
    startSec: 2.55,
    endSec: 3.82,
    kicker: '01 · MÀU SẮC',
    headline: 'CÀNG NHÌN CÀNG MÊ',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h-s6-3',
    startSec: 3.85,
    endSec: 6.68,
    kicker: 'TRONG TỰ NHIÊN',
    headline: 'MÀU ĐỎ HOÀN HẢO',
    subline: 'GẦN NHƯ KHÔNG TỒN TẠI',
    tone: 'gold',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 8 (36.20s - 40.03s): "Mỗi năm chỉ còn vài viên đạt chuẩn, cung không đủ cầu, giá cứ thế leo thang."
// (SEQ 7 is GeoExplainerComposition zooming straight into Myanmar Mogok!)
// ============================================================================
export const seq8ScarcityShots: RubyMediaShot[] = [
  {
    id: 'r-s8-mogok-shaft',
    startSec: 0.0,
    endSec: 1.85,
    kind: 'video',
    src: 'ruby-a2/vids/vid_03_mogok_mine_shaft.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.05,
  },
  {
    id: 'r-s8-myanmar-hill',
    startSec: 1.85,
    endSec: 3.85,
    kind: 'video',
    src: 'ruby-a2/vids/vid_04_myanmar_mine_hill.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.06,
  },
];

export const seq8ScarcityHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s8-1',
    startSec: 0.0,
    endSec: 1.82,
    kicker: '02 · ĐỘ HIẾM',
    headline: 'VÀI VIÊN / NĂM',
    subline: 'ĐẠT CHUẨN THƯỢNG HẠNG',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h-s8-2',
    startSec: 1.85,
    endSec: 3.80,
    kicker: 'QUY LUẬT THỊ TRƯỜNG',
    headline: 'CUNG KHÔNG ĐỦ CẦU',
    subline: 'GIÁ CỨ THẾ LEO THANG ↑',
    tone: 'gold',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 9 (40.03s - 51.60s): Counterfeit Warning + Dyed + Heat-Treated + GRS Lab Certificate + Loupe
// ============================================================================
export const seq9CounterfeitShots: RubyMediaShot[] = [
  {
    id: 'r-s9-fake-synth',
    startSec: 0.0,
    endSec: 2.03,
    kind: 'image',
    src: 'ruby-a2/imgs/s_fake_ruby_1.jpg',
    objectPosition: '52% 48%',
    scaleFrom: 1.06,
    scaleTo: 1.18,
    filterCss: 'contrast(1.08) saturate(1.12)',
  },
  {
    id: 'r-s9-dyed-microscope',
    startSec: 2.03,
    endSec: 4.22,
    kind: 'image',
    src: 'ruby-a2/imgs/s_gem_cert_1.jpg',
    objectPosition: '50% 50%',
    scaleFrom: 1.05,
    scaleTo: 1.18,
    panXFrom: -16,
    panXTo: 16,
    filterCss: 'contrast(1.12) saturate(1.16)',
  },
  {
    id: 'r-s9-heat-treat',
    startSec: 4.22,
    endSec: 6.27,
    kind: 'video',
    src: 'ruby-a2/vids/vid_05_ruby_heat_treat.mp4',
    scaleFrom: 1.02,
    scaleTo: 1.07,
  },
  {
    id: 'r-s9-grs-report',
    startSec: 6.27,
    endSec: 9.89,
    kind: 'grs_dossier',
    src: 'ruby-a2/imgs/grs_swiss_report_clean.jpg',
  },
  {
    id: 'r-s9-loupe-check',
    startSec: 9.89,
    endSec: 11.60,
    kind: 'image',
    src: 'ruby-a2/imgs/wiki_05_rough_diamonds.jpg',
    objectPosition: '50% 44%',
    scaleFrom: 1.04,
    scaleTo: 1.14,
    filterCss: 'contrast(1.08) saturate(1.08)',
  },
];

export const seq9CounterfeitHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s9-1',
    startSec: 0.0,
    endSec: 2.00,
    kicker: 'CẢNH BÁO RỦI RO',
    headline: 'HIẾM THÌ CHẮC CHẮN',
    subline: 'CÓ HÀNG NHÁI',
    tone: 'crimson',
    position: 'top_safe',
  },
  {
    id: 'h-s9-2',
    startSec: 2.03,
    endSec: 4.19,
    kicker: 'TRÀN LAN THỊ TRƯỜNG',
    headline: 'RUBY NHUỘM MÀU',
    subline: 'XỬ LÝ HÓA CHẤT',
    tone: 'crimson',
    position: 'top_safe',
  },
  {
    id: 'h-s9-3',
    startSec: 4.22,
    endSec: 6.24,
    kicker: 'CÔNG NGHỆ KÍCH MÀU',
    headline: 'RUBY XỬ LÝ NHIỆT',
    subline: 'RẤT NHIỀU TRÊN THỊ TRƯỜNG',
    tone: 'crimson',
    position: 'top_safe',
  },
  {
    id: 'h-s9-4',
    startSec: 6.27,
    endSec: 9.86,
    kicker: 'HUYK DẶN ANH CHỊ',
    headline: 'HỎI KỸ GIẤY KIỂM ĐỊNH',
    tone: 'emerald',
    position: 'top_safe',
  },
  {
    id: 'h-s9-5',
    startSec: 9.89,
    endSec: 11.52,
    kicker: 'LƯU Ý QUAN TRỌNG',
    headline: 'ĐỪNG THẤY MÀU ĐẸP',
    subline: 'LÀ XUỐNG TIỀN NGAY',
    tone: 'crimson',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 10 (51.60s - 58.47s): "Và thứ ba, Ruby mang ý nghĩa quyền lực từ hàng nghìn năm. Vua chúa khắp nơi đều xem nó là biểu tượng của sự sống và vương quyền."
// ============================================================================
export const seq10PowerShots: RubyMediaShot[] = [
  {
    id: 'r-s10-bohemian-crown',
    startSec: 0.0,
    endSec: 3.36,
    kind: 'image',
    src: 'ruby-a2/imgs/wiki_03_bohemian_crown.jpg',
    objectPosition: '50% 48%',
    scaleFrom: 1.05,
    scaleTo: 1.16,
    filterCss: 'contrast(1.10) saturate(1.16)',
  },
  {
    id: 'r-s10-imperial-crown',
    startSec: 3.36,
    endSec: 5.30,
    kind: 'image',
    src: 'ruby-a2/imgs/wpage_black_princes_ruby.jpg',
    objectPosition: '50% 52%',
    scaleFrom: 1.04,
    scaleTo: 1.15,
    filterCss: 'contrast(1.08) saturate(1.16)',
  },
  {
    id: 'r-s10-royal-necklace',
    startSec: 5.30,
    endSec: 6.90,
    kind: 'video',
    src: 'ruby-a2/vids/vid_09_ruby_imperial_necklace.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.06,
  },
];

export const seq10PowerHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h-s10-1',
    startSec: 0.0,
    endSec: 3.32,
    kicker: '03 · QUYỀN LỰC',
    headline: 'HÀNG NGHÌN NĂM',
    subline: 'VƯƠNG MIỆN ĐẾ VƯƠNG',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h-s10-2',
    startSec: 3.36,
    endSec: 6.80,
    kicker: 'VUA CHÚA KHẮP NƠI',
    headline: 'BIỂU TƯỢNG SỰ SỐNG',
    subline: '& VƯƠNG QUYỀN TỐI THƯỢNG',
    tone: 'gold',
    position: 'top_safe',
  },
];

// ============================================================================
// SEQ 11 (58.47s - 64.43s): "Kim cương còn có De Beers ôm hàng để làm giá. Ruby thì đến ôm cũng chẳng còn gì để ôm."
// Vox Editorial Newspaper & Supply Comparison Bar Chart Skill
// ============================================================================
export const seq11VoxDeBeersStoryboard: VoxStoryboard = {
  meta: {
    title: 'De Beers Ôm Hàng Kim Cương vs Ruby Cạn Kiệt Tự Nhiên',
    width: 1080,
    height: 1920,
    fps: RUBY_A2_FPS,
    durationSec: 5.96,
    masthead: {
      left: 'HUYK · VIỄN CHÍ BẢO',
      center: 'SỰ THẬT THỊ TRƯỜNG',
      right: 'CUNG & CẦU',
    },
  },
  scenes: [
    {
      id: 'vox-debeers-clipping',
      template: 'torn_newspaper_clipping',
      startSec: 0.0,
      endSec: 3.42,
      transitionIn: 'hard_cut',
      paperName: 'THE GEMSTONE CHRONICLE',
      section: 'PHÂN TÍCH THỊ TRƯỜNG',
      date: 'KIM CƯƠNG',
      articleHeadline: 'DE BEERS ÔM HÀNG ĐỂ LÀM GIÁ KIM CƯƠNG',
      leftCol: 'Kiểm soát nguồn cung quy mô lớn suốt nhiều thập kỷ nhằm duy trì độ khan hiếm nhân tạo.',
      rightCol: 'Trữ lượng khai thác công nghiệp lớn gấp hàng nghìn lần đá quý tự nhiên thượng hạng.',
      sourceNote: 'Hồ sơ thị trường đá quý quốc tế',
    },
    {
      id: 'vox-ruby-empty-bars',
      template: 'editorial_bar_chart',
      startSec: 3.42,
      endSec: 5.96,
      transitionIn: 'slide_wipe',
      transitionDurationSec: 0.28,
      headline: 'NGUỒN CUNG TỰ NHIÊN',
      subheadline: 'RUBY KHÔNG CÒN GÌ ĐỂ ÔM',
      bars: [
        {
          label: 'KIM CƯƠNG\n(DE BEERS ÔM KHO)',
          valueText: 'KHỔNG LỒ',
          heightRatio: 0.92,
          color: '#334155',
          delaySec: 0.12,
        },
        {
          label: 'RUBY ĐẠT CHUẨN\n(CẠN KIỆT)',
          valueText: 'VÀI VIÊN/NĂM',
          heightRatio: 0.14,
          color: '#DC2626',
          delaySec: 0.35,
        },
      ],
    },
  ],
};
