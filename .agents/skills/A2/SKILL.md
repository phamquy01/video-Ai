---
name: A2
description: >-
  Master vertical 9:16 (1080×1920, 30 fps) production skill suite for HuyK –
  Viễn Chí Bảo A2 Knowledge/Authority CapCut Desktop direct-edit videos (VIDEO
  A2 – CHỈ TRÁM SOURCE) AND cloned storytelling/editorial Remotion modules.
  Primary CapCut workflow (capcut-knowledge-authority): speech cleanup first
  (0.15s/0.25s natural breaths), 1.1x host video & voice (is_tone_modify:
  false) with +10% talking-head zoom (100% cover, zero black bars), ~70%
  full-screen straight-cut B-roll matching spoken keywords (1.0x, volume: 0.0,
  100% B-roll in first 5s after 1-frame thumbnail, 1–3s/cut, <=2 uses/source,
  zero PIP/collage/arrows/transitions/SFX, Douyin & Xiaohongshu commercial
  sources only — never TikTok/YouTube/Facebook or VCB products), UTM Bebas
  5.0pt ALL CAPS #FFFFFF subtitles at y=-0.48 (<=7–8 words/line), and stepped
  Text Hooks. Also houses all 6 cloned Remotion storytelling modules under
  ./modules/. Use whenever the user invokes /A2, asks to edit an A2 CapCut
  project, or applies an A2 style.
---

# Skill A2 — HuyK Viễn Chí Bảo Knowledge/Authority CapCut Editor & Storytelling Suite

Primary **CapCut Desktop v9.9.0 (`1080 × 1920`, `30 fps`)** direct-edit skill for **HuyK – Viễn Chí Bảo** **`VIDEO A2 – CHỈ TRÁM SOURCE`** (Knowledge & Authority jewelry/gemstone videos), alongside the `6` cloned Remotion storytelling modules under `./modules/`.

---

## 1. Primary Workflow — CapCut Knowledge/Authority (`capcut-knowledge-authority`)

When the user asks to edit or build an **A2** video inside **CapCut Desktop** (e.g., `/A2`), ALWAYS follow [`./modules/capcut-knowledge-authority/MODULE.md`](./modules/capcut-knowledge-authority/MODULE.md):

1. **Pre-Edit Sync, Disk Check & Backup (`Rules 1–3`):**
   - Read `root_meta_info.json` and save untouched backups of `draft_content.json` + `draft_meta_info.json` to `scratch/orig_<draft>/` before editing so manual user cuts are preserved.
   - Verify **100% of media & font files exist on disk** before reopening CapCut. Default BGM folder: `C:\Users\dochu\Desktop\nhạc nền` (do NOT layer a second BGM if voice audio already has music mixed in).
   - Listen to audio slices via `read_file`; if audio cannot be heard, disclose in the report that cut points/text cues rely on transcript/subtitles.
2. **Speech Cleanup & `1.1x` Speed First (`Rules 4–5`):**
   - Trim excess silences, stumbles, retakes, and crew directions (`~0.15s` pre / `~0.25s` post natural breaths); **never** rewrite spoken words, alter meaning, delete intentional emphasis repeats, or clip syllables.
   - Set **Host video & voice audio to `1.1x`** (`is_tone_modify: false`, never `> 1.1x` unless asked); keep **B-roll at `1.0x`**, **`volume: 0.0`**.
   - Compute all subtitle, Text Hook, and B-roll timestamps **after** applying `1.1x` speed.
