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
   - **1-in-1 Safe AppData Transfer & Post-Write Line Audit:**
     - Overwrite `draft_meta_info.json` (`Overwrite: true`), write `dc_part_1.txt` (`Overwrite: true`), then append `dc_part_2..N` via `write_file(Append: true)` **strictly 1 chunk per turn — keeping only 1 chunk in flight at a time** (write `dc_part_k` and read `dc_part_{k+1}` in that same turn, verbatim, never re-typed).
     - Immediately verify the written `AppData/.../draft_content.json` via `read_file`: confirm total line count equals `N` (`dc_part_1..N`), verify every line boundary joins cleanly, confirm closing `"fps":{"num":0,"den":1}}}` and all `tracks` (including original VO/audio/text) are intact, then sync `tm_duration` and `tm_draft_modified` in `root_meta_info.json`.

---

## Adding Future Cloned CapCut Templates to `A4`

1. Create `.agents/skills/A4/modules/<style-slug>/` containing `MODULE.md` (NOT `SKILL.md`), `references/`, `scripts/`, and `examples/`.
2. Add a row to the `Included Modules` table above and register the module inside `AGENTS.md` (Section 6) and `quy-tac-lam-video-huyk-vien-chi-bao.md` (Section 10.1 item 12).
