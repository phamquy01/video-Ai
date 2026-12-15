---
name: A4
description: >-
  Master CapCut Desktop v9.9.0 vertical 9:16 (1080×1920, 30 fps) production
  skill suite for HuyK Viễn Chí Bảo A4 short-form jewelry commercials, craft
  montages, showroom consultations, and product showcases. Houses cloned CapCut
  project blueprints under ./modules/ (starting with moissanite-craft-showcase,
  cloned from approved 2 - bông tai moissanite) with 4-layer HuyK orange-sidebar
  thumbnails, optional 4-act rapid craft + showroom + sparkle choreography,
  UTM Bebas Vietnamese captions, Kéo vào + 2-SFX outro packaging, zero-dependency
  Node.js JSON draft builders/validators, and token-safe AppData transfer tools.
  Use whenever the user asks to create or edit an A4 video, edit a CapCut
  Desktop project directly, apply the 2 - bông tai moissanite style, or clone a
  new A4 template into Skill A4.
---

# Skill A4 — HuyK Viễn Chí Bảo CapCut Desktop Production Suite

Consolidated CapCut Desktop v9.9.0 production skill for **`1080 × 1920` (`30 fps`, vertical `9:16`)** **A4** commercial jewelry shorts. Unlike Remotion-rendered `A2` storytelling reels, **`A4`** edits/generates native CapCut Desktop project drafts (`draft_content.json`, `draft_meta_info.json`, `root_meta_info.json`) ready to open and export inside CapCut Desktop.

Each cloned style lives as a self-contained module under `./modules/<module-name>/` with its own `MODULE.md` (never nested `SKILL.md`), `references/`, `scripts/`, and `examples/`.

---

## Included Modules & Workflows (`./modules/`)

| # | Module / Workflow | Reference | Best Used For | Guide |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `moissanite-craft-showcase` (**Mode A — Full Package**) | Approved CapCut project `2 - bông tai moissanite` (`26.233s`, `20` body cuts + `12` captions) | Full-build product commercials replacing `Track 0` with external clean jewelry bokeh + `E:\Chế tác có Huyk` rapid craft flashes + `E:\Stock huyk` showroom consultation, 4-layer `@ Huyk kim hoàn & đá quý` thumbnail (`Tách` mask + neon `#00ff18` `UTM Bebas` title), optional white/black-stroke `UTM Bebas` subtitles, and `Kéo vào` + `0716 (1).mov` + 2-SFX outro | [MODULE.md](./modules/moissanite-craft-showcase/MODULE.md) |
| **2** | **Preserve-Voice `Track 1` Overlay** (**Mode B — Keep Original `Track 0`**) | Audited CapCut project `1204` (`35.867s`, `8` original `Track 0` voice segments + `22` `Track 1` overlay cuts, [`build_1204_overlay.mjs`](../../../scripts/build_1204_overlay.mjs)) | Re-skinning an existing CapCut draft when the user requires **"giữ nguyên voice chỉ trám cảnh"**: clones original `Track 0` (voice + existing cuts) 100% untouched, places muted (`volume: 0.0`) full-screen `1080×1920` cuts on `Track 1` (`flag: 2`, `render_index: 1`) aligned cleanly to `Track 0` Act boundaries with fresh seeded UUIDs, and omits Thumbnail/Outro/Subtitles unless explicitly requested | [Pacing & Schema](./modules/moissanite-craft-showcase/references/pacing-and-capcut-schema.md) |

---

## Core A4 CapCut Desktop Production Workflow

1. **Choose the Exact Editing Mode First (Never Overwrite Voice by Default):**
   - **Mode A (Full Package):** Use `build_a4_moissanite_draft.mjs` when building a complete showcase with new Thumbnail, Outro, SFX, and replaced `Track 0` cuts.
   - **Mode B (Preserve-Voice Overlay):** Whenever the user asks to **keep existing voice/edits ("giữ nguyên voice chỉ trám cảnh")**, NEVER run `build_a4_moissanite_draft.mjs` (which replaces `Track 0` and injects Thumbnail/Outro). Clone the original draft (`orig_<draft>`), keep `tracks[0]` 100% untouched, and layer muted replacement cuts onto **`Track 1`** (`flag: 2`, `render_index: 1`, `track_render_index: 1`) using a **brand-new UUID seed** (`seedLabel`) so CapCut cache never collides with prior builds.
