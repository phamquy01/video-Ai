# TẬP 03 — TẠI SAO SAO HOA NGỮ CHUỘNG NGỌC PHỈ THÚY? (**BẢN v7 · GIỮ NGUYÊN PHONG CÁCH ĐA KỸ NĂNG v4 · THAY CẢNH NGỌC PHỈ THÚY THẬT ĐỘC BẢN · ZERO LẶP CẢNH**)

- **Nguồn dữ liệu đầu vào (`D:\K4\T11\30\A2 - sao hoa ngữ\`):** Chỉ sử dụng đúng `2` tệp:
  - `voice.MP3` (`107.363s`, giọng đọc đã có sẵn nền nhạc Á Đông)
  - `huyk nói ok.mp4` (`34.520s`, cắt chính xác `9` đoạn đơn cảnh `huyk_ok_01.mp4` .. `huyk_ok_09.mp4` khớp lip-sync `0–14ms`).
- **Tệp xuất bản:** [huyk-sao-hoa-ngu-ngoc-phi-thuy.mp4](file:///D:/video%20AI/huyk-vien-chi-bao/exports/huyk-sao-hoa-ngu-ngoc-phi-thuy.mp4) (`1080 × 1920`, `30.00 fps`, `3,221 frames`, `107.37s`).

---

## Điểm nâng cấp cốt lõi ở bản v7 (Kết hợp tinh hoa bản v4 + 100% cảnh Ngọc Phỉ Thúy độc bản)
1. **Khôi phục trọn vẹn phong cách & kiến trúc 7 Sequence đa kỹ năng của bản v4:**
   - **SEQ 1 (`0.00–10.67s`):** `StarJadeDynamicMontage` — mở đầu nhịp nhanh `3` sao Hoa Ngữ + HuyK #1 triptych split, giữ cải tiến **không nhảy chữ khi đổi góc ảnh cùng 1 nhân vật** (Lưu Diệc Phi & Dương Mịch).
   - **SEQ 2 (`10.67–15.60s`):** `ObsidianDebateComposition` — Beat `01` tách khung HuyK #2 + thẻ video `TRANG SỨC đắt tiền`.
   - **SEQ 3 (`15.60–36.40s`):** `PodcastStackedComposition` — `6` cụm chữ xếp tầng động + toàn khung HuyK #3 (`top_shelf`).
   - **SEQ 4 (`36.40–60.70s`):** `ObsidianDebateComposition` — Beats `02–05` phong thủy, `3` lời chúc cát tường, trích dẫn vật hộ mệnh (HuyK #4/#5) & thẻ Phạm Băng Băng.
   - **SEQ 5 (`60.70–86.93s`):** `LuxuryHeritageComposition` — `THỦY TINH CHỦNG`, nét vẽ vector vàng `TRONG SUỐT · ĐỀU MÀU · PHẢN QUANG`, HuyK #6/#7 split-horizon, thẻ báo chí `ĐỈNH CAO & THĂNG TRẦM` và `4` góc DNA (`TÂM LINH · TINH KHIẾT · MAY MẮN · CÂN BẰNG`).
   - **SEQ 6 (`86.93–99.90s`):** `ObsidianDebateComposition` — Beat `06–07` (HuyK #8, `SỨC HÚT rất riêng`, biểu đồ cột so sánh `ĐỘ LẤP LÁNH` vs `CHẤT NGỌC · CÂU CHUYỆN`).
   - **SEQ 7 (`99.90–107.37s`):** `LuxuryHeritageComposition` — `3` nhịp Split-Horizon liên tục theo hơi thở HuyK #9 (`CÂU CHUYỆN → FAN CỨNG? → BÌNH LUẬN`).
2. **Thay có chọn lọc các cảnh stock/trùng lặp bằng bộ 43 clip độc bản — tuyệt đối KHÔNG lặp cảnh ngọc xuyên suốt `107.37s`:**
   - Bổ sung thêm **16 video Ngọc Phỉ Thúy Douyin hoàn toàn mới** (`public/jade-a2/v7_douyin/`, đã lọc sạch chữ tiếng Trung & tem giá: nhẫn ngọc lục bảo/băng chủng, hoa tai giọt nước/hồ lô, mặt lá ngọc cao cấp, chuỗi Tử La Lan 4K, 3 mẫu Bình An Khấu phong thủy, vòng băng chủng/tử la lan, mặt trứng Long Thạch Chủng & Cao Băng phát quang từ bên trong) kết hợp cùng `7` clip Douyin đợt 1 (`v6_douyin/`) và bộ cảnh biên tập ngọc độc bản (`v3_vids/`, `v5_vids/`).
   - **Kiểm định tự động:** `39/39` clip B-roll & video nền ngọc xuất hiện **đúng `1` lần duy nhất (`0` lặp lại)** từ đầu đến cuối video (chỉ giữ ảnh `3` sao ở triptych mở đầu và `2` ảnh Phạm Băng Băng cách nhau `>55s` khi voice nhắc lại tên cô).
3. **Tinh chỉnh thẩm mỹ sau soi QC 12 khung hình:**
   - Bỏ lớp ảnh cắt giả PNG đè lên ngọc thật (`hideCutout: true` ở `SEQ 5`), để chính mặt ngọc *Thủy Tinh Chủng*, *Long Thạch Chủng* và *Cao Băng* từ Douyin làm tâm điểm trực tiếp cùng bóng chữ sắc nét.
   - Đưa chân dung mẫu nữ đeo hoa tai Phỉ Thúy (`dy12_earrings_model.mp4`) vào đúng câu *"khí chất và sự tĩnh lặng trong tâm hồn người phụ nữ"* (`32.55–36.40s`) và dùng mặt lá ngọc trên lụa tối (`dy19_necklace_leaf.mp4`) ở `8.65–10.67s` tránh nhầm gương mặt dưới tiêu đề Phạm Băng Băng.
   - Tăng tương phản dải chuyển sắc trái và bóng chữ trên `SplitHorizonHook` để chữ góc trên trái đọc rõ trên cả nền ngọc ánh nắng.
