import type { JadeStorySceneData } from './ImperialJadeStoryEngine';

export const JADE_FPS = 30;
export const JADE_OUTRO_FRAMES = 75; // 2.50s SOP §8 Signature Outro
export const JADE_CONTENT_FRAMES = 3219; // 0.00s - 107.30s synced 1:1 to `voice_jade_sync_48k.wav`
export const JADE_TOTAL_FRAMES = JADE_CONTENT_FRAMES + JADE_OUTRO_FRAMES; // 3294 frames = 109.80s

export interface TimedJadeScene {
  fromFrame: number;
  durationFrames: number;
  sfxOnEnter?: 'whoosh';
  scene: JadeStorySceneData;
}

const RAW_SCENES: Array<{
  durationFrames: number;
  sfxOnEnter?: 'whoosh';
  build: (fromFrame: number) => JadeStorySceneData;
}> = [
  // Sc 01 (0..141 | 0.00s - 4.70s)
  {
    durationFrames: 141,
    build: () => ({
      kind: 'cinema_broll',
      id: 'sc-01-hook',
      chapterLabel: 'CHƯƠNG I · ĐẠI MINH TINH & SẮC NGỌC',
      clips: [
        {
          src: 'jade-video/broll/broll_pbb_hook.mp4',
          mediaStartSec: 0.0,
          startSec: 0.0,
          endSec: 4.75,
          objectPositionY: '28%',
        },
      ],
      editorialTitle: {
        kicker: 'BÍ MẬT TRANG SỨC Á ĐÔNG',
        headline: 'Sao Hoa Ngữ &',
        italicWord: 'Ngọc Phỉ Thúy',
      },
      captions: [
        {
          id: 'sc01-c1',
          startSec: 0.15,
          endSec: 4.6,
          kicker: 'PHẠM BĂNG BĂNG · LƯU DIỆC PHI · DƯƠNG MỊCH',
          tokens: [
            { text: 'Bạn có để ý họ rất chuộng' },
            { text: 'Ngọc Phỉ Thúy?', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 02 (141..204 | 4.70s - 6.80s) — HuyK #1 SplitBookend
  {
    durationFrames: 63,
    sfxOnEnter: 'whoosh',
    build: (fromFrame) => ({
      kind: 'split_bookend',
      id: 'sc-02-huyk1',
      chapterLabel: 'CHƯƠNG I · ĐẠI MINH TINH & SẮC NGỌC',
      huykStartFromFrame: fromFrame,
      topMedia: {
        type: 'image',
        src: 'jade-video/cuts/cut_pbb_suite.jpg',
        objectPositionY: '26%',
      },
      plaqueKicker: 'CÂU HỎI MỞ ĐẦU',
      plaqueThesis: 'Vì sao Phỉ Thúy luôn chiếm trọn ánh nhìn?',
      captions: [
        {
          id: 'sc02-c1',
          startSec: 0.08,
          endSec: 2.02,
          tokens: [
            { text: 'Lại rất chuộng' },
            { text: 'Phỉ Thúy hay không?', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 03 (204..324 | 6.80s - 10.80s) — Museum Gallery
  {
    durationFrames: 120,
    build: () => ({
      kind: 'museum_gallery',
      id: 'sc-03-pbb-gallery',
      chapterLabel: 'CHƯƠNG I · ĐẠI MINH TINH & SẮC NGỌC',
      backdropVideoSrc: 'jade-video/broll/broll_pbb_hook.mp4',
      backdropMediaStartSec: 1.2,
      plateMedia: {
        type: 'video',
        src: 'jade-video/broll/broll_pbb_hook.mp4',
        mediaStartSec: 0.8,
        objectPositionY: '26%',
      },
      insetPortraitSrc: 'jade-video/cuts/cut_pbb_suite.jpg',
      galleryKicker: 'TUYÊN NGÔN THẢM ĐỎ QUỐC TẾ',
      callouts: [
        { num: '01', text: 'Nhiều lần xuất hiện cùng bộ Phỉ Thúy chế tác riêng', appearSec: 0.25 },
        { num: '02', text: 'Tôn bật thần thái sang trọng và khí chất Á Đông', appearSec: 1.4 },
      ],
      captions: [
        {
          id: 'sc03-c1',
          startSec: 0.15,
          endSec: 3.9,
          tokens: [
            { text: 'Phạm Băng Băng với những bộ trang sức' },
            { text: 'vô cùng nổi bật', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 04 (324..373 | 10.80s - 12.43s) — HuyK #2 IntimateHost
  {
    durationFrames: 49,
    build: (fromFrame) => ({
      kind: 'intimate_host',
      id: 'sc-04-huyk2',
      chapterLabel: 'CHƯƠNG I · ĐẠI MINH TINH & SẮC NGỌC',
      huykStartFromFrame: fromFrame,
      captions: [
        {
          id: 'sc04-c1',
          startSec: 0.05,
          endSec: 1.56,
          tokens: [
            { text: 'Nhưng điều thú vị là,' },
            { text: 'với riêng cô...', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 05 (373..467 | 12.43s - 15.57s) — CinemaBroll
  {
    durationFrames: 94,
    build: () => ({
      kind: 'cinema_broll',
      id: 'sc-05-not-just-jewelry',
      chapterLabel: 'CHƯƠNG I · ĐẠI MINH TINH & SẮC NGỌC',
      clips: [
        {
          src: 'jade-video/broll/broll_jade_water_bangle.mp4',
          mediaStartSec: 0.0,
          startSec: 0.0,
          endSec: 3.2,
          objectPositionY: '48%',
        },
      ],
      editorialTitle: {
        kicker: 'VƯỢT LÊN GIÁ TRỊ VẬT CHẤT',
        headline: 'Không chỉ là',
        italicWord: 'trang sức đắt tiền',
      },
      captions: [
        {
          id: 'sc05-c1',
          startSec: 0.12,
          endSec: 3.05,
          tokens: [
            { text: 'Ngọc dường như không đơn thuần là' },
            { text: 'một món xa xỉ phẩm', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 06 (467..536 | 15.57s - 17.87s) — HuyK #3 SplitBookend
  {
    durationFrames: 69,
    sfxOnEnter: 'whoosh',
    build: (fromFrame) => ({
      kind: 'split_bookend',
      id: 'sc-06-huyk3',
      chapterLabel: 'CHƯƠNG II · TRIẾT LÝ QUÂN TỬ NGÀN NĂM',
      huykStartFromFrame: fromFrame,
      topMedia: {
        type: 'image',
        src: 'jade-video/cuts/cut_scholar.jpg',
        objectPositionY: '30%',
      },
      plaqueKicker: 'CHƯƠNG II · CỔ THƯ TRUNG HOA',
      plaqueThesis: 'Ngọc gắn liền với cốt cách người quân tử',
      captions: [
        {
          id: 'sc06-c1',
          startSec: 0.08,
          endSec: 2.2,
          tokens: [
            { text: 'Ngọc từ lâu gắn liền với hình ảnh' },
            { text: 'người quân tử', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 07 (536..672 | 17.87s - 22.40s) — ClassicalScrollQuote
  {
    durationFrames: 136,
    build: () => ({
      kind: 'classical_scroll',
      id: 'sc-07-scroll-quote',
      chapterLabel: 'CHƯƠNG II · TRIẾT LÝ QUÂN TỬ NGÀN NĂM',
      artSrc: 'jade-video/cuts/cut_scholar.jpg',
      sealText: 'QUÂN TỬ',
      quoteText: 'Quân tử ôn nhuận như ngọc',
      subCaption: 'Lấy vẻ trong sáng, ôn hòa của ngọc để ví với phẩm hạnh người xưa.',
    }),
  },

  // Sc 08 (672..806 | 22.40s - 26.87s) — HuyK #4 IntimateHost
  {
    durationFrames: 134,
    build: (fromFrame) => ({
      kind: 'intimate_host',
      id: 'sc-08-huyk4',
      chapterLabel: 'CHƯƠNG II · TRIẾT LÝ QUÂN TỬ NGÀN NĂM',
      huykStartFromFrame: fromFrame,
      captions: [
        {
          id: 'sc08-c1',
          startSec: 0.1,
          endSec: 2.25,
          kicker: 'VẺ ĐẸP TRONG SÁNG & ÔN HÒA',
          tokens: [
            { text: 'Dùng sắc ngọc để nói về' },
            { text: 'phẩm hạnh con người', highlight: true, italic: true },
          ],
        },
        {
          id: 'sc08-c2',
          startSec: 2.32,
          endSec: 4.38,
          tokens: [
            { text: 'Và' },
            { text: 'nhân cách thanh tao', highlight: true, italic: true },
            { text: 'được gìn giữ qua năm tháng' },
          ],
        },
      ],
    }),
  },

  // Sc 09 (806..1100 | 26.87s - 36.67s) — CinemaBroll 2-part dissolve
  {
    durationFrames: 294,
    build: () => ({
      kind: 'cinema_broll',
      id: 'sc-09-crystallization',
      chapterLabel: 'CHƯƠNG II · TRIẾT LÝ QUÂN TỬ NGÀN NĂM',
      clips: [
        {
          src: 'jade-video/broll/broll_jade_water_bangle.mp4',
          mediaStartSec: 0.0,
          startSec: 0.0,
          endSec: 4.9,
          objectPositionY: '48%',
        },
        {
          src: 'jade-video/broll/broll_jade_water_bangle.mp4',
          mediaStartSec: 3.5,
          startSec: 4.9,
          endSec: 9.85,
          objectPositionY: '45%',
        },
      ],
      editorialTitle: {
        kicker: 'MỘT CHIẾC VÒNG NGỌC TRÊN TAY',
        headline: 'Kết tinh năm tháng &',
        italicWord: 'sự tĩnh lặng',
      },
      captions: [
        {
          id: 'sc09-c1',
          startSec: 0.15,
          endSec: 4.85,
          tokens: [
            { text: 'Không chỉ là trang sức, mà là' },
            { text: 'kết tinh của năm tháng', highlight: true, italic: true },
          ],
        },
        {
          id: 'sc09-c2',
          startSec: 4.95,
          endSec: 9.65,
          tokens: [
            { text: 'Mang khí chất và cả' },
            { text: 'sự tĩnh lặng trong tâm hồn', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 10 (1100..1170 | 36.67s - 39.00s) — HuyK #5 SplitBookend
  {
    durationFrames: 70,
    sfxOnEnter: 'whoosh',
    build: (fromFrame) => ({
      kind: 'split_bookend',
      id: 'sc-10-huyk5',
      chapterLabel: 'CHƯƠNG III · PHONG THỦY & VẬT HỘ MỆNH',
      huykStartFromFrame: fromFrame,
      topMedia: {
        type: 'video',
        src: 'jade-video/broll/broll_fengshui_carvings.mp4',
        mediaStartSec: 0.0,
        objectPositionY: '45%',
      },
      plaqueKicker: 'CHƯƠNG III · TÍN NGƯỠNG Á ĐÔNG',
      plaqueThesis: 'Quan niệm phong thủy truyền thống ngàn đời',
      captions: [
        {
          id: 'sc10-c1',
          startSec: 0.08,
          endSec: 2.25,
          tokens: [
            { text: 'Bên cạnh đó, theo quan niệm' },
            { text: 'phong thủy truyền thống', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 11 (1170..1513 | 39.00s - 50.43s) — MuseumGallery Feng Shui Carvings
  {
    durationFrames: 343,
    build: () => ({
      kind: 'museum_gallery',
      id: 'sc-11-fengshui-gallery',
      chapterLabel: 'CHƯƠNG III · PHONG THỦY & VẬT HỘ MỆNH',
      backdropVideoSrc: 'jade-video/broll/broll_fengshui_carvings.mp4',
      backdropMediaStartSec: 0.0,
      plateMedia: {
        type: 'video',
        src: 'jade-video/broll/broll_fengshui_carvings.mp4',
        mediaStartSec: 0.0,
        objectPositionY: '42%',
      },
      galleryKicker: 'BIỂU TƯỢNG CHẠM KHẮC TRÊN NGỌC',
      callouts: [
        { num: '01', text: 'Tượng trưng cho bình an, hòa hợp & may mắn', appearSec: 0.3 },
        { num: '02', text: 'Lời chúc cầu tài lộc & gia đình êm ấm', appearSec: 4.5 },
        { num: '03', text: 'Kỳ vọng công danh, sự nghiệp thuận lợi', appearSec: 7.4 },
      ],
      captions: [
        {
          id: 'sc11-c1',
          startSec: 0.2,
          endSec: 4.8,
          tokens: [
            { text: 'Tượng trưng cho' },
            { text: 'bình an, hòa hợp và may mắn', highlight: true, italic: true },
          ],
        },
        {
          id: 'sc11-c2',
          startSec: 4.9,
          endSec: 11.25,
          tokens: [
            { text: 'Mỗi nét chạm mang theo lời chúc' },
            { text: 'cát tường trọn vẹn', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 12 (1513..1666 | 50.43s - 55.53s) — HuyK #6 IntimateHost
  {
    durationFrames: 153,
    build: (fromFrame) => ({
      kind: 'intimate_host',
      id: 'sc-12-huyk6',
      chapterLabel: 'CHƯƠNG III · PHONG THỦY & VẬT HỘ MỆNH',
      huykStartFromFrame: fromFrame,
      captions: [
        {
          id: 'sc12-c1',
          startSec: 0.1,
          endSec: 2.45,
          kicker: 'DÙ PHỤ THUỘC VÀO NIỀM TIN VĂN HÓA',
          tokens: [
            { text: 'Ngọc vẫn trở thành một' },
            { text: 'vật hộ mệnh riêng', highlight: true, italic: true },
          ],
        },
        {
          id: 'sc12-c2',
          startSec: 2.52,
          endSec: 4.98,
          tokens: [
            { text: 'Mang nhiều' },
            { text: 'giá trị tinh thần sâu sắc', highlight: true, italic: true },
            { text: 'cho người sở hữu' },
          ],
        },
      ],
    }),
  },

  // Sc 13 (1666..1828 | 55.53s - 60.93s) — CinemaBroll
  {
    durationFrames: 162,
    build: () => ({
      kind: 'cinema_broll',
      id: 'sc-13-pbb-talisman',
      chapterLabel: 'CHƯƠNG III · PHONG THỦY & VẬT HỘ MỆNH',
      clips: [
        {
          src: 'jade-video/broll/broll_pbb_talisman.mp4',
          mediaStartSec: 0.0,
          startSec: 0.0,
          endSec: 5.45,
          objectPositionY: '36%',
        },
      ],
      editorialTitle: {
        kicker: 'DẤU ẤN PHẠM BĂNG BĂNG',
        headline: 'Tuyên ngôn thầm lặng',
        italicWord: 'của riêng cô',
      },
      captions: [
        {
          id: 'sc13-c1',
          startSec: 0.15,
          endSec: 5.25,
          tokens: [
            { text: 'Với Phạm Băng Băng, đó cũng là' },
            { text: 'ngôn ngữ riêng của cô', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 14 (1828..1952 | 60.93s - 65.07s) — HuyK #7 SplitBookend
  {
    durationFrames: 124,
    sfxOnEnter: 'whoosh',
    build: (fromFrame) => ({
      kind: 'split_bookend',
      id: 'sc-14-huyk7',
      chapterLabel: 'CHƯƠNG IV · THỦY TINH CHỦNG & BẢN NGÃ',
      huykStartFromFrame: fromFrame,
      topMedia: {
        type: 'video',
        src: 'jade-video/broll/broll_pbb_glassy.mp4',
        mediaStartSec: 0.0,
        objectPositionY: '28%',
      },
      plaqueKicker: 'CHƯƠNG IV · PHẨM CẤP CAO NHẤT',
      plaqueThesis: 'Dòng Thủy Tinh Chủng cực kỳ quý hiếm',
      captions: [
        {
          id: 'sc14-c1',
          startSec: 0.1,
          endSec: 4.02,
          tokens: [
            { text: 'Ngọc cô yêu thích thường là loại' },
            { text: 'Thủy Tinh Chủng quý hiếm', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 15 (1952..2127 | 65.07s - 70.90s) — MuseumGallery Glassy Jadeite
  {
    durationFrames: 175,
    build: () => ({
      kind: 'museum_gallery',
      id: 'sc-15-glassy-gallery',
      chapterLabel: 'CHƯƠNG IV · THỦY TINH CHỦNG & BẢN NGÃ',
      backdropVideoSrc: 'jade-video/broll/broll_pbb_glassy.mp4',
      backdropMediaStartSec: 0.0,
      plateMedia: {
        type: 'image',
        src: 'jade-video/cuts/cut_pbb_glassy.jpg',
        objectPositionY: '36%',
      },
      galleryKicker: 'CHUẨN MỰC THỦY TINH CHỦNG',
      callouts: [
        { num: '01', text: 'Chất ngọc trong suốt, đều màu tinh khiết', appearSec: 0.2 },
        { num: '02', text: 'Phản chiếu ánh sáng dịu từ sâu bên trong', appearSec: 1.8 },
        { num: '03', text: 'Đẹp tự nhiên không cần lời giải thích', appearSec: 3.6 },
      ],
      captions: [
        {
          id: 'sc15-c1',
          startSec: 0.15,
          endSec: 5.65,
          tokens: [
            { text: 'Trong suốt, đều màu, ánh lên' },
            { text: 'không cần lời giải thích nào thêm', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 16 (2127..2277 | 70.90s - 75.90s) — HuyK #8 IntimateHost
  {
    durationFrames: 150,
    build: (fromFrame) => ({
      kind: 'intimate_host',
      id: 'sc-16-huyk8',
      chapterLabel: 'CHƯƠNG IV · THỦY TINH CHỦNG & BẢN NGÃ',
      huykStartFromFrame: fromFrame,
      captions: [
        {
          id: 'sc16-c1',
          startSec: 0.1,
          endSec: 2.35,
          kicker: 'SO VỚI MỌI TRANG SỨC KHÁC',
          tokens: [
            { text: 'Phỉ Thúy giống như' },
            { text: 'một phần của bản ngã', highlight: true, italic: true },
          ],
        },
        {
          id: 'sc16-c2',
          startSec: 2.42,
          endSec: 4.88,
          tokens: [
            { text: 'Hơn là thứ' },
            { text: 'chỉ dùng để phô trương', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 17 (2277..2384 | 75.90s - 79.47s) — CinemaBroll
  {
    durationFrames: 107,
    build: () => ({
      kind: 'cinema_broll',
      id: 'sc-17-ups-and-downs',
      chapterLabel: 'CHƯƠNG IV · THỦY TINH CHỦNG & BẢN NGÃ',
      clips: [
        {
          src: 'jade-video/broll/broll_pbb_royal.mp4',
          mediaStartSec: 0.0,
          startSec: 0.0,
          endSec: 3.6,
          objectPositionY: '32%',
        },
      ],
      editorialTitle: {
        kicker: 'ĐI QUA ÁNH HÀO QUANG',
        headline: 'Đủ đỉnh cao &',
        italicWord: 'thăng trầm danh vọng',
      },
      captions: [
        {
          id: 'sc17-c1',
          startSec: 0.12,
          endSec: 3.48,
          tokens: [
            { text: 'Với người từng đi qua' },
            { text: 'đủ đỉnh cao và thăng trầm', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 18 (2384..2460 | 79.47s - 82.00s) — HuyK #9 SplitBookend
  {
    durationFrames: 76,
    sfxOnEnter: 'whoosh',
    build: (fromFrame) => ({
      kind: 'split_bookend',
      id: 'sc-18-huyk9',
      chapterLabel: 'CHƯƠNG IV · THỦY TINH CHỦNG & BẢN NGÃ',
      huykStartFromFrame: fromFrame,
      topMedia: {
        type: 'video',
        src: 'jade-video/broll/broll_pbb_royal.mp4',
        mediaStartSec: 1.0,
        objectPositionY: '32%',
      },
      plaqueKicker: 'CHIỀU SÂU TÂM THỨC',
      plaqueThesis: 'Lựa chọn vượt lên khỏi cái đẹp bề ngoài',
      captions: [
        {
          id: 'sc18-c1',
          startSec: 0.08,
          endSec: 2.42,
          tokens: [
            { text: 'Như Phạm Băng Băng, đây' },
            { text: 'không chỉ là thẩm mỹ', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 19 (2460..2615 | 82.00s - 87.17s) — CinemaBroll
  {
    durationFrames: 155,
    build: () => ({
      kind: 'cinema_broll',
      id: 'sc-19-inner-sanctuary',
      chapterLabel: 'CHƯƠNG V · SỨC HÚT VƯỢT THỜI GIAN',
      clips: [
        {
          src: 'jade-video/broll/broll_emerald_hands.mp4',
          mediaStartSec: 0.0,
          startSec: 0.0,
          endSec: 5.2,
          objectPositionY: '42%',
        },
      ],
      editorialTitle: {
        kicker: 'KHÔNG GIAN TÂM LINH CÁ NHÂN',
        headline: 'Tinh khiết, may mắn &',
        italicWord: 'cân bằng',
      },
      captions: [
        {
          id: 'sc19-c1',
          startSec: 0.15,
          endSec: 5.02,
          tokens: [
            { text: 'Nơi sự' },
            { text: 'tinh khiết, may mắn và cân bằng', highlight: true, italic: true },
            { text: 'được trân trọng hơn cả' },
          ],
        },
      ],
    }),
  },

  // Sc 20 (2615..2734 | 87.17s - 91.13s) — HuyK #10 IntimateHost
  {
    durationFrames: 119,
    build: (fromFrame) => ({
      kind: 'intimate_host',
      id: 'sc-20-huyk10',
      chapterLabel: 'CHƯƠNG V · SỨC HÚT VƯỢT THỜI GIAN',
      huykStartFromFrame: fromFrame,
      captions: [
        {
          id: 'sc20-c1',
          startSec: 0.1,
          endSec: 3.85,
          kicker: 'CHƯƠNG V · HỘI TỤ HAI GIÁ TRỊ',
          tokens: [
            { text: 'Vẻ đẹp tinh tế hòa cùng' },
            { text: 'chiều sâu văn hóa', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 21 (2734..3003 | 91.13s - 100.10s) — CinemaBroll 2-clip dissolve
  {
    durationFrames: 269,
    build: () => ({
      kind: 'cinema_broll',
      id: 'sc-21-allure-quality',
      chapterLabel: 'CHƯƠNG V · SỨC HÚT VƯỢT THỜI GIAN',
      clips: [
        {
          src: 'jade-video/broll/broll_celadon_wrist.mp4',
          mediaStartSec: 0.0,
          startSec: 0.0,
          endSec: 4.5,
          objectPositionY: '45%',
        },
        {
          src: 'jade-video/broll/broll_jade_water_bangle.mp4',
          mediaStartSec: 3.8,
          startSec: 4.5,
          endSec: 9.0,
          objectPositionY: '46%',
        },
      ],
      editorialTitle: {
        kicker: 'KHÁC VỚI ÁNH LẤP LÁNH THOÁNG QUA',
        headline: 'Tò mò từ',
        italicWord: 'chất ngọc thật',
      },
      captions: [
        {
          id: 'sc21-c1',
          startSec: 0.15,
          endSec: 4.45,
          tokens: [
            { text: 'Tạo cho Phỉ Thúy một' },
            { text: 'sức hút rất riêng', highlight: true, italic: true },
          ],
        },
        {
          id: 'sc21-c2',
          startSec: 4.55,
          endSec: 8.85,
          tokens: [
            { text: 'Khiến người ta say mê khám phá' },
            { text: 'từng chất ngọc', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },

  // Sc 22 (3003..3219 | 100.10s - 107.30s) — HuyK #11 Bookend -> Continuous IntimateHost CTA
  {
    durationFrames: 216,
    sfxOnEnter: 'whoosh',
    build: (fromFrame) => ({
      kind: 'split_bookend',
      id: 'sc-22-huyk11-closing',
      chapterLabel: 'CHƯƠNG V · SỨC HÚT VƯỢT THỜI GIAN',
      huykStartFromFrame: fromFrame,
      topMedia: {
        type: 'video',
        src: 'jade-video/broll/broll_celadon_wrist.mp4',
        mediaStartSec: 3.2,
        objectPositionY: '46%',
      },
      plaqueKicker: 'ĐÚC KẾT GIÁ TRỊ NGỌC PHỈ THÚY',
      plaqueThesis: 'Chất ngọc quý · Ý nghĩa sâu · Câu chuyện riêng',
      unveilFullscreenAtSec: 2.4,
      captions: [
        {
          id: 'sc22-c1',
          startSec: 0.12,
          endSec: 2.35,
          tokens: [
            { text: 'Ý nghĩa và cả' },
            { text: 'câu chuyện đằng sau nó', highlight: true, italic: true },
          ],
        },
        {
          id: 'sc22-c2',
          startSec: 2.55,
          endSec: 7.05,
          kicker: 'GIAO LƯU CÙNG HUYK',
          tokens: [
            { text: 'Ai là fan cứng Ngọc Phỉ Thúy?' },
            { text: 'Bình luận cho HuyK biết nhé!', highlight: true, italic: true },
          ],
        },
      ],
    }),
  },
];

let cursorFrame = 0;
export const JADE_STORY_SCENES: TimedJadeScene[] = RAW_SCENES.map((item) => {
  const fromFrame = cursorFrame;
  cursorFrame += item.durationFrames;
  return {
    fromFrame,
    durationFrames: item.durationFrames,
    sfxOnEnter: item.sfxOnEnter,
    scene: item.build(fromFrame),
  };
});
