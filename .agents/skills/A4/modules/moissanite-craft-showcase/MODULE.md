---
name: moissanite-craft-showcase
description: >-
  Produces vertical 9:16 (1080×1920, 30 fps) HuyK Viễn Chí Bảo A4 commercial
  jewelry reels in CapCut Desktop v9.9.0, cloned directly from the approved
  "2 - bông tai moissanite" draft (26.233s, 20 rapid cuts at 1.20s ASL, 12
  Vietnamese captions). Combines clean Douyin/product jewelry bokeh with real
  HuyK workshop pouring/smelting/stone-setting craft flashes, HuyK showroom
  consultation B-roll, a 4-layer branded orange-sidebar Thumbnail with linear
  Tách mask & green UTM Bebas headline, optional UTM Bebas white/black-stroke
  Vietnamese subtitles, and Kéo vào + 0716 (1).mov + 2-SFX outro packaging.
---

# Moissanite Craft & Showroom Showcase (`A4` Module 1)

Cloned from approved CapCut Desktop v9.9.0 draft **`2 - bông tai moissanite`** (`26.233s`, `1080 × 1920`, `30 fps`). Designed for fast-paced, luxury product-led HuyK Viễn Chí Bảo commercials where external jewelry beauty shots alternate rhythmically with authentic workshop craftsmanship and HuyK showroom trust moments.

## Directory Layout

