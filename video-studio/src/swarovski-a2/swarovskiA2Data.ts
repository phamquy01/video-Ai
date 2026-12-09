import type { RubyHeadlineCue, RubyMediaShot } from '../ruby-a2/RubyCinemaStage';

/**
 * HuyK Viễn Chí Bảo — Giải Mã Đế Chế Pha Lê Swarovski (A2 Multi-Skill Full-Screen Dynamic Edition)
 * - Voice 1.1x exact duration: 154.566667s = 4,637 frames @ 30fps
 * - ZERO Thumbnail, ZERO Outro (per user instruction)
 * - 3 Studio HuyK Talking-Head segments extracted from "Hành trình tạo ra chiếc hộp xanh Tiffany_1080p.mp4" (+10% zoom)
 * - 100% unique fresh assets across all 12 sequences (0 repeats, 0 recycled workspace stock, 0 Chinese text)
 */
export const SWAROVSKI_A2_FPS = 30;
export const SWAROVSKI_A2_TOTAL_FRAMES = 4637; // 154.566667s
export const SWAROVSKI_MASTER_AUDIO = 'swarovski-a2/master_swarovski_1.1x.wav';

// Exact 30fps Sequence Frame Boundaries (0 .. 4637, zero gaps, zero overlaps)
export const SEQ1_HOOK_FROM = 0;           // 0.000s - 14.600s
export const SEQ1_HOOK_DUR = 438;

export const SEQ2_HUYK1_FROM = 438;        // 14.600s - 19.100s (4.500s)
export const SEQ2_HUYK1_DUR = 135;

export const SEQ3_DREAM_FROM = 573;        // 19.100s - 39.200s (20.100s)
export const SEQ3_DREAM_DUR = 603;

export const SEQ4_TITANIC_FROM = 1176;     // 39.200s - 42.900s (3.700s)
export const SEQ4_TITANIC_DUR = 111;

export const SEQ5_ACCESS_FROM = 1287;      // 42.900s - 57.333s (14.433s)
export const SEQ5_ACCESS_DUR = 433;

export const SEQ6_HUYK2_FROM = 1720;       // 57.333s - 61.400s (4.067s)
export const SEQ6_HUYK2_DUR = 122;

export const SEQ7_ATELIER_FROM = 1842;     // 61.400s - 63.833s (2.433s)
export const SEQ7_ATELIER_DUR = 73;

export const SEQ8_VOX_COMPARE_FROM = 1915; // 63.833s - 72.967s (9.133s)
export const SEQ8_VOX_COMPARE_DUR = 274;

export const SEQ9_RUNWAY_FROM = 2189;      // 72.967s - 84.033s (11.067s)
export const SEQ9_RUNWAY_DUR = 332;

export const SEQ10_DAILY_FROM = 2521;      // 84.033s - 104.867s (20.833s)
export const SEQ10_DAILY_DUR = 625;

export const SEQ11_GEO_AUSTRIA_FROM = 3146; // 104.867s - 108.667s (3.800s)
export const SEQ11_GEO_AUSTRIA_DUR = 114;

export const SEQ12_PRISM_TECH_FROM = 3260; // 108.667s - 117.033s (8.367s)
export const SEQ12_PRISM_TECH_DUR = 251;

export const SEQ13_FINALE_FROM = 3511;     // 117.033s - 149.867s (32.833s)
export const SEQ13_FINALE_DUR = 985;

export const SEQ14_HUYK3_CTA_FROM = 4496;  // 149.867s - 154.567s (4.700s -> ends at 4637!)
export const SEQ14_HUYK3_CTA_DUR = 141;