2. **Audit & Probe All Candidate Media (`ffprobe`) + Dense Contact-Sheet QC (`0.5–1.0s`):**
   - Probe exact duration (`µs`), resolution, rotation metadata, and audio streams of every voiceover (`VO + BGM`), product clip, and live/craft stock clip before writing a timeline.
   - Render dense multi-frame contact sheets (`0.5s – 1.0s`/tile) and visually inspect via `read_file` to **reject or crop out** any Douyin/product ranges containing **mid-clip dissolve/ghosting transitions**, burned-in Chinese captions, price tags, watermarks, distracting phone screens, or inconsistent host shirt colors across Live takes.
   - Prioritize the sharpest, highest-resolution (`1080×1920+`) product beauty clips in the **opening `3–6s` (`Act I`)**; push lower-res (`720×1280`) or secondary angles later or drop them.
3. **Route Footage Strictly by Product Category, Craft Order & Market Context:**
   - **Same-Category, Single-SKU Chronological Craft Sequence (Mandatory):** Never insert craft footage of a mismatched jewelry category (e.g., **ring** craft inside an **earring** video). When the hero SKU has no own craft shoot, pull ALL craft cuts from **one single matching product folder** in **`E:/Chế tác VCB VN/<Category>/`** (e.g., `Bông tai/`, `HUYK - VIENCHIBAO` clean of Chinese bench tags) in **strictly increasing chronological goldsmith order** (`Do bac -> Kho bac -> Do bac ra khuon -> Can bac -> Cua -> Dap -> Han -> Dun phen -> Mai canh -> Mai nham`), **never jumping backward**, and **stop at grinding/sanding (`Mai`) before stone-setting or polishing** if the substitute SKU differs in silhouette from the hero product.
   - **Vietnamese Market & Wedding Customs:** For Vietnamese jewelry/wedding customs (24K `kiềng cổ`, `cô dâu trao vàng`, `kiềng chốt vặn / khuy cài`), source external clips from **TikTok Vietnam first** (`tikwm.com` clean non-watermarked download + contact-sheet QC) instead of Douyin/Xiaohongshu.
   - **Other Verified HuyK `E:\` Libraries:**
     - **Craft with HuyK visible:** `E:/Chế tác có Huyk/ONLY HUYK/` (`1. Thiet ke 3D` .. `33. Han`).
     - **Pure macro workshop craft:** `E:/Chế tác có Huyk/STOCK ALL/` (`1. Do bac`, `2. Do vang`, `3. Nung` .. `40. Keo soi`).
     - **Showroom consultation / counter B-roll:** `E:/Stock huyk/` (`260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay`, `260826_ST_HK_HuyK-sap-xep-do-trang-suc`).
     - **Thumbnail overlays (`2` PNG tiers):** `E:/Ảnh THUM OK/` (`t7pw4es0d9rmt0czkbcr18n64w_preview_0.png` apron cutout, `ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png` black-shirt cutout, and `1786595976146_...Photoroom.png` `@ Huyk kim hoàn & đá quý` orange left sidebar).
     - **Standard Outro:** `E:/Outtro/0716 (1).mov` (`2,233,333 µs` used on timeline, `volume: 1.0`).
4. **Assemble Layers (`Mode A` Packaging or `Mode B` Clean Overlay):**
   - **Mode A Thumbnail (`0..66,666 µs`):** Track 0 zoomed blurred product background -> Track 1 hero with `Tách` linear feather mask (`feather: 0.36`, ID registered in `draft_segment_extra_info`) -> Track 2 HuyK PNG cutout (`scale: 0.75`) -> Track 3 Orange Sidebar (`Photoroom.png`, **above Track 2**) -> Track 5 `#00ff18` `UTM Bebas.ttf` headline.
   - **Main Body (`66,666 µs .. outroStart` in Mode A; `0 .. duration` in Mode B):** All replacement video cuts muted (`volume: 0.0`); preserve original VO+BGM audio (`source_timerange.start` offset intact) — or add `Tách` linear Split-Screen (`centerY = -((2 * seamFrac - (1 - ty)) / s)`, `feather: 0.24–0.36`) when alternating HuyK Live talking cuts.
   - **Vietnamese Subtitles (Mode A Track 4, `flag: 1`, optional):** `UTM Bebas.ttf`, `font_size: 5.0`, fill `#ffffff`, black stroke `width: 0.10`, `clip.transform.y: -0.46875`, with mandatory spell-check (**`"Huy CA"` -> `"Huyk"`**).
   - **Mode A Outro & 2-SFX Packaging:** Attach `"Kéo vào"` transition (`effect_id: 6724226861666144779`, `466,666 µs`) onto the final body segment entering `0716 (1).mov` (`volume: 1.0`), paired on the SFX track with `WhooshCartoon CTE02_88.2` (`outroStart - 233,334 µs`) and `4a631359eb9d678e41b8811d3d587d81.aac` (`outroStart + 466,666 µs`).