- `./MODULE.md` — 6-phase CapCut Desktop A4 production workflow (this guide)
- `./references/style-bible.md` — Exact 4-layer Thumbnail geometry, `Tách` linear feather mask formula, `UTM Bebas` green title & white subtitle typography tokens, Outro + 2-SFX timing, and verified `E:\` HuyK stock library index
- `./references/pacing-and-capcut-schema.md` — 4-Act `1.20s`-ASL `20`-cut choreography blueprint, flat-timeline vs compound-clip (`Clip ghép1`) CapCut v9.9.0 schema rules, `extra_material_refs` & `draft_segment_extra_info` invariants, and Windows AppData comma-chunk transport protocol
- `./scripts/build_a4_moissanite_draft.mjs` — Zero-dependency Node.js CLI generating validated `draft_content.json`, `draft_meta_info.json`, `root_meta_patch.json`, and comma-safe `dc_part_*.txt` chunks from a JSON blueprint
- `./scripts/validate_a4_capcut_draft.mjs` — Zero-dependency Node.js CapCut v9.9.0 draft auditor supporting both flat timelines and compound-clip (`materials.drafts`) timelines
- `./examples/bong-tai-moissanite-reference.json` — Complete audited blueprint of **`2 - bông tai moissanite`** (`20` body cuts, `12` subtitles, `4`-layer Thumbnail, `Kéo vào` + `0716 (1).mov` + `2` SFX)

---

## 6-Phase Production Workflow

### Phase 1 — Source Probing, Shirt Consistency & Dense Contact-Sheet QC
1. Probe every product clip, Live host clip, and VO+BGM master file with `ffprobe` for exact duration (`µs`), display aspect ratio (`1080 × 1920` / `1440 × 2560` / `2160 × 3840`), rotation tag, and audio tracks.
2. When pulling Live host takes from a project folder, group candidate takes by **exact shirt color** (e.g., all black shirt or all craftsman olive apron) and drop outfit mismatches or down-looking phone shots.
3. Generate **dense** multi-timestamp contact sheets (`0.5s – 1.0s`/tile via `ffmpeg`) for Douyin/product clips and visually inspect every tile via `read_file`; reject or cleanly trim around **mid-clip dissolve/ghosting transitions** (double-exposed fades inside source clips), burned-in Chinese captions, watermarks, price badges, or platform overlays. Always prioritize the sharpest `1080×1920+` product cuts at the start of the video (`Act I`).

### Phase 2 — Curate `4`-Act Footage Across Product + `E:\Chế tác có Huyk` + `E:\Chế tác VCB VN` + `E:\Stock huyk`
Consult [Style Bible](./references/style-bible.md) and [Pacing & CapCut Schema](./references/pacing-and-capcut-schema.md):
- **Rule of Category & Strict Chronological Craft Order:** Never mix craft footage from a wrong jewelry category (e.g., never place ring craft in an earring video). When sourcing substitute workshop craft from `E:/Chế tác VCB VN/<Category>/` (`HUYK - VIENCHIBAO`, clean of Chinese tags), pick **one single matching SKU folder** and cut strictly in monotonically increasing step order (`Do bac -> Kho bac -> Do bac ra khuon -> Can bac -> Cua -> Dap -> Han -> Dun phen -> Mai canh -> Mai nham`) — never jump backward (`hammer -> torch -> file`), and stop at grinding/sanding (`Mai canh` / `Mai nham`) before stone-setting/polishing if the substitute SKU differs from the hero silhouette.
- **Vietnamese Local Customs:** Prioritize clean **TikTok Vietnam** clips (`tikwm.com` + contact-sheet QC) whenever the script features Vietnamese jewelry/wedding customs (`kiềng cổ 24K`, `cô dâu trao vàng`, `kiềng chốt vặn`).
- **Act I — Product Hook Trio (`0.00–3.37s`, `3` cuts):** High-sparkle macro & sharpest `1080×1920+` beauty shots (`~0.77–1.37s` each) establishing the hero jewelry immediately after the 2-frame thumbnail (or at `0.00s` in **Mode B**).
- **Act II — Rapid Craft Montage (`3.37–6.93s`, `4` cuts):** Double flash of workshop pouring & HuyK smelting (`0.47s` + `0.40s` from `E:/Chế tác có Huyk/STOCK ALL/2. Do vang` & `ONLY HUYK/5. Nung`) -> glowing molten gold (`1.90s` from `STOCK ALL/3. Nung`) -> crisp HuyK stone-setting macro (`0.80s` from `ONLY HUYK/15. Gan da`) — or full chronological steps from one matching SKU folder in `E:/Chế tác VCB VN/<Category>/`.
- **Act III — Sparkle ↔ HuyK Showroom Alternation (`6.93–19.67s`, `8` cuts):** Rhythmically interleave clean wearing/closeup product cuts with HuyK showroom consultation shots (`E:/Stock huyk/260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay/...MDA04_01.mp4` & `MDA04_16.mp4`), peaking with a `3.10s` hero beauty hold (`16.57–19.67s`).
  - *Split-Screen Variant:* When pairing product on top and HuyK Live talking on bottom (like `2 - lắc tay tam sinh`), add masked product overlays onto Track 1 with `Tách` linear mask `centerY = -((2 * seamFrac - (1 - ty)) / scale)`.
  - *Mode B Preserve-Voice Overlay Variant:* When user asks `"giữ nguyên voice chỉ trám cảnh"`, keep original `Track 0` 100% untouched and place all muted (`volume: 0.0`) B-roll & chronological craft cuts continuously on `Track 1` (`0..duration`) via `scripts/build_1204_overlay.mjs`.
- **Act IV — Showroom Flash + 4-Cut Finale (`19.67–23.93s`, `5` cuts):** Quick `0.53s` HuyK arranging jewelry tray flash (`260826_ST_HK_HuyK-sap-xep-do-trang-suc_MDA04_05.mp4`) followed by `4` snappy final product angles ending with the **`"Kéo vào"`** transition (`466,666 µs`) into Outro (`0716 (1).mov`).

### Phase 3 — Build 4-Layer Thumbnail, Audio Track & Optional `UTM Bebas` Captions
1. **Frames `0..2` (`0..66,666 µs`):**
   - `Track 0`: Blurred/zoomed `thumbBgPath` backdrop (`scale: 2.8, x: -1.3, y: -1.6`).
   - `Track 1`: Product hero (`scale: 1.05, x: 0.20, y: 0.58`) with `Tách` linear feather mask (`feather: 0.36`, top portion visible).
   - `Track 2`: HuyK cutout PNG (`t7pw4es0d9rmt0czkbcr18n64w_preview_0.png` artisan olive apron or `ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png` black shirt, `scale: 0.75, x: 0.10, y: -0.26`).
   - `Track 3` (**strictly above Track 2**): `@ Huyk kim hoàn & đá quý` orange left sidebar (`1786595976146_...Photoroom.png`, `scale: 1.0, x: 0, y: 0`).
   - `Track 5` (Text `flag: 0`): Product headline in `UTM Bebas.ttf`, neon green `#00ff18`, `font_size: 13.0`, black stroke `0.06`, `x: 0.0926, y: -0.3646`.