// SEQ 1 (0.000s - 14.600s | local 0.000 - 14.600s): Hook Nghịch Lý
export const seq1HookShots: RubyMediaShot[] = [
  {
    id: 's1-raw-glass',
    startSec: 0.0,
    endSec: 2.35,
    kind: 'video',
    src: 'swarovski-a2/vids/mk_glass_28860_clip_28860.mp4',
    scaleFrom: 1.02,
    scaleTo: 1.07,
  },
  {
    id: 's1-real-diamond',
    startSec: 2.35,
    endSec: 4.87,
    kind: 'video',
    src: 'swarovski-a2/vids/mk_diamond_20877_clip_20877.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.05,
  },
  {
    id: 's1-raw-rhinestones',
    startSec: 4.87,
    endSec: 8.00,
    kind: 'image',
    src: 'swarovski-a2/imgs/cat_rhinestone_3_Flatback_crystals_JPG.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.12,
    panXFrom: -10,
    panXTo: 10,
  },
  {
    id: 's1-flagship-store',
    startSec: 8.00,
    endSec: 10.97,
    kind: 'image',
    src: 'swarovski-a2/imgs/ex_earring_1_Austria_00962_Swarovski_Building.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
    panYFrom: 10,
    panYTo: -10,
  },
  {
    id: 's1-matrix-box',
    startSec: 10.97,
    endSec: 12.80,
    kind: 'image',
    src: 'swarovski-a2/imgs/ex_earring_3_Swarovski_MATRIX_Ohrringe_jpg.jpg',
    scaleFrom: 1.04,
    scaleTo: 1.12,
  },
  {
    id: 's1-iconic-swans',
    startSec: 12.80,
    endSec: 14.60,
    kind: 'image',
    src: 'swarovski-a2/imgs/ex_swan_2_SWAN_BY_SWAROVSKI_8949213305_jpg.jpg',
    scaleFrom: 1.04,
    scaleTo: 1.12,
  },
];

export const seq1HookHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h1-1',
    startSec: 0.08,
    endSec: 4.80,
    kicker: 'NGHỊCH LÝ KIM HOÀN',
    headline: 'THỦY TINH VÀI CHỤC',
    subline: 'SAO ĐẮT HƠN KIM CƯƠNG?',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h1-2',
    startSec: 4.90,
    endSec: 10.90,
    kicker: 'TRANH CÃI SUỐT 100 NĂM',
    headline: 'BỊ CHÊ PHÍ TIỀN',
    subline: 'MÀ GÂY SỐT TOÀN CẦU!',
    tone: 'crimson',
    position: 'top_safe',
  },
  {
    id: 'h1-3',
    startSec: 11.00,
    endSec: 14.55,
    kicker: 'ĐẾ CHẾ PHA LÊ NƯỚC ÁO',
    headline: 'SWAROVSKI',
    subline: 'VÔ SỐ CÔ GÁI MÊ ĐẮM',
    tone: 'gold',
    position: 'top_safe',
  },
];

// SEQ 3 (19.100s - 39.200s | local 0.000 - 20.100s): Dệt Giấc Mơ Cổ Tích & Đôi Giày Lọ Lem
export const seq3DreamShots: RubyMediaShot[] = [
  {
    id: 's3-leaf-crystal',
    startSec: 0.0,
    endSec: 2.70, // 19.10 - 21.80
    kind: 'image',
    src: 'swarovski-a2/imgs/sw_jewel_4_Leaf_Crystal_jpg.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's3-kaleidoscope',
    startSec: 2.70,
    endSec: 6.20, // 21.80 - 25.30
    kind: 'video',
    src: 'swarovski-a2/vids/mk_crystal_26757_clip_26757.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.05,
  },
  {
    id: 's3-romantic-chandelier',
    startSec: 6.20,
    endSec: 9.43, // 25.30 - 28.53
    kind: 'video',
    src: 'swarovski-a2/vids/mk_chandelier_22712_clip_22712.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.05,
  },
  {
    id: 's3-diamond-macro',
    startSec: 9.43,
    endSec: 13.10, // 28.53 - 32.20
    kind: 'video',
    src: 'swarovski-a2/vids/mk_diamond_26779_clip_26779.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.05,
  },
  {
    id: 's3-fairytale-gold',
    startSec: 13.10,
    endSec: 16.50, // 32.20 - 35.60
    kind: 'video',
    src: 'swarovski-a2/vids/mk_glitter_30548.mp4',
    scaleFrom: 1.0,
    scaleTo: 1.04,
  },
  {
    id: 's3-cinderella-slipper',
    startSec: 16.50,
    endSec: 20.10, // 35.60 - 39.20 ("Đôi giày thủy tinh của Lọ Lem mang theo ước mơ thời thiếu nữ")
    kind: 'image',
    src: 'swarovski-a2/imgs/ex_slipper_1_Cinderella_Glass_Slipper_1693617.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.13,
    panYFrom: 12,
    panYTo: -10,
  },
];

