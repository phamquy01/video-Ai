---
name: A1
description: >-
  Master CapCut Desktop v9.9.0 vertical 9:16 (1080×1920, 30 fps) production
  skill suite for HuyK Viễn Chí Bảo A1 Knowledge/Authority jewelry & gemstone
  videos. Focuses on clean speech-first pacing (1.1x host speed with pitch
  preserved, +10% talking-head zoom), straight-cut 100% full-screen B-roll
  matching spoken keywords (~70% runtime, 100% B-roll in first 5s after 1-frame
  thumbnail, <=3.0s per cut, <=2 uses per source, zero PIP/collage/arrows/
  transitions), word-timestamped stepped Text Hooks (SVN-Qalisha Signature
  Serif + DTPhudu-Black with ruchang_fav animations), UTM Bebas uppercase
  subtitles (5.0pt at y=-0.48, max 7-8 words), and 1-frame main/secondary
  channel thumbnails. Use whenever the user asks to create or edit an A1 video,
  build a Knowledge/Authority CapCut draft, or add an A1 module.
---

# Skill A1 — HuyK Viễn Chí Bảo Knowledge / Authority CapCut Production Suite

Consolidated CapCut Desktop v9.9.0 production skill for **`1080 × 1920` (`30 fps`, vertical `9:16`)** **A1** Knowledge & Authority videos (chuyên ngành trang sức & đá quý). Built for clean, speech-centered editorial cuts: straight-cut full-screen B-roll (`1.0x`, muted) paired with `1.1x` pitch-preserved talking-head segments (`+10%` zoom), word-timestamped stepped Text Hooks (`Text Hook bậc thang`), `UTM Bebas` subtitles, and a `1`-frame opening thumbnail (`33,333 µs`).

Each A1 workflow template lives as a self-contained module under `./modules/<module-name>/` with its own `MODULE.md` (never nested `SKILL.md`), `references/`, `scripts/`, and `examples/`.

---

## Included Modules (`./modules/`)

| # | Module | Style Profile | Best Used For | Guide |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `knowledge-step-hook` | Clean Knowledge/Authority (`1-frame thumb` + `1.1x` host + `100%` full-screen straight-cut B-roll + stepped Text Hook) | Jewelry & gemstone educational shorts (*vàng, bạc S925, Phỉ Thúy, Hòa Điền, kiểm định, phân biệt thật/giả*) with zero PIP, collage, arrows, or transition clutter | [MODULE.md](./modules/knowledge-step-hook/MODULE.md) |

---

## Core A1 CapCut Desktop Non-Negotiables

1. **Sync Before Editing & Verify Disk Media:**
   - Before modifying an existing CapCut draft, re-read `C:\Users\<user>\AppData\Local\CapCut\User Data\Projects\com.lveditor.draft\root_meta_info.json` and compare on-disk media so user manual edits are preserved.
   - Verify **every** referenced video, image, BGM, and font file exists on disk before opening CapCut.
   - If audio cannot be heard directly, state clearly in the delivery report that cut points and text timestamps rely on transcript/subtitles for user audio verification.
2. **Clean Speech First (`0.15s` pre / `0.25s` post padding, then `1.1x`):**
   - Remove dead air, hesitations, breath gaps, false starts, repeated mistakes, and crew directions while keeping natural pauses (`~0.15s` before / `~0.25s` after sentence cues) and intentional emphasis repeats. Never rewrite meaning or clip first/last syllables.
   - Apply **`1.1x`** speed (`is_tone_modify: false`) to Track 0 talking-head & voice audio **before** calculating subtitle, Text Hook, and B-roll timestamps. Keep all B-roll at **`1.0x`** with **`volume: 0.0`**.
3. **100% Full-Frame Coverage & Talking-Head `+10%` Zoom:**
   - Every visual clip (Track 0 host & B-roll) must cover **`100%` of `1080 × 1920`** (`cover` scale `>= max(1080/w, 1920/h)`), centered, zero black borders.
   - Talking-head segments add **`+10%` zoom** on top of the 9:16 cover scale (e.g., `1.00 -> 1.10`, `1.89 -> 1.99`) without clipping the host's head/face.
