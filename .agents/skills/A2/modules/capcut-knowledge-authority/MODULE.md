---
name: capcut-knowledge-authority
description: >-
  AI VIDEO EDITOR – CAPCUT (VIDEO A2 – CHỈ TRÁM SOURCE): Produces vertical 9:16
  (1080×1920, 30 fps) HuyK – Viễn Chí Bảo A2 Knowledge/Authority jewelry &
  gemstone videos directly inside CapCut Desktop v9.9.0 drafts: speech cleanup
  first (0.15s pre / 0.25s post natural breaths, zero wording change), 1.1x
  host video & voice speed (is_tone_modify: false) with +10% talking-head zoom
  (100% cover, zero black bars), ~70% straight-cut 100% full-screen B-roll
  (1.0x, volume: 0.0, 100% B-roll in first 5s post-thumbnail, 1–3s per cut,
  <=2 uses per source, zero PIP/collage/arrows/transitions/SFX, Douyin &
  Xiaohongshu commercial stock only — never TikTok/YouTube/Facebook or VCB
  products), UTM Bebas 5.0pt ALL CAPS #FFFFFF subtitles at y=-0.48 (<=7–8
  words/line), word-timestamped stepped Text Hooks, 1-frame channel thumbnail,
  and <=15 KB 1-in-1 AppData chunk safety.
---

# AI VIDEO EDITOR – CAPCUT (`VIDEO A2 – CHỈ TRÁM SOURCE`)

Clean, speech-first **Knowledge / Authority** CapCut Desktop v9.9.0 (`1080 × 1920`, `30 fps`) production workflow for **HuyK – Viễn Chí Bảo** jewelry & gemstone explainers.

## Directory Layout

- `./MODULE.md` — 7-phase A2 CapCut Desktop direct-edit workflow (this guide)
- `./references/style-bible.md` — Complete A2 rules (`1`–`8.2`): speech cleanup (`0.15s`/`0.25s`), `1.1x` / `1.0x` speeds, `+10%` talking-head zoom, `100%` full-screen straight-cut B-roll (`5s` opener, `1–3s`/cut, `<= 2x` reuse, Douyin/Xiaohongshu source priority), `UTM Bebas` `5.0pt` subtitles, stepped `Text Hook bậc thang`, `1`-frame channel thumbnail, and `C:\Users\dochu\Desktop\nhạc nền` BGM
- `./references/capcut-schema-and-qc.md` — CapCut Desktop v9.9.0 JSON structures (`speeds`, `is_tone_modify: false`, multi-track `texts` + `material_animations`, `<= 15 KB` comma-safe 1-in-1 AppData write protocol)
- `./scripts/build_a2_capcut_draft.mjs` — Zero-dependency Node.js CLI compiling an A2 storyboard JSON into `draft_content.json`, `draft_meta_info.json`, `root_meta_patch.json`, and `chunks/dc_part_*.txt` (`<= 14.5 KB`/chunk)
- `./scripts/validate_a2_capcut_draft.mjs` — Zero-dependency Node.js validator auditing every A2 structural, speed, `5s` opener, `<= 3.0s` B-roll, `<= 2x` source reuse, zero-transition, subtitle, and stepped Text Hook invariant
- `./examples/a2-knowledge-reference.json` — Runnable reference config demonstrating all A2 specs

---

## 7-Phase Production Workflow

### Phase 1 — Sync Existing CapCut State, Back Up & Verify Disk Files
1. **Read `root_meta_info.json` & Back Up First:** Before modifying any CapCut draft, read `C:\Users\dochu\AppData\Local\CapCut\User Data\Projects\com.lveditor.draft\root_meta_info.json` and save untouched backups of `draft_content.json` + `draft_meta_info.json` into `scratch/orig_<draft>/` so any manual user edits (such as pre-placed Host takes or pre-mixed voice tracks) are preserved.
2. **Verify 100% On-Disk Media & Fonts:** Every video, image, audio track, and font file referenced by the draft MUST exist on disk before reopening CapCut. Default BGM folder: `C:\Users\dochu\Desktop\nhạc nền`.
3. **Audio Listening Disclosure:** Listen directly to audio slices via `read_file` alongside PCM pause detection. If audio cannot be heard in a given environment, explicitly state in the final report that cut points and text timestamps were derived from transcript/subtitle timing so the user can double-check by ear.