export const seq3DreamHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h3-1',
    startSec: 0.10,
    endSec: 9.35,
    kicker: '01 · CHÌA KHÓA THÀNH CÔNG',
    headline: 'DỆT GIẤC MƠ',
    subline: 'LÃNG MẠN TỘT CÙNG',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h3-2',
    startSec: 9.50,
    endSec: 16.40,
    kicker: 'CHIẾN LƯỢC ĐỊNH VỊ',
    headline: 'KHÔNG SO ĐO VẬT LÝ',
    subline: 'GẮN LIỀN CỔ TÍCH & PHIM ẢNH',
    tone: 'white',
    position: 'top_safe',
  },
  {
    id: 'h3-3',
    startSec: 16.55,
    endSec: 20.05,
    kicker: 'BIỂU TƯỢNG CỔ TÍCH',
    headline: 'GIÀY THỦY TINH LỌ LEM',
    subline: 'ƯỚC MƠ THỜI THIẾU NỮ',
    tone: 'gold',
    position: 'top_safe',
  },
];

// SEQ 5 (42.900s - 57.333s | local 0.000 - 14.433s): Cổ Tích Trong Tầm Tay Với Ngân Sách Vừa Phải
export const seq5AccessShots: RubyMediaShot[] = [
  {
    id: 's5-tiara',
    startSec: 0.0,
    endSec: 2.30, // 42.90 - 45.20
    kind: 'image',
    src: 'swarovski-a2/imgs/va_tiara_1.jpg',
    scaleFrom: 1.04,
    scaleTo: 1.12,
  },
  {
    id: 's5-crystal-worlds',
    startSec: 2.30,
    endSec: 4.57, // 45.20 - 47.47
    kind: 'image',
    src: 'swarovski-a2/imgs/ex_swan_1_Swarovski_Crystal_Worlds_Kristal.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's5-hand-box',
    startSec: 4.57,
    endSec: 6.87, // 47.47 - 49.77
    kind: 'video',
    src: 'swarovski-a2/vids/mk_diamond_24656_clip_24656.mp4',
  },
  {
    id: 's5-crystal-bracelet',
    startSec: 6.87,
    endSec: 9.40, // 49.77 - 52.30
    kind: 'video',
    src: 'swarovski-a2/vids/mk_jewelry_34611_clip_34611.mp4',
  },
  {
    id: 's5-crystal-necklace',
    startSec: 9.40,
    endSec: 11.90, // 52.30 - 54.80
    kind: 'video',
    src: 'swarovski-a2/vids/mk_jewelry_34213_clip_34213.mp4',
  },
  {
    id: 's5-luxury-watch',
    startSec: 11.90,
    endSec: 14.434, // 54.80 - 57.333
    kind: 'video',
    src: 'swarovski-a2/vids/p2_mk_watch_3649.mp4',
  },
];

export const seq5AccessHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h5-1',
    startSec: 0.10,
    endSec: 6.80,
    kicker: 'NIỀM TIN SUỐT 1 THẾ KỶ',
    headline: 'CỔ TÍCH TRONG TẦM TAY',
    subline: 'SỞ HỮU VẺ ĐẸP LẤP LÁNH',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h5-2',
    startSec: 6.95,
    endSec: 14.35,
    kicker: 'LÃNG MẠN DỄ TIẾP CẬN',
    headline: 'NGÂN SÁCH VỪA PHẢI',
    subline: 'RỰC RỠ KHIẾN AI CŨNG SIÊU LÒNG',
    tone: 'emerald',
    position: 'top_safe',
  },
];