4. **Straight-Cut Knowledge B-Roll (`~70%` B-roll / `~30%` Host):**
   - **First `5.0s`** immediately after the `1`-frame Thumbnail (`33,333 µs .. 5,033,333 µs`): **`100%` B-roll** (zero talking-head face).
   - Every B-roll shot lasts **`1.0–3.0s`** (`<= 3.0s` hard ceiling), matches the exact spoken material/action/comparison (never gold for silver, never Jadeite for Hetian unless comparing, never HuyK–Viễn Chí Bảo products), and reuses any source file at most **`2` times** (using distinct ranges/angles, never back-to-back).
   - **Zero clutter:** `100%` straight cuts only — **NO** PIP boxes, collage, paper frames, background removal on B-roll, arrows, circles, transitions, or video slide animations (static images only if unavoidable, full-frame `100%` with optional `1.00 -> 1.05` subtle zoom).
   - **Source priority:** (1) user-provided B-roll folder -> (2) clean raw folder footage -> (3) commercial-safe Douyin (first priority) / Xiaohongshu (ask user where to save downloads; inspect contact sheets to crop/reject Chinese text & watermarks). **NEVER** pull from TikTok, YouTube, Facebook, or rival channels.
5. **1-Frame Thumbnail, `UTM Bebas` Subtitles & Stepped Text Hook:**
   - **Opening `1`-frame Thumbnail (`0 .. 33,333 µs`):** Match kênh chính (`@ Huyk kim hoàn & đá quý`) or kênh phụ (`HUYK - Mê Kim Hoàn`) format.
   - **Subtitles (all spoken sentences):** `UTM Bebas` (`UTM Bebas.ttf` / `UTM-Bebas.ttf`), `ALL CAPS`, `#FFFFFF`, black stroke, `has_shadow: false`, no box, `font_size: 5.0`, max `7–8` words/line, centered at `y = -0.48`, terminology spell-checked (`HuyK`, `24K`, `S925`, `Phỉ Thúy`, `Hòa Điền`).
   - **Text Hook bậc thang (`2–3` separate text tracks):** Each tier starts at its exact **word timestamp** and ends together with the phrase; styled with `SVN-Qalisha Signature Serif.otf` (lead italic, `#FFFFFF`, `~10.0–10.5`) and `DTPhudu-Black.otf` (keyword `ALL CAPS`, `~14.5–17.5`, `#FFFFFF` / `#E085D4` / `#FFE629`), black stroke `border_width: 0.032` (`check_flag: 15`), `has_shadow: false`, animated with CapCut `ruchang_fav` favorites (`Thu phóng mờ`, `Chữ rõ dần`, `Trượt lên`, `Trượt vào`, `Trượt phát sáng hiện ra`, `Tiếp xúc bên trái`, `Phóng to`).
   - **Default BGM folder:** `C:\Users\dochu\Desktop\nhạc nền` (low clean background level, no loud SFX clutter).

---

## Bundled CLI Tooling

```powershell
# Build validated CapCut Desktop v9.9.0 A1 draft + comma-safe AppData chunks
node ".agents/skills/A1/modules/knowledge-step-hook/scripts/build_a1_capcut_draft.mjs" `
  --config "<path/to/a1_config.json>" `
  --out-dir "<path/to/generated>"

# Audit any A1 CapCut draft against A1 speed, B-roll, 5s rule, subtitle & Text Hook invariants
node ".agents/skills/A1/modules/knowledge-step-hook/scripts/validate_a1_capcut_draft.mjs" `
  --draft "<path/to/draft_content.json>" `
  --meta "<path/to/draft_meta_info.json>"
```

---

## Adding Future Modules to `A1`

1. Create `.agents/skills/A1/modules/<style-slug>/` containing `MODULE.md` (NEVER a nested `SKILL.md`), `references/`, `scripts/`, and `examples/`.
2. Register the module in the `Included Modules` table above, in `AGENTS.md` (Section 6), and in `quy-tac-lam-video-huyk-vien-chi-bao.md` (Section 10.1 item 12).
