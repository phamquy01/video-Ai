# Dự án Sản xuất Video — Kênh **HuyK Viễn Chí Bảo**

Thư mục làm việc chuẩn hóa cho toàn bộ quy trình tiền kỳ, tư liệu, dựng phim và xuất bản video ngắn (`9:16` — `1080×1920`, `30 fps`) của kênh **HuyK Viễn Chí Bảo**.

## Tài liệu quy tắc cốt lõi
- [**Bộ quy tắc sản xuất video chuẩn kênh HuyK Viễn Chí Bảo**](./quy-tac-lam-video-huyk-vien-chi-bao.md) — Tài liệu SOP 9 chương quy định chi tiết từ Hook, nhịp cắt, quay dựng, quy chuẩn B-roll sạch chữ, chuyển cảnh, đồ họa, âm thanh đến Outro `2.8s` và Checklist QC 16 điểm.

## Cấu trúc thư mục dự án

```text
huyk-vien-chi-bao/
├── README.md                              # Tổng quan cấu trúc dự án
├── quy-tac-lam-video-huyk-vien-chi-bao.md # Bộ quy tắc sản xuất chuẩn (SOP)
├── scripts/                               # Kịch bản chi tiết theo từng video
├── assets/
│   ├── b-roll/                            # Video/ảnh B-roll (nguồn gửi hoặc từ mạng đã làm sạch chữ)
│   ├── graphics/                          # Template bảng tra cứu, thẻ sản phẩm, mũi tên, icon
│   ├── audio/                             # Nhạc nền (BGM) theo Format A/B/C & bộ 5 SFX chuẩn
│   └── outro/                             # Clip Signature Outro 2.8s dùng chung cho mọi video
├── exports/                               # Video thành phẩm sau khi qua Checklist QC
└── video-studio/                          # Remotion studio & pipeline xử lý âm thanh/đồ họa
```

## Hướng dẫn chạy tiếp trên máy khác (sau khi `git clone`)

> Các file render nặng (`exports/*.mp4`, `video-studio/node_modules/`, `video-studio/public/`, và file `.wav` trung gian ~28 MB) được loại khỏi Git để repo gọn nhẹ và có thể tái tạo đầy đủ bằng các bước sau (yêu cầu Node.js + Chrome/Chromium):

```bash
cd video-studio
npm install
node scripts/analyze-and-master-voice.mjs
node scripts/build-audio.mjs
node scripts/sync-public.mjs

# Render video thành phẩm (1080x1920, 30 fps)
npx remotion render src/index.ts HuyKMainVideo ../exports/huyk-bi-mat-trang-suc-an-quy-toc-chau-au.mp4 --codec=h264 --crf=16 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k
```