// SEQ 7 (61.400s - 63.833s | local 0.000 - 2.433s): Nhà Thiết Kế Hàng Đầu Ưu Ái
export const seq7AtelierShots: RubyMediaShot[] = [
  {
    id: 's7-couture-craft',
    startSec: 0.0,
    endSec: 2.434,
    kind: 'video',
    src: 'swarovski-a2/vids/mk_sewing_45527_clip_45527.mp4',
  },
];

export const seq7AtelierHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h7-1',
    startSec: 0.05,
    endSec: 2.38,
    kicker: 'HAUTE COUTURE',
    headline: 'NHÀ THIẾT KẾ ƯU ÁI',
    tone: 'gold',
    position: 'top_safe',
  },
];

// SEQ 9 (72.967s - 84.033s | local 0.000 - 11.067s): Ánh Đèn Sân Khấu, Đầm Dạ Hội & Sàn Diễn
export const seq9RunwayShots: RubyMediaShot[] = [
  {
    id: 's9-stage-lights',
    startSec: 0.0,
    endSec: 2.07, // 72.97 - 75.03
    kind: 'video',
    src: 'swarovski-a2/vids/mk_spotlight_4344_clip_4344.mp4',
  },
  {
    id: 's9-dispersion-burst',
    startSec: 2.07,
    endSec: 4.43, // 75.03 - 77.40
    kind: 'video',
    src: 'swarovski-a2/vids/mk_glitter_46392.mp4',
  },
  {
    id: 's9-couture-gown',
    startSec: 4.43,
    endSec: 6.63, // 77.40 - 79.60
    kind: 'video',
    src: 'swarovski-a2/vids/mk_chandelier_5191_clip_5191.mp4',
  },
  {
    id: 's9-avant-garde-car',
    startSec: 6.63,
    endSec: 8.53, // 79.60 - 81.50
    kind: 'image',
    src: 'swarovski-a2/imgs/cat_rhinestone_1_BENZ_SL_Swarovski_rhinestone_Cus.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.12,
  },
  {
    id: 's9-catwalk-model',
    startSec: 8.53,
    endSec: 11.067, // 81.50 - 84.033
    kind: 'video',
    src: 'swarovski-a2/vids/mk_fashion_show_47779_clip_47779.mp4',
  },
];

export const seq9RunwayHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h9-1',
    startSec: 0.08,
    endSec: 4.38,
    kicker: 'DƯỚI ĐÈN SÂN KHẤU',
    headline: 'TÁN SẮC VƯỢT TRỘI',
    subline: 'BẮT SÁNG RỰC RỠ HƠN HẲN',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h9-2',
    startSec: 4.48,
    endSec: 11.00,
    kicker: ' TỎA SÁNG SÀN RUNWAY',
    headline: 'ĐẦM DẠ HỘI PHỦ ĐÁ',
    subline: 'Ý TƯỞNG PHÁ CÁCH ĐỘC ĐÁO',
    tone: 'white',
    position: 'top_safe',
  },
];

