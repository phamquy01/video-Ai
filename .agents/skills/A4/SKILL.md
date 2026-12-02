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

## Included Modules (`./modules/`)

| # | Module | Cloned From | Best Used For | Guide |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `moissanite-craft-showcase` | Approved CapCut project `2 - bông tai moissanite` (`26.233s`, `20` body cuts + `12` captions) | Product showcase reels weaving external clean jewelry bokeh + `E:\Chế tác có Huyk` rapid craft flashes + `E:\Stock huyk` showroom consultation, 4-layer `@ Huyk kim hoàn & đá quý` thumbnail (`Tách` mask + green `UTM Bebas` title), optional white/black-stroke `UTM Bebas` Vietnamese subtitles, and `Kéo vào` + `0716 (1).mov` + 2-SFX outro | [MODULE.md](./modules/moissanite-craft-showcase/MODULE.md) |

---

## Core A4 CapCut Desktop Production Workflow

1. **Audit & Probe All Candidate Media (`ffprobe`) + Visual Contact-Sheet QC:**
   - Probe exact duration (in microseconds), resolution, rotation metadata, and audio streams of every voiceover (`VO + BGM`), product clip, and live/craft stock clip before writing a timeline.
   - Generate multi-frame contact sheets and visually inspect via `read_file` to **reject or crop out** any Douyin/product frames containing burned-in Chinese captions, price tags, watermarks, distracting phone screens, or inconsistent host shirt colors across Live takes.
2. **Route Footage Across the Verified HuyK `E:\` Stock Library:**
   - **Craft with HuyK visible:** `E:/Chế tác có Huyk/ONLY HUYK/` (`1. Thiet ke 3D` .. `33. Han`, including `5. Nung`, `15. Gan da`, etc.).
   - **Pure macro workshop craft:** `E:/Chế tác có Huyk/STOCK ALL/` (`1. Do bac`, `2. Do vang`, `3. Nung` .. `40. Keo soi`).
   - **Showroom consultation / counter B-roll:** `E:/Stock huyk/` (e.g., `260628_ST_HK_HuyK-cam-san-pham-tu-van-cho-khach-tai-quay`, `260826_ST_HK_HuyK-sap-xep-do-trang-suc`).
   - **Thumbnail overlays (`2` PNG tiers):** `E:/Ảnh THUM OK/` (`t7pw4es0d9rmt0czkbcr18n64w_preview_0.png` artisan apron cutout, `ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png` black-shirt cutout, and `1786595976146_...Photoroom.png` `@ Huyk kim hoàn & đá quý` orange left sidebar).
   - **Standard Outro:** `E:/Outtro/0716 (1).mov` (`2,233,333 µs` used on timeline, `volume: 1.0`).
3. **Assemble 4-Layer Thumbnail, Optional Split-Screen (`Tách`), Optional `UTM Bebas` Captions & Outro:**
   - **Frames `0..2` (`0..66,666 µs`):** Track 0 zoomed blurred product background -> Track 1 product hero with `Tách` linear feather mask (`feather: 0.36`, ID registered in `draft_segment_extra_info`) -> Track 2 HuyK PNG cutout (`scale: 0.75`) -> Track 3 Orange Sidebar (`Photoroom.png`, **above Track 2**) -> Track 5 `#00ff18` `UTM Bebas.ttf` headline.
   - **Main Body (`66,666 µs .. outroStart`):** All replacement video cuts muted (`volume: 0.0`); preserve original VO+BGM audio track (`source_timerange.start` offset intact) — or add `Tách` linear top/bottom Split-Screen (`centerY = -((2 * seamFrac - (1 - ty)) / s)`, `feather: 0.24–0.36`) when alternating HuyK Live talking cuts.
   - **Vietnamese Subtitles (Track 4, `flag: 1`, optional):** `UTM Bebas.ttf`, `font_size: 5.0`, fill `#ffffff`, black stroke `width: 0.10`, `clip.transform.y: -0.46875`, with mandatory spell-check (**`"Huy CA"` -> `"Huyk"`**).
   - **Outro & 2-SFX Packaging:** Attach `"Kéo vào"` transition (`effect_id: 6724226861666144779`, `466,666 µs`) onto the final body segment entering `0716 (1).mov` (`volume: 1.0`), paired on the SFX track with `WhooshCartoon CTE02_88.2` (`outroStart - 233,334 µs`) and `4a631359eb9d678e41b8811d3d587d81.aac` (`outroStart + 466,666 µs`).
4. **Build, Validate & Transfer to CapCut Desktop AppData Safely:**
   - Generate validated JSON + comma-safe transport chunks:
     ```powershell
     node ".agents/skills/A4/modules/moissanite-craft-showcase/scripts/build_a4_moissanite_draft.mjs" `
       --config "<path/to/config.json>" `
       --out-dir "<path/to/generated>"
     ```
   - Validate any existing or newly built CapCut draft:
     ```powershell
     node ".agents/skills/A4/modules/moissanite-craft-showcase/scripts/validate_a4_capcut_draft.mjs" `
       --draft "<path/to/draft_content.json>" `
       --meta "<path/to/draft_meta_info.json>"
     ```
   - Because Windows shell commands cannot access `AppData\Local\CapCut\` directly and `write_file(Append: true)` inserts `\n` between appended chunks, transfer `draft_content.json` using the generated comma-safe `dc_part_*.txt` chunks (split strictly after `,` outside JSON strings, verified with `JSON.parse(chunks.join('\n'))`), overwrite `draft_meta_info.json`, and update `tm_duration` + `tm_draft_modified` in `root_meta_info.json`.

---

## Adding Future Cloned CapCut Templates to `A4`

1. Create `.agents/skills/A4/modules/<style-slug>/` containing `MODULE.md` (NOT `SKILL.md`), `references/`, `scripts/`, and `examples/`.
2. Add a row to the `Included Modules` table above and register the module inside `AGENTS.md` (Section 6) and `quy-tac-lam-video-huyk-vien-chi-bao.md` (Section 10.1 item 12).
