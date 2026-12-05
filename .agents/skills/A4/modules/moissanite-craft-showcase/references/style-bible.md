# Style Bible — `moissanite-craft-showcase` (`2 - bông tai moissanite`)

Exact visual, typographic, mask, audio SFX, and `E:\` stock library tokens extracted verbatim from the approved CapCut Desktop v9.9.0 project `2 - bông tai moissanite`.

---

## 1. Canvas & Global Flags

| Property | Reference Value | Notes |
| :--- | :--- | :--- |
| Resolution | `1080 × 1920` (`9:16`) | `canvas_config: { ratio: "original", width: 1080, height: 1920 }` |
| Frame Rate | `30.0 fps` | Target/source `timerange` always stays frame-aligned (`1 frame = 33,333.33 µs`) |
| Render Order Mode | `render_index_track_mode_on: true` | **Required:** forces CapCut Desktop to respect track z-order cleanly |
| CapCut Draft Schema | `version: 360000`, `new_version: "195.0.0"`, `app_version: "9.9.0"` | Windows CapCut Desktop |

---

## 2. 4-Layer Thumbnail Blueprint (`0.000s – 0.067s` / `0 .. 66,666 µs`)

Visually verified from `2 - bông tai moissanite/draft_cover.jpg`: orange brand sidebar sits cleanly on the left edge overlapping the left shoulder of the olive craftsman HuyK cutout; product macro fills the upper half above the feather seam; neon green `UTM Bebas` title crosses the mid-lower torso clearly readable over the apron.

| Layer / Track | Asset | Transform (`x`, `y`) | Scale | Special Effect / Mask |
| :--- | :--- | :--- | :--- | :--- |
| **Track 0** (`flag: 0`) | `thumb_earrings.jpg` (zoomed bokeh BG) | `x: -1.30`, `y: -1.60` | `2.80` | Full-frame zoomed ambient product background (`render_index: 0`) |
| **Track 1** (`flag: 2`) | `thumb_earrings.jpg` (hero top closeup) | `x: 0.20`, `y: 0.58` | `1.05` | `Tách` linear mask (`feather: 0.36`, `centerY: -0.7065401322867015`) revealing upper jewelry zone |
| **Track 2** (`flag: 2`) | `E:/Ảnh THUM OK/t7pw4es0d9rmt0czkbcr18n64w_preview_0.png` (`842×1500`) | `x: 0.10`, `y: -0.26` | `0.75` | HuyK olive artisan shirt + leather apron cutout (`render_index: 2`) |
| **Track 3** (`flag: 2`) | `E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png` (`940×1672`) | `x: 0.00`, `y: 0.00` | `1.00` | Orange `@ Huyk kim hoàn & đá quý` vertical frame **above Track 2** (`render_index: 3`) |
| **Track 5** (`flag: 0`, text) | `"bông tai moissanite"` (short product title) | `x: 0.0925925925925926`, `y: -0.3645833333333333` | `1.00` | `UTM Bebas.ttf`, `font_size: 13.0` (`render_index: 14000`) |

> **Alternative HuyK Cutout:** For black-shirt HuyK series (like `2 - lắc tay tam sinh`), swap Track 2 to `E:/Ảnh THUM OK/ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png` (`843×1500`) at `scale: 0.75`, `x: 0.1553`, `y: -0.25`.

---

## 3. Typography & Subtitle Design Tokens

### Thumbnail Title (`type: "text"`, `add_type: 0`)
- **Font file:** `C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf`
- **Fill color:** `#00ff18` -> `[0, 1, 0.0941176488995552]`
- **Stroke / Border:** `#000000` -> `[0, 0, 0]`, style stroke `width: 0.0599999986588955` (`border_width: 0.08`, `border_mode: 0`)
- **Size:** `font_size: 13.0` (`12.2` for slightly longer titles like `"lắc tam sinh tam thế"`)
- **Shadow:** `has_shadow: false` (crisp flat bold poster punch via black stroke)