// SEQ 10 (84.033s - 104.867s | local 0.000 - 20.833s): Đời Sống Thường Nhật (Nail + Khuyên Tai) & Mở Đầu Công Nghệ
export const seq10DailyShots: RubyMediaShot[] = [
  {
    id: 's10-daily-style',
    startSec: 0.0,
    endSec: 3.00, // 84.03 - 87.03
    kind: 'video',
    src: 'swarovski-a2/vids/mk_bride_5226_clip_5226.mp4',
  },
  {
    id: 's10-nail-craft',
    startSec: 3.00,
    endSec: 5.17, // 87.03 - 89.20
    kind: 'video',
    src: 'swarovski-a2/vids/mk_manicure_13084_clip_13084.mp4',
  },
  {
    id: 's10-nail-hands',
    startSec: 5.17,
    endSec: 7.63, // 89.20 - 91.67
    kind: 'video',
    src: 'swarovski-a2/vids/mk_nails_15806_clip_15806.mp4',
  },
  {
    id: 's10-crystal-earrings',
    startSec: 7.63,
    endSec: 10.57, // 91.67 - 94.60
    kind: 'image',
    src: 'swarovski-a2/imgs/va_earrings_2.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.12,
  },
  {
    id: 's10-model-ear-glow',
    startSec: 10.57,
    endSec: 12.37, // 94.60 - 96.40
    kind: 'video',
    src: 'swarovski-a2/vids/mk_bride_40556_clip_40556.mp4',
  },
  {
    id: 's10-full-outfit',
    startSec: 12.37,
    endSec: 14.17, // 96.40 - 98.20
    kind: 'video',
    src: 'swarovski-a2/vids/mk_bride_51230_clip_51230.mp4',
  },
  {
    id: 's10-starburst-dome',
    startSec: 14.17,
    endSec: 17.87, // 98.20 - 101.90
    kind: 'image',
    src: 'swarovski-a2/imgs/cat_swarovski_6_Chaos_Theory_2943904661_jpg.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.12,
  },
  {
    id: 's10-precision-machinery',
    startSec: 17.87,
    endSec: 20.834, // 101.90 - 104.867
    kind: 'video',
    src: 'swarovski-a2/vids/mk_sewing_11696_clip_11696.mp4',
  },
];

export const seq10DailyHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h10-1',
    startSec: 0.10,
    endSec: 7.55,
    kicker: '03 · ĐỜI SỐNG THƯỜNG NHẬT',
    headline: 'NGHỆ THUẬT NAIL ĐÁ',
    subline: 'LẤP LÁNH THEO CỬ CHỈ TAY',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h10-2',
    startSec: 7.70,
    endSec: 14.10,
    kicker: 'ĐIỂM NHẤN TRANG PHỤC',
    headline: 'KHUYÊN TAI PHA LÊ',
    subline: 'HÀO QUANG TRONG TRẺO CAO CẤP',
    tone: 'emerald',
    position: 'top_safe',
  },
  {
    id: 'h10-3',
    startSec: 14.22,
    endSec: 20.78,
    kicker: '04 · BÍ MẬT ĐỘ SÁNG',
    headline: 'CÔNG NGHỆ CẮT GỌT',
    subline: 'ĐÚC KẾT HƠN 1 THẾ KỶ',
    tone: 'gold',
    position: 'top_safe',
  },
];