3. **Host Track (`Rule 6`) & `1`-Frame Channel Thumbnail:**
   - Apply **`+10%` zoom** over `9:16` full-frame cover scale (`1.00 -> 1.10`, `1.89 -> 1.98–1.99`); **`100%` frame fill (`1080 × 1920`)**, zero black bars, clean face/headroom.
   - Place `1`-frame Thumbnail (`0 .. 33,333 µs`) for Main Channel (`@ Huyk kim hoàn & đá quý`, `E:\Ảnh THUM OK\`) or Secondary Channel (`HUYK - Mê Kim Hoàn`, `E:\Khung\`).
4. **Full-Screen Straight-Cut B-Roll (`Rule 7: CHỈ TRÁM SOURCE`):**
   - **Keyword & Domain Match (`7.1`):** Cut right on the spoken keyword. Never show gold when discussing silver, never show Jadeite (`Phỉ Thúy`) when discussing Hetian (`Hòa Điền`) unless comparing, and **never show HuyK – Viễn Chí Bảo branded products**.
   - **Ratio & Pacing (`7.2`):** **`~70%` B-roll (`65–75%`)** / `~30%` Host; **first `5.0s` post-thumbnail (`33,333 .. 5,033,333 µs`) is `100%` B-roll**; Host at transitions/new points/CTA (`2–6s`, max `~10s` at closing CTA); every B-roll cut **`1.0 – 3.0s`** (`<= 3.0s`); **max `2` uses per source** (distinct angle/segment on 2nd use, never consecutive).
   - **Clean Full-Frame Straight Cuts (`7.3`):** `100%` cover (`1080 × 1920`), zero black bars, **`100%` straight cuts** (`transitions: []`). **BAN** PIP, collage, paper mats/borders, B-roll cutouts, arrows/circles/KPIs, video slide/zoom animations, and flashy SFX. Still images (only if unavoidable): `100%` cover + optional `1.00 -> 1.05` subtle zoom.
   - **Source Priority (`7.4` — Zero Recycled Videos):** `1)` Current project B-roll folder -> `2)` Clean raw shoot footage -> `3)` Freshly sourced commercial-safe **Douyin (priority #1)** & **Xiaohongshu** matched literally to every voice beat (ask save folder; inspect contact sheets via `read_file` for zero burned-in Chinese text/watermarks). **NEVER recycle old B-roll from previous videos** (`E:\Source ngẫu nhiên\`, older `D:\K4\T9..T11\` projects) and **NEVER** pull from TikTok, YouTube, Facebook, or rival channels.
5. **Mandatory `UTM Bebas` Subtitles & Modern Editorial Highlight Callouts (`Rule 8`):**
   - **Subtitles (`8.1`):** Every sentence, `UTM Bebas` (`UTM Bebas.ttf` / `UTM-Bebas.ttf`), **`ALL CAPS`**, `#FFFFFF`, black stroke, `has_shadow: false`, no background box, **`font_size: 5.0`**, **`<= 7–8` words/line**, centered at **`y = -0.48`**; proofread terms (`HuyK`, `24K`, `S925`, `Phỉ Thúy`, `Hòa Điền`…).
   - **Modern Editorial Highlight Callouts (`8.2` — Replaces Dated Stepped Text Hooks):** Clean 2-track highlight cards synced to key facts (`Track A`: frosted dark pill badge `#0E1016` @ `76%` alpha, `UTM AvoBold` `4.6pt` champagne gold `#F5D061`, `y ≈ 0.43`; `Track B`: crisp `UTM HelveBold` `8.0–8.8pt` White `#FFFFFF` with multi-span emphasis highlight `#FFE066` / `#FF7B72` / `#7BF1A8`, subtle `0.032` stroke + soft drop shadow, `y ≈ 0.30`) animated via native CapCut `common_keyframes` (`KFTypeAlpha` fade-in/out + micro `KFTypePositionY` glide-up — lightweight, effortless to read, zero missing cache). *(Legacy `textHooks` stepped tiers remain available only if explicitly requested.)*
6. **Build, Validate & `<= 15 KB` 1-in-1 AppData Write:**
   - Run `build_a2_capcut_draft.mjs` (`--chunk-bytes 14500`) and `validate_a2_capcut_draft.mjs` (`0` errors), then write `dc_part_1..N.txt` sequentially (1 chunk per turn) via `write_file` and sync `root_meta_info.json`.

---

## 2. Included Modules (`./modules/`)

| # | Module | Engine | Purpose & Style | Guide |
| :---: | :--- | :---: | :--- | :--- |
| **1** | `capcut-knowledge-authority` | **CapCut Desktop v9.9.0** | **Primary A2 (`CHỈ TRÁM SOURCE`):** `1.1x` Host (`+10%` zoom) + `~70%` full-screen straight-cut Douyin/XHS B-roll (`5s` opener, `<=3.0s`/cut, `<=2x` reuse, zero PIP/transitions) + `UTM Bebas` `5.0pt` subtitles + stepped Text Hooks + `1`-frame Thumbnail | [MODULE.md](./modules/capcut-knowledge-authority/MODULE.md) |
| **2** | `oriental-luxury-multi-skill` | Remotion 4.0 | Cloned Tập 03 v7 (`huyk-sao-hoa-ngu-ngoc-phi-thuy.mp4`): 7-sequence multi-skill luxury storytelling, 39/39 unique B-roll, steady `titleGroups`, PCM lip-sync | [MODULE.md](./modules/oriental-luxury-multi-skill/MODULE.md) |
| **3** | `luxury-motif-heritage` | Remotion 4.0 | Cloned `1974` Elsa Peretti Tiffany Teardrop motif heritage explainer | [MODULE.md](./modules/luxury-motif-heritage/MODULE.md) |
| **4** | `obsidian-editorial-debate` | Remotion 4.0 | Cloned `nguoi-noi-tieng-2.mp4` dark-glass numbered editorial breakdown | [MODULE.md](./modules/obsidian-editorial-debate/MODULE.md) |
| **5** | `podcast-stacked-typo` | Remotion 4.0 | Cloned `chu-xep-tang-podcast.mp4` stacked kinetic typography podcast short | [MODULE.md](./modules/podcast-stacked-typo/MODULE.md) |
| **6** | `vox-paper-collage` | Remotion 4.0 | Cloned `vox-bao-bill-gates.mp4` archival newsprint collage explainer | [MODULE.md](./modules/vox-paper-collage/MODULE.md) |
| **7** | `geo-map-explainer` | Remotion 4.0 | Cloned `ban-do-panama.mp4` Web Mercator satellite map explainer | [MODULE.md](./modules/geo-map-explainer/MODULE.md) |