### Body Vietnamese Subtitles (`type: "subtitle"`, `add_type: 1`, `flag: 1` track — Optional)
- **Font file:** `C:/Users/dochu/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf`
- **Fill color:** `#ffffff` -> `[1, 1, 1]`
- **Stroke / Border:** `#000000` -> `[0, 0, 0]`, `width: 0.10000000149011612`, `mode: 0`
- **Size:** `font_size: 5.0` (`useLetterColor: true`)
- **Position:** `clip.transform: { x: 0.0, y: -0.46875 }`, `alignment: 1`, `line_max_width: 0.82`
- **Editorial Hygiene:**
  - Keep clauses short (`3–11` Vietnamese words per cue, matching natural voice breath pauses).
  - Always audit and fix speech-to-text brand misrecognitions before shipping: **`"Huy CA"` -> `"Huyk"`**.

---

## 4. Outro, Transition & SFX Packaging

| Element | Path / CapCut Resource | Exact Timing (relative to `outroStart`) | Volume |
| :--- | :--- | :--- | :--- |
| **Transition on last body cut** | `"Kéo vào"` (`effect_id: 6724226861666144779`, `C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/effect/6724226861666144779/4d5a316f2eae582e7d0604b47feb8c32`) | `duration: 466,666 µs` (`is_overlap: false`) | — |
| **SFX 1 (Transition Whoosh)** | `WhooshCartoon CTE02_88.2` (`effect_id: 7571292748121573385`, `C:/Users/dochu/AppData/Local/CapCut/User Data/Cache/music/3f571711043595f7100c74eb6c88ab39.mp3`) | `start = outroStart - 233,334 µs` (`dur: 433,334 µs`) | `1.0` |
| **Outro Video (Track 0)** | `E:/Outtro/0716 (1).mov` | `start = outroStart` (`dur: 2,233,333 µs`) | `1.0` |
| **SFX 2 (Outro Chime/Preset)** | `Các kiểu cài sẵn của tôi2` (`E:/Stock huyk/xem điện thoại/JianyingPro Presets/Combination/Resources/4a631359eb9d678e41b8811d3d587d81.aac`) | `start = outroStart + 466,666 µs` (`dur: 533,334 µs`) | `1.0` |

---

## 5. Verified HuyK `E:\` Stock Library & Market Sourcing Rules

Verified on disk for quick lookup when curating future `A4` jewelry commercials:

- **`E:/Chế tác VCB VN/<Loại sản phẩm>/`** (**Category-Specific Full Sequential Craft Library — Clean of Chinese Bench Tags, `HUYK - VIENCHIBAO` branded**):
  - Example: `E:/Chế tác VCB VN/Bông tai/B000355_Bông Tai Tròn S925 Đính Đá Moissanite 5li/260528_CTX_B000355_Bông Tai Tròn S925 Đính Đá Moissanite 5li_DTA06/` (`1. Do bac/`, `2. Kho bac/`, `3. Do bac ra khuon/`, `4. Can bac/`, `9. Cua khuon bong tai/`, `11. Dap sau kho/`, `22. Han noi truc bong tai/`, `28. Mai canh/`, `29. Mai nham/`, ...).
  - **Strict Rule:** Match product category (`Bông tai` -> only earrings), take ALL cuts from **one single SKU folder** in strictly increasing step order, and stop before stone-setting/polishing if the substitute SKU differs from the hero design.
- **TikTok Vietnam Priority (Local Customs & Wedding Gold):**
  - For Vietnamese jewelry customs (`kiềng cổ 24K`, `cô dâu trao vàng`, `kiềng chốt vặn / khuy cài`), source external clips from **TikTok Vietnam** (`tikwm.com` clean non-watermarked download + contact-sheet QC) instead of Douyin/Xiaohongshu.