5. **Build, Validate & Transfer to CapCut Desktop AppData Safely (Mandatory Backup & 1-in-1 Chunk Protocol):**
   - **Mandatory Pre-Edit Backup:** Before modifying any CapCut draft in `AppData\Local\CapCut`, save an untouched copy of `draft_content.json` and `draft_meta_info.json` inside `scratch/orig_<draft>/` (so original voice, tracks, and manual cuts can be restored 100% anytime).
   - **Generate & Split Chunks (`<= 15,000 bytes` per chunk):** Split `draft_content.json` strictly after `,` outside JSON strings (`<= 15 KB` chunks to prevent tool payload truncation) and verify `JSON.parse(chunks.join('\n'))` succeeds before writing to `AppData`.
   - **Validation Scope:**
     - Run `validate_a4_capcut_draft.mjs` for **Mode A (`moissanite-craft-showcase`)** builds (`VALIDATION PASSED 100%`, `0` errors).
     - For **Mode B (Preserve-Voice Overlay)** drafts (`build_1204_overlay.mjs`), verify in script: `Track 0` untouched + `Track 1` contiguous `0..duration`, every `material_id` resolves in `materials.videos`, and `JSON.parse(chunks.join('\n'))` succeeds.
   - **1-in-1 Safe AppData Transfer, CapCut v10.0.0 `Timelines/` Mirror Sync & Post-Write Audit:**
     - Overwrite `draft_meta_info.json` (`Overwrite: true`), write `dc_part_1.txt` (`Overwrite: true`), then append `dc_part_2..N` via `write_file(Append: true)` **strictly 1 chunk per turn — keeping only 1 chunk in flight at a time** (write `dc_part_k` and read `dc_part_{k+1}` in that same turn, verbatim, never re-typed).
     - **CapCut v10.0.0 (`new_version: 197.0.0`) Multi-Timeline Guard (15/12/2026):** Whenever `Timelines/project.json` exists inside the draft folder, CapCut v10.0.0 loads the active timeline from **`Timelines/<main_timeline_id>/draft_content.json`** (NOT root `draft_content.json`) and overwrites root `draft_content.json` with it on open. Always sync the verified `draft_content.json` identically across **all 6 mirrors** (root + `Timelines/<main_timeline_id>/`: `draft_content.json`, `draft_content.json.bak`, `template-2.tmp`), back up & delete stale `Timelines/<main_timeline_id>/attachment/patch/mini_draft.json`, update `draft_cover.jpg` in both folders, and sync `Timelines/project.json(.bak)`, `draft_meta_info.json`, `draft_virtual_store.json`, and `root_meta_info.json` (`tm_duration`, `tm_draft_modified`) after verifying `0` CapCut processes are running.

---

## Quy tắc video bán hàng sản phẩm (HuyK đúc kết, cập nhật liên tục)

> Áp dụng cho mọi video A4 bán hàng có cảnh nhẫn, bông tai, vòng, lắc, dây chuyền. Đây là các yêu cầu HuyK đã nhắc qua các lần sửa video; **phải tự áp dụng, không chờ HuyK nhắc lại**. Mỗi khi HuyK góp ý hoặc sửa thêm, chắt lọc thành 1 dòng quy tắc và **bổ sung vào mục này** (kèm ngày + video nguồn), đồng thời ghi vào `AGENTS.md` và Section 10 của `quy-tac-lam-video-huyk-vien-chi-bao.md`.