// SEQ 13 (117.033s - 149.867s | local 0.000 - 32.833s): Rào Cản Công Nghệ & Triết Lý Giá Trị Cốt Lõi
export const seq13FinaleShots: RubyMediaShot[] = [
  {
    id: 's13-daniel-1895',
    startSec: 0.0,
    endSec: 2.50, // 117.03 - 119.53
    kind: 'image',
    src: 'swarovski-a2/imgs/ex_1895_1_Daniel_Swarovski_jpg.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-mcqueen-swarovski',
    startSec: 2.50,
    endSec: 5.07, // 119.53 - 122.10
    kind: 'image',
    src: 'swarovski-a2/imgs/va_swarovski_2.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-precision-cutglass',
    startSec: 5.07,
    endSec: 7.43, // 122.10 - 124.47
    kind: 'image',
    src: 'swarovski-a2/imgs/va_cutglass_2.jpg',
    scaleFrom: 1.04,
    scaleTo: 1.12,
  },
  {
    id: 's13-rainbow-spectrum',
    startSec: 7.43,
    endSec: 9.30, // 124.47 - 126.33
    kind: 'image',
    src: 'swarovski-a2/imgs/sw_prism_1_Light_spectrum_on_a_wall_caused_by_s.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-natural-gems',
    startSec: 9.30,
    endSec: 11.87, // 126.33 - 128.90
    kind: 'image',
    src: 'swarovski-a2/imgs/sp_gem_cutting.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-rings-stone',
    startSec: 11.87,
    endSec: 14.47, // 128.90 - 131.50
    kind: 'video',
    src: 'swarovski-a2/vids/mk_ring_5218.mp4',
  },
  {
    id: 's13-romantic-gift',
    startSec: 14.47,
    endSec: 16.60, // 131.50 - 133.63
    kind: 'video',
    src: 'swarovski-a2/vids/mk_gift_14839_clip_14839.mp4',
  },
  {
    id: 's13-gown-detail',
    startSec: 16.60,
    endSec: 18.87, // 133.63 - 135.90
    kind: 'video',
    src: 'swarovski-a2/vids/mk_bride_51227_clip_51227.mp4',
  },
  {
    id: 's13-blossom-branch',
    startSec: 18.87,
    endSec: 20.87, // 135.90 - 137.90
    kind: 'image',
    src: 'swarovski-a2/imgs/va_swarovski_1.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-crystal-tree',
    startSec: 20.87,
    endSec: 22.77, // 137.90 - 139.80
    kind: 'image',
    src: 'swarovski-a2/imgs/cat_swarovski_5_Christkindli_Markt_Hauptbahnhof_.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-beaded-necklace',
    startSec: 22.77,
    endSec: 25.60, // 139.80 - 142.63
    kind: 'image',
    src: 'swarovski-a2/imgs/sw_jewel_1_Beaded_jewelry_039_jpg.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-versailles-gown',
    startSec: 25.60,
    endSec: 28.60, // 142.63 - 145.63
    kind: 'image',
    src: 'swarovski-a2/imgs/va_dress_2.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-flagship-wide',
    startSec: 28.60,
    endSec: 30.73, // 145.63 - 147.77
    kind: 'image',
    src: 'swarovski-a2/imgs/ex_earring_2_Austria_00961_Swarovski_Building.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.11,
  },
  {
    id: 's13-blue-dome',
    startSec: 30.73,
    endSec: 32.834, // 147.77 - 149.867
    kind: 'image',
    src: 'swarovski-a2/imgs/sw_wattens_4_Swarovski_Kristallwelten_13_Eingangs.jpg',
    scaleFrom: 1.03,
    scaleTo: 1.12,
  },
];

export const seq13FinaleHeadlines: RubyHeadlineCue[] = [
  {
    id: 'h13-1',
    startSec: 0.08,
    endSec: 9.22,
    kicker: 'BỆ ĐỠ VỮNG CHẮC',
    headline: 'RÀO CẢN KHÓ SAO CHÉP',
    subline: 'BỎ XA HÀNG BÌNH DÂN',
    tone: 'gold',
    position: 'top_safe',
  },
  {
    id: 'h13-2',
    startSec: 9.35,
    endSec: 18.80,
    kicker: 'GIÁ TRỊ THỰC SỰ',
    headline: 'KHÔNG ĐỂ TÍCH SẢN',
    subline: 'MÀ MUA NGHI THỨC LÃNG MẠN',
    tone: 'emerald',
    position: 'top_safe',
  },
  {
    id: 'h13-3',
    startSec: 18.92,
    endSec: 28.52,
    kicker: 'CÔNG NGHỆ + LÃNG MẠN',
    headline: 'CHẠM TỚI NÉT TINH TẾ',
    subline: 'ĐIỂM TÔ CUỘC SỐNG LUNG LINH',
    tone: 'white',
    position: 'top_safe',
  },
  {
    id: 'h13-4',
    startSec: 28.65,
    endSec: 32.78,
    kicker: 'ĐẾ CHẾ PHA LÊ TRĂM NĂM',
    headline: 'TRƯỜNG TỒN & THỊNH HÀNH',
    subline: 'SUỐT HƠN MỘT THẾ KỶ',
    tone: 'gold',
    position: 'top_safe',
  },
];