- **`E:/Chế tác có Huyk/ONLY HUYK/`** (HuyK physically crafting in frame):
  `1. Thiet ke 3D`, `2. Ve thiet ke`, `3. Do nguyen lieu`, `4. Ngam san pham`, `5. Nung`, `6. Cua`, `7. Kim be`, `8. Sap`, `9. Chinh kinh hien vi`, `10. Danh bong tay`, `11. Danh bong may`, `12. Danh dau`, `13. Bua sat`, `14. Bua cao su`, `15. Gan da`, `16. Thuoc do dien tu`, `17. Do size`, `18. Dua`, `19. Dun phen`, `20. Nhung nuoc`, `21. Kho`, `22. Ke comba`, `23. Cat bac`, `24. Keo soi`, `25. Lau`, `28. Lay dau may`, `29. Mai bong nhan`, `30. Xi bac`, `31. Bat den`, `32. Dinh hinh`, `33. Han`.
- **`E:/Chế tác có Huyk/STOCK ALL/`** (Macro workshop craft processes):
  `1. Do bac`, `2. Do vang`, `3. Nung`, `4. Cua`, `5. Kim be`, `6. Bo hop`, `7. Cam phoi sap`, `8. Sap`, `9. May can`, `10. Kinh hien vi`, `11. Danh bong tay`, `12. Bua sat`, `13. Bua cao su`, `14. Gan da`, `15. Thuoc do dien tu`, `16. Do manh bac`, `17. Do size`, `18. Dua`, `19. Dun phen`, `20. Gap da`, `21. Nhung nuoc`, `22. Kho`, `23. Ke comba`, `24. Cat bac`, `25. Lay cua`, `26. Keo ngan ban`, `27. Thay dau may`, `28. Mai nhan bong`, `29. Quay kim`, `30. Khoan chi tiet`, `30. Vot bac`, `31. Xi bac`, `32. Tho xuong`, `33. Bo dung cu kim hoan`, `34. Gan phoi sap`, `35. May han laser`, `36. May bom sap`, `37. May danh bong`, `38. May khac laser`, `39. May rua sieu am`, `40. Keo soi`.
- **`E:/Stock huyk/`** (Showroom consultation & HuyK scenes):
  `260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay`, `260826_ST_HK_HuyK-sap-xep-do-trang-suc`, `260826_ST_HK_1-vong-quanh-xuong`, `260826_ST_HK_Can-canh-tay-tho`, `260826_ST_HK_HuyK-bat-den`, `260826_ST_HK_HuyK-cam-khan-lau-trang-suc`, `260826_ST_HK_HuyK-lau-don-tu-trang-suc`, `260826_ST_HK_HuyK-ngam-nhan`, `260826_ST_HK_HuyK-ngoi-o-ban-tu-van-cho-khach`, `260826_ST_HK_HuyK-noi-chuyen-voi-khach`, `260826_ST_HK_HuyK-noi-chuyen-voi-nhan-vien`, `260826_ST_HK_HuyK-noi-chuyen-voi-tho`, `260826_ST_HK_Nhan-vien-tu-van-cho-khach`, `260826_ST_HK_Tho-che-tac`, `Bàn bạc bản vẽ 3D`, `giấy kiểm định`, `huyk ngoài cửa hàng`, `HUYK ĐI XƯỞNG`, `soi kính`, `Template HuyK`, `xem điện thoại`.
- **`E:/Ảnh THUM OK/`** (Approved PNG cutouts & brand frame):
  Includes `1786595976146_...Photoroom.png` (`@ Huyk kim hoàn & đá quý` orange bar), `t7pw4es0d9rmt0czkbcr18n64w_preview_0.png` (artisan apron), `ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png` (black shirt), plus additional HuyK cutout poses (`3g89r8...`, `6rfv1y...`, `7e7kcm...`, `na5f4z...`, `nka4ce...`).
- **`E:/Outtro/`**:
  `0716 (1).mov` (standard `2.233s` A4 brand outro) + numbered `OT001..OT050` variants.