### 1. Cảnh sản phẩm
- **Đúng chiếc đang nói, đúng chất liệu & đúng tuyệt đối từng chi tiết SKU:** voice nói nhẫn bạc thì cảnh phải là nhẫn bạc, không lấy nhẫn vàng thay (lỗi bản v2 A4 nhẫn công chúa, 07/12/2026). Nói vàng → vàng thật; nói bạc → bạc thật. Khi tìm trên Douyin, phải đối chiếu **chi tiết cận cảnh từng phần của đúng phiên bản SKU** (vàng gold vs vàng hồng, cánh 2 tông hồng phấn nhạt + đá trắng giọt nước + nhụy rỗng + 5 bi vàng kiểu `周大生 桃你喜欢` vs mẫu đá hồng đậm tâm đặc hay mẫu tráng men trơn không đá) — tuyệt đối không trộn 2 phiên bản gần giống nhau trong cùng video (14/12/2026, `1214 (2)`).
- **Chia đôi / chia 3 màn hình chống reup (`Mode B` đa track):** Khi cần làm khác biệt khỏi kiểu cũ "chỉ trám source toàn màn hình", giữ nguyên `Track 0` âm thanh và phối `Track 1` (khung dưới/toàn màn hình) + `Track 2` (khung trên/giữa mặt nạ `Tách` 50/50, 45/55, `feather 0.006` sắc nét hoặc `0.26` mềm) + `Track 3` (tầng trên 33% cho bố cục 3 tầng Triptych) + `Track 4` (thanh chia vàng champagne RGBA PNG bằng FFmpeg `overlay`, tránh ký tự `•` trong `UTM AvoBold`), đảm bảo mỗi clip nguồn dùng tối đa `1` lần (`scripts/build_1214_2_hoa_anh_dao_split.mjs`, 14/12/2026).
- **Nguồn:** ưu tiên tìm đúng mẫu trên Douyin và Xiaohongshu (từ khóa tiếng Trung); ổ `E:\` chỉ dùng kết hợp thêm. Sản phẩm của HuyK: `E:\Sản Phẩm\<tên>` (video iPhone HDR: chỉ scale, không tonemap vì da bị hồng).
- **Chất lượng:** chọn cảnh sáng, lấp lánh, nét nhất; clip `1080×1920` đặt ở `3–6s` đầu, clip `720p` để sau hoặc bỏ.

### 2. Cảnh chế tác
- Lấy từ **một bộ** đúng loại và đúng sản phẩm trong `E:\Chế tác VCB VN\<Nhẫn | Bông tai | Vòng Tay | Dây chuyền>\<mã>_<tên>` (không lấy chế tác nhẫn cho video bông tai/vòng). Riêng **dây chuyền ghép 2 dáng** (hoa 5 cánh / cỏ 4 lá gập mở 2 dáng), lấy đúng bộ `E:\Chế tác VCB VN\Dây chuyền\MD64_Dây chuyền cỏ 4 lá đá ghép đeo hai dáng S925_MDA02` theo thứ tự `1.Mài chi tiết -> 2.Dũa -> 3.Mài nhẵn mặt dây -> 4.Nối Khớp -> 6.Làm sạch -> 7.Gắn đá` (bỏ `8.Hoàn thiện`) — **tuyệt đối không dùng** cảnh nhíp gắp viên đá rời lớn trong hộp mút (`STOCK ALL\36. Gap da`) thay cho gắn đá (14/12/2026, `1214 (2)`).
- **Đúng thứ tự bước, không quay ngược:** đổ bạc → nung/khò → đổ khuôn → cán → cưa → tạo hình/uốn/xoắn → hàn → làm sạch → dũa/nhám → gắn đá → đánh bóng.
- **Ưu tiên cảnh sạch, nét, cận tay thợ**; đo độ nét (Laplacian) và chọn đoạn nét nhất; bỏ cảnh mờ/rung/toàn cảnh xa. Biển `HUYK - VIENCHIBAO` của xưởng được giữ.

### 3. Sạch hình (kiểm tra từng đoạn trước khi ghép)
- Không chữ Trung, phụ đề in sẵn, watermark, ID Douyin/小红书, logo hãng, giá, sách/thiệp có chữ Trung trong nền.
- Không dính khung chuyển cảnh mờ chồng hình (dissolve) hay chớp màu ở đầu/cuối đoạn cắt.
- Bắt buộc dựng contact sheet `0.5–1.0s`/ô cho mọi clip và kiểm tra ảnh đầu – giữa – cuối của từng đoạn đã cắt.

### 4. Dựng
- **Giữ nguyên voice gốc** (không cắt, không đổi tốc độ trừ khi HuyK yêu cầu).
- "Bỏ sub / bỏ phụ đề" = làm bản không phụ đề (xóa phụ đề cũ bằng delogo hoặc thay hết cảnh).
- Khi HuyK dặn "giữ cảnh đầu" thì giữ đúng cảnh đầu, còn lại thay hết.
- Giữ outro HuyK / logo / clapper ở cuối video gốc.
- Cảnh HuyK nói giữ đúng vị trí để khớp môi; "thay hết toàn bộ cảnh" = thay mọi cảnh trám (sản phẩm + chế tác), không thay outro.
- "Thay hết toàn bộ cảnh" gồm cả **cảnh stock HuyK** (tư vấn khách, ngồi bàn chế tác): lấy từ `E:\Stock huyk\` và `E:\Chế tác có Huyk\ONLY HUYK\`; mỗi cảnh HuyK phải khác bối cảnh/áo, không đặt 2 cảnh HuyK cùng một góc máy (07/12/2026, bông tai tặng mẹ), và **không bao giờ ghép chồng 2 hình HuyK trên–dưới** ở phần kết video — đoạn kết phải thay hoàn toàn bằng cảnh sản phẩm thật cận nét (14/12/2026, `1214 (2)`).
- **Cảnh mở đầu:** đặt cảnh sản phẩm nét, đẹp, lấp lánh nhất (cận cảnh cầm đôi bông tai/nhẫn lên, có ánh lấp lánh) lên ĐẦU video; ưu tiên clip nét hơn cho phần sản phẩm, kể cả khi clip đó đã có trong video gốc (07/12/2026, bông tai tặng mẹ v2).
- Nếu clip sản phẩm trong thư mục chính là nguồn của video gốc, không coi đó là "cảnh mới": báo HuyK và tìm thêm clip đúng mẫu trên Douyin/Xiaohongshu.
- Full màn hình `1080×1920`, cắt thẳng, mỗi cảnh `~1–3s` theo đúng mốc cắt của video gốc; không PIP, ghép khung, mũi tên.
- **Mỗi clip nguồn chỉ dùng 1 lần** (không lấy 2 đoạn của cùng 1 clip) — lỗi bản D0009 vòng bạc, 07/12/2026.

### 4b. Phụ đề (theo đúng cách HuyK làm trong CapCut — đọc từ draft "2 - bông tai moissanite", "4 - dây chuyền ngọc phúc bảo", 07/12/2026)
- Phụ đề tạo bằng **nhận dạng phụ đề tự động của CapCut** (type `subtitle`, có thời gian từng chữ), sửa lại chữ cho đúng; mỗi câu thoại là 1 đoạn, **4–12 chữ/đoạn (trung bình ~8)**, dài ~1.5s, ngắt theo nhịp nói, khoảng trống giữa các đoạn 0–0.5s.
- Font **`UTM Bebas`** (hiển thị IN HOA), **cỡ 5**, chữ **trắng `#FFFFFF`**, **viền đen** độ dày `0.10`, không bóng, không nền, căn giữa, `line_max_width 0.82`, giãn dòng `0.02`.
- Vị trí `transform.y = -0.46875` (gần đáy, trong vùng an toàn), scale 1.0, **không có hiệu ứng vào/ra**.
- Thumbnail 1 khung (0–0.07s): tiêu đề `UTM Bebas` cỡ **13–15**, màu **xanh lá `#00FF17`**, viền đen, `transform.y = -0.365`; chỉ thêm khi HuyK yêu cầu.
- Khi video gốc có phụ đề đốt sẵn mà HuyK bảo "bỏ sub", xuất bản không phụ đề; khi cần phụ đề mới thì làm đúng kiểu trên.