### Phase 2 — Speech Cleanup & `1.1x` Speed Normalization (Before Visuals)
1. **Speech Cleanup (`Xử lý lời nói`):**
   - Trim excess dead air, waiting gaps, hesitations, and heavy breaths while keeping natural breathing (**`~0.15s` before** and **`~0.25s` after** sentences when cutting to subtitle bounds).
   - Remove repeated stumbles, false starts, incomplete sentences, misread retakes, and crew instructions. When a line is spoken multiple times, keep the clearest, most complete take.
   - **Strictly Forbidden:** Rewriting spoken wording, altering meaning, deleting intentional rhetorical repetition, clipping first/last syllables, or causing audio glitches/warping.
2. **Speed (`Tốc độ`):**
   - Talking-head video (`Track 0` Host segments) and voice audio: **`1.1x`** (`speed: 1.1`), preserving natural vocal pitch (**`is_tone_modify: false`**). Never exceed `1.1x` unless requested.
   - Illustrative B-roll (`Cảnh trám`): **`1.0x`** (`speed: 1.0`), completely muted (**`volume: 0.0`**).
   - **Compute all timeline timestamps AFTER `1.1x` acceleration** for subtitles, stepped Text Hooks, and B-roll cuts.

### Phase 3 — Source & Visually QC Straight-Cut Knowledge B-Roll (`CHỈ TRÁM SOURCE`)
Consult [Style Bible](./references/style-bible.md):
1. **Source Priority (`7.4` — 100% Fresh, Zero Recycled Videos):**
   1. User-supplied B-roll folder for the **current** project.
   2. Clean unused footage in the current project's raw shoot folder.
   3. Freshly sourced commercial-safe stock from **Douyin (priority #1)** and **Xiaohongshu** tailored literally to EVERY spoken sentence/detail (e.g., dipping a silver needle into a soup bowl, Qing imperial silver plaque, real XRF spectrometer) — **ask where to save downloaded files** (and note sources if needed).
   - **STRICTLY AVOID recycling old B-roll clips previously used in other HuyK videos** (e.g. `E:\Source ngẫu nhiên\` or older `D:\K4\T9..T11\` project folders).
   - **NEVER source from TikTok, YouTube, Facebook, or other creators' channels** for A2 knowledge videos.
2. **Keyword & Domain Accuracy (`7.1`):**
   - Cut to the exact object, material, tool action, or comparison right when its spoken keyword arrives.
   - **100% Material Fidelity:** Never show gold when discussing silver; never show Jadeite (`Phỉ Thúy`) when discussing Hetian jade (`Hòa Điền`) unless explicitly comparing them; **never use HuyK – Viễn Chí Bảo branded products** as B-roll. If uncertain, do not use the clip.
3. **Ratio, Pacing & Source Reuse (`7.2`):**
   - **Target Ratio:** **`~70%` B-roll (`65–75%`)** / `~30%` Host (if the user supplies a shorter pre-rendered Host A-roll clip, place 100% of genuine lip-synced Host windows at pivots/openers/closers and fill remaining spans with clean B-roll).
   - **First `5.0s` Post-Thumbnail (`33,333 .. 5,033,333 µs`):** **`100%` B-roll** — zero Host face in the first 5 seconds.
   - **Host Placement:** Topic transitions, start of new points, strong opinion statements, and final wrap-up/CTA (`2–6s` per appearance, max `~10s` at closing CTA).
   - **Cut Pacing:** **`1.0 – 3.0s` per B-roll shot** (`<= 3,000,000 µs` hard max); split longer explanations across distinct clips/angles.
   - **Source Reuse Cap:** Each B-roll source file may be used **at most `2` times** in the same video (on a 2nd use, select a different timestamp range/angle and never place back-to-back).
4. **Minimalist Full-Frame Presentation (`7.3`):**
   - **`100%` Full-Screen (`1080 × 1920`)**: Every clip scaled to `cover` (`100%` frame fill, centered, **zero black bars**).
   - **`100%` Straight Cuts**: Zero PIP frames, zero collages, zero paper/border mats, zero background cutouts on B-roll, zero arrows/circles/callouts, zero `transitions`, zero video slide/zoom `animations`, zero flashy SFX. Only if a static image is unavoidable, fill `100%` frame (with optional `1.00 -> 1.05` subtle zoom so it doesn't freeze).
   - Inspect multi-frame contact sheets via `read_file` to reject or crop out burned-in Chinese subtitles, logos, or watermarks.

### Phase 4 — Configure Track 0 Host (`+10%` Zoom) & `1`-Frame Thumbnail
1. **Host `+10%` Zoom (`Rule 6`):** Add **`+10%` (`+0.10`)** on top of the `9:16` full-bleed cover scale (e.g., `1.00 -> 1.10`; `1.89 -> 1.98–1.99`). Ensure `100%` frame coverage with zero black borders and natural headroom (never crop face/forehead).
2. **`1`-Frame Opening Thumbnail (`0 .. 33,333 µs`):** Build the `1`-frame Main Channel (`@ Huyk kim hoàn & đá quý`) or Secondary Channel (`HUYK - Mê Kim Hoàn`) thumbnail on Frame 0 before starting the `1.1x` body at `33,333 µs`.

### Phase 5 — Build `UTM Bebas` Subtitles & Modern Editorial Highlight Callouts
1. **Mandatory Speech Subtitles (`Rule 8.1`):**
   - Created **after** cutting and `1.1x` speed-up:
   - Font `UTM Bebas` (`UTM Bebas.ttf` / `UTM-Bebas.ttf`), **`ALL CAPS`**, White **`#FFFFFF`**, black stroke (`width: 0.10`), **`has_shadow: false`**, no background box, **`font_size: 5.0`**, **`<= 7–8` words per line**, centered at **`y = -0.48`**.
   - Proofread jewelry terminology (`HuyK`, `24K`, `S925`, `Phỉ Thúy`, `Hòa Điền`…) without changing spoken meaning.
2. **Modern Editorial Highlight Callouts (`editorialHighlights` — Default Preferred over Legacy Stepped Text Hooks):**
   - Replaces dated 3-tier diagonal stepped yellow/pink text with a clean, lightweight, effortless-to-read 2-track editorial system highlighting key story beats & facts:
     - **Track A — Frosted Pill Context/Chapter Badge (`y ≈ 0.43`):** Dark translucent rounded pill (`background_style: 1`, `#0E1016`, `alpha: 0.76`, `round_radius: 0.42`, zero border), `UTM AvoBold.ttf`, `4.6pt`, warm champagne gold `#F5D061`, `letter_spacing: 0.08`.
     - **Track B — Crisp Multi-Color Key-Fact Headline (`y ≈ 0.30`):** `UTM HelveBold.ttf` (`8.0–8.8pt`), crisp White `#FFFFFF` with key emphasis words highlighted in warm gold `#FFE066` / coral `#FF7B72` / mint `#7BF1A8` via CapCut multi-span `styles`, subtle stroke `0.032` + soft shadow (`alpha: 0.55`, `smoothing: 0.65`, `distance: 4.0`).
     - **Lightweight Native Motion (`common_keyframes`):** Gentle `0.24–0.28s` fade-in (`KFTypeAlpha: 0 -> 1`) + subtle micro glide-up (`KFTypePositionY: y-0.022 -> y`) and `0.20–0.22s` fade-out — 100% native CapCut keyframes with zero missing effect cache.
   - *(Legacy `textHooks` stepped 2–3 tiers remain backward-compatible only if explicitly requested.)*

### Phase 6 — Layer BGM (If Needed), Build & Validate Package
1. Check if the voice file already has BGM mixed in; if pre-mixed, **do NOT add a second BGM track**. Otherwise add a subtle instrumental bed from `C:\Users\dochu\Desktop\nhạc nền` (`volume: 0.12–0.16`).
2. Compile and validate:
   ```powershell
   node ".agents/skills/A2/modules/capcut-knowledge-authority/scripts/build_a2_capcut_draft.mjs" `
     --config "<path/to/a2_config.json>" `
     --out-dir "<path/to/generated>"

   node ".agents/skills/A2/modules/capcut-knowledge-authority/scripts/validate_a2_capcut_draft.mjs" `
     --draft "<path/to/generated/draft_content.json>" `
     --meta "<path/to/generated/draft_meta_info.json>"
   ```

### Phase 7 — Safe `<= 15 KB` 1-in-1 AppData Write
1. Never run shell commands against `AppData\Local\CapCut`. Use `write_file` / `edit_file` / `read_file` only.
2. Write `draft_meta_info.json`, then write `dc_part_1..N.txt` (`<= 14.5 KB` each) **strictly 1 chunk in flight per turn** (`write dc_part_k` + `read dc_part_{k+1}` verbatim).
3. Read back `draft_content.json` via `read_file` to confirm exact line count `N`, clean joins ending with `"fps":{"num":0,"den":1}}}`, and intact video/audio/subtitle/text tracks, then sync `tm_duration` + `tm_draft_modified` in `root_meta_info.json`.