2. **Audio & SFX:** Mute every replacement video cut (`volume: 0.0`) except Outro (`volume: 1.0`). Preserve exact `source_timerange.start` on the VO+BGM audio track (`100,000 µs` in Moissanite; `33,333 µs` in Tam Sinh). Layer `WhooshCartoon CTE02_88.2` at `outroStart - 233,334 µs` and `4a631359eb9d678e41b8811d3d587d81.aac` at `outroStart + 466,666 µs`.
3. **Subtitles (`Track 4`, `flag: 1`, optional):** Keep sentence chunks concise (`UTM Bebas.ttf`, `font_size: 5.0`, `#ffffff`, black stroke `0.10`, `y: -0.46875`) and **always spell-check ASR output (`"Huy CA"` -> `"Huyk"`)**.

### Phase 4 — Generate & Validate Draft JSON via Bundled CLIs
- **Mode A (`moissanite-craft-showcase` Full Package):**
  ```powershell
  node ".agents/skills/A4/modules/moissanite-craft-showcase/scripts/build_a4_moissanite_draft.mjs" `
    --config "<path/to/project_config.json>" `
    --out-dir "<path/to/generated>"

  node ".agents/skills/A4/modules/moissanite-craft-showcase/scripts/validate_a4_capcut_draft.mjs" `
    --draft "<path/to/generated/draft_content.json>" `
    --meta "<path/to/generated/draft_meta_info.json>"
  ```
  Confirm `VALIDATION PASSED 100%` and `0` validation errors. (Note: `validate_a4_capcut_draft.mjs` enforces the Mode A `0..66666 µs` Thumbnail + Outro Track 0 layout and is not used on Mode B Preserve-Voice overlays.)
- **Mode B (Preserve-Voice `Track 1` Overlay):** Build via `build_1204_overlay.mjs` (or derivative) with `CHUNK_MAX_BYTES = 15000`, verifying `Track 0` untouched, `Track 1` end === `Track 0` end, every `material_id` resolves, and `JSON.parse(chunks.join('\n'))` succeeds.

### Phase 5 — FFmpeg Visual QC Preview (Mandatory Before AppData Overwrite)
Before writing into CapCut Desktop AppData, render a multi-tile FFmpeg QC preview grid (`thumb` / split seams / midpoint frame of every replacement cut) and inspect via `read_file` to catch any dissolve blur, wrong craft order, mismatched jewelry type, or watermark.

### Phase 6 — Mandatory Pre-Edit Backup & Safe 1-in-1 Transfer into CapCut AppData
1. **Backup Original Project First:** Always copy the untouched `draft_content.json` and `draft_meta_info.json` from `AppData\Local\CapCut\...\<draft>` into `scratch/orig_<draft>/` before writing anything.
2. **Copy `draft_meta_info.json` (`Overwrite: true`)** via `write_file` (PowerShell cannot write `AppData\Local\CapCut\...`).
3. **1-in-1 Turn-by-Turn Chunk Transfer (`<= 15 KB` per chunk):** Write `dc_part_1.txt` (`Overwrite: true`), then append `dc_part_2..N` via `write_file(Append: true)` strictly **1 chunk per turn**, keeping only 1 chunk in flight at a time (write `dc_part_k` and read `dc_part_{k+1}` in that same turn, verbatim — never re-typed or batched).
4. **Post-Write Verification & Metadata Sync:** Read back `AppData/.../draft_content.json` via `read_file` to verify total line count === `N` chunks, clean line joins, ending `"fps":{"num":0,"den":1}}}`, and intact `tracks`. Then update `tm_duration` and `tm_draft_modified` in `root_meta_info.json`, reopen the project in CapCut Desktop, and review.