### 4c. Thumbnail & Outro (theo đúng cách HuyK làm trong CapCut — đọc từ draft "7 - nhẫn công chúa", "2 - bông tai moissanite", "7 - Lắc tay hoa sen ngọc bích"…, 07/12/2026)
- **Thumbnail** = khung đầu `0–0.0667s` (2 frame), 5 lớp chồng nhau:
  1. **Nền:** ảnh/khung hình sản phẩm đẹp nhất phóng `2.2–3.5x`, không làm mờ.
  2. **Ảnh sản phẩm chính:** cùng ảnh đó ở `scale 0.8–1.05`, đẩy lên trên bên phải (`x ≈ 0.2–0.36`, `y ≈ 0.39–0.70`), mặt nạ **"Tách"** (linear) làm mềm viền `feather 0.5`.
  - **Nền phải LIỀN với ảnh sản phẩm phía trên** (HuyK sửa 07/12/2026): phần nền lộ ra bên dưới/cạnh ảnh chính phải là phần tiếp nối của chính ảnh đó (cùng màu, cùng vị trí, không lệch), **không được hiện thêm một chiếc bông tai/nhẫn thứ hai bị lệch cỡ, lệch chỗ**. Cách làm: căn nền phóng to sao cho vùng tiếp giáp khớp với ảnh trên, hoặc kéo dài phần dưới của ảnh chính (vùng trơn: cổ, áo, nền màu) + làm mềm mép; kiểm tra lại ảnh thumbnail trước khi giao.
  3. **HuyK tách nền:** PNG trong `E:\Ảnh THUM OK\` (`*_preview_0.png`, 843×1500 — áo xanh rêu/đen, khoanh tay, cầm búa, giơ ngón cái, áo be), `scale 0.75`, `x ≈ 0.10–0.16`, `y = -0.25`. Đổi kiểu giữa các video.
  4. **Thanh cam bên trái** "@ Huyk kim hoàn & đá quý" (`E:\Ảnh THUM OK\…a5bfb9f6…-Photoroom.png`, 941×1672), full khung, `scale 1.0`.
  5. **Tiêu đề:** `UTM Bebas` cỡ `13–15`, xanh lá `#00FF18`, viền đen `0.06–0.08`, `x = 0.0926`, `y = -0.3646`, 2–4 chữ ngắn đúng sản phẩm, không hiệu ứng.
- **Công thức chuẩn (HuyK tự dựng trong draft "7 - bông tai tặng mẹ", 07/12/2026 — làm theo đúng số này):**
  - Ảnh nền + ảnh chính là **cùng 1 khung "Dừng hình" lấy từ chính video**, chọn khung **sản phẩm lấp lánh nhất (có tia sáng lóe)** — ví dụ giây 1.33.
  - Nền: `scale 2.27`, `x 0.805`, `y 0.671` (phóng góc trên-phải của khung → chỉ còn màu nền/da/tay mờ, **không lộ thêm sản phẩm thứ hai**).
  - Ảnh chính: `scale 1.0`, `x 0.226`, `y 0.599` (sản phẩm nằm 1/4 trên khung); mặt nạ "Tách" đường ngang `centerY -0.83`, `feather 0.42` → mép dưới tan dần vào nền, nhìn liền một ảnh.
  - HuyK tách nền `scale 0.75`, `x 0.143`, `y -0.25`; thanh cam full khung; tiêu đề gõ chữ thường (font tự IN HOA), cỡ `15`, xanh `#00FF18`, viền đen `0.06`, `x 0.0926`, `y -0.3646`.
  - Outro: video chính kết thúc → chuyển cảnh "Kéo vào" `0.467s` → `0716 (1).mov` `2.233s` (tiếng 1.0); whoosh `0.433s` ở `outro − 0.233s`; SFX preset `0.533s` ở `outro + 0.467s`.
- **Outro** = clip `E:\Outtro\0716 (1).mov` (2.23s, HuyK áo trắng: "Mình là Huyk đến từ Viễn Chí Bảo", giơ ngón cái), đặt cuối Track chính, **giữ tiếng (volume 1.0)**, không lật, không cắt chữ. Thay thế được bằng `E:\Outtro\OT001–OT050`.
  - Đoạn ngay trước outro có chuyển cảnh **"Kéo vào"** `0.467s`.
  - SFX: tiếng **whoosh** bắt đầu `outro − 0.233s` (dài ~0.43s) + 1 SFX bộ "Các kiểu cài sẵn của tôi" tại `outro + 0.467s` (~0.53s).
- Khi xuất mp4 ngoài CapCut: ghép thumbnail 2 frame vào đầu (không chèn tiếng), voice gốc lùi tương ứng; outro nối cuối với audio của outro.

### 5. Xào lại video cũ
- Cắt theo cảnh, đảo thứ tự cảnh sản phẩm, lật trái phải + phóng `1.06` + chỉnh màu nhẹ; cảnh HuyK nói giữ vị trí.
- Không lật cảnh có chữ/logo (biển HUYK, clapper, outro).

### 6. Xuất & lưu
- `1080×1920`, `30 fps`, giữ audio gốc; lưu vào đúng thư mục ngày `D:\K4\T12\<ngày>\<tên video>\`.

---

## Adding Future Cloned CapCut Templates to `A4`

1. Create `.agents/skills/A4/modules/<style-slug>/` containing `MODULE.md` (NOT `SKILL.md`), `references/`, `scripts/`, and `examples/`.
2. Add a row to the `Included Modules` table above and register the module inside `AGENTS.md` (Section 6) and `quy-tac-lam-video-huyk-vien-chi-bao.md` (Section 10.1 item 12).
