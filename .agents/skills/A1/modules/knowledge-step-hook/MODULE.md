---
name: knowledge-step-hook
description: >-
  Produces vertical 9:16 (1080×1920, 30 fps) HuyK Viễn Chí Bảo A1 Knowledge /
  Authority videos directly inside CapCut Desktop v9.9.0 drafts: speech cleanup
  at 1.1x (is_tone_modify: false), +10% talking-head zoom, 100% full-screen
  straight-cut B-roll (~70% runtime, 100% B-roll in first 5s after 1-frame
  thumbnail, <=3.0s per shot, <=2 source reuses, zero PIP/collage/arrows/
  transitions), word-timestamped multi-track stepped Text Hooks (SVN-Qalisha
  Signature Serif + DTPhudu-Black with ruchang_fav animations), UTM Bebas
  uppercase subtitles (5.0pt, y=-0.48, <=8 words/line), and 1-frame channel
  thumbnails.
---

# Knowledge & Authority — Straight-Cut B-Roll + Stepped Text Hook (`A1` Module 1)

Clean, speech-driven educational jewelry & gemstone production workflow for **HuyK – Viễn Chí Bảo** inside CapCut Desktop v9.9.0 (`1080 × 1920`, `30 fps`).

## Directory Layout

- `./MODULE.md` — 7-phase A1 CapCut Desktop production workflow (this guide)
- `./references/style-bible.md` — Exact speed (`1.1x` / `1.0x`), talking-head `+10%` zoom, straight-cut B-roll rules, `UTM Bebas` subtitle tokens, stepped `Text Hook bậc thang` typography & `ruchang_fav` animations, `1`-frame main/secondary channel thumbnail assets, and `C:\Users\dochu\Desktop\nhạc nền` BGM conventions
- `./references/capcut-schema-and-qc.md` — CapCut Desktop v9.9.0 JSON structures (`speeds`, `is_tone_modify`, multi-track `texts` + `material_animations`, `common_keyframes` for static-image micro-zoom), AppData read/diff sync rules, and Windows comma-safe JSON transfer protocol
- `./scripts/build_a1_capcut_draft.mjs` — Zero-dependency Node.js CLI that compiles an A1 storyboard JSON into validated `draft_content.json`, `draft_meta_info.json`, `root_meta_patch.json`, and `chunks/dc_part_*.txt`
- `./scripts/validate_a1_capcut_draft.mjs` — Zero-dependency Node.js validator enforcing every A1 structural, speed, `5s` opener, `<= 3.0s` B-roll, `<= 2x` source reuse, zero-transition, subtitle, and stepped Text Hook invariant
- `./examples/a1-knowledge-reference.json` — Complete runnable example config demonstrating all A1 specs

---

## 7-Phase Production Workflow

### Phase 1 — Sync Existing CapCut State & Audit Inputs
1. Before touching an existing CapCut draft, read `C:\Users\dochu\AppData\Local\CapCut\User Data\Projects\com.lveditor.draft\root_meta_info.json` and inspect files on disk to preserve any manual edits already made by the user.
2. Probe all candidate files (talking-head A-roll, B-roll clips, BGM from `C:\Users\dochu\Desktop\nhạc nền`, thumbnail images/frames) with `ffprobe` for duration (`µs`), display resolution (accounting for rotation tags), and audio streams.
3. **Font & media disk check:** Confirm required local fonts (`UTM Bebas.ttf` / `UTM-Bebas.ttf`, `SVN-Qalisha Signature Serif.otf`, `DTPhudu-Black.otf`) and all media files exist on disk before opening CapCut. If any font is missing locally, notify the user immediately before export.
4. **Audio visibility disclosure:** If direct audio playback/listening is unavailable during editing, explicitly inform the user in the final report that cut boundaries and Text Hook timestamps were computed from transcript/subtitle timing so they can review audio sync.

### Phase 2 — Speech Cleanup & `1.1x` Speed Normalization (Before Visuals)
1. **Trim silences & mistakes on source A-roll:**
   - Cut dead air, awkward pauses, hesitations, and excessive breaths while keeping natural breathing (`~0.15s` before and `~0.25s` after each spoken sentence cue).
   - Remove stumbles, false starts, aborted retakes, wrong takes, and crew directions; when a line is recorded multiple times, keep the cleanest, most complete take.
   - **Never** rewrite wording, alter meaning, remove intentional emphasis repetition, clip starting/ending phonemes, or distort audio.
2. **Apply `1.1x` speed (`is_tone_modify: false`):**
   - Set talking-head video (Track 0) and voice audio to **`speed: 1.1`**, keeping original pitch (`is_tone_modify: false`). Do not exceed `1.1x` unless requested.
   - **Compute all post-speed timestamps AFTER `1.1x`:** Every subtitle cue, stepped Text Hook onset, and B-roll switch uses the accelerated timeline clock (`tgtDurUs = roundTo30fps(srcDurUs / 1.1)`).

### Phase 3 — Source & QC Straight-Cut Knowledge B-Roll
Consult [Style Bible](./references/style-bible.md):
1. **Source priority:**
   1. User-supplied B-roll folder for the topic.
   2. Clean unused footage in the raw shoot folder.
   3. Commercial-safe stock from **Douyin (first priority)** or **Xiaohongshu** — **always ask the user where to save downloaded files** (and note sources if needed). **Never** download from TikTok, YouTube, Facebook, or rival channels.
2. **Contact-sheet visual QC:** Render multi-frame contact sheets via `ffmpeg` and inspect with `read_file`. Reject or zoom/crop cleanly to push burned-in Chinese text, watermarks, or price tags completely out of `1080 × 1920`.
3. **Strict domain accuracy:**
   - Show the exact object, material, tool action, or comparison being spoken at the moment the keyword hits.
   - Never mismatch materials (no gold when explaining silver, no Jadeite when explaining Hetian unless comparing, **never** show HuyK – Viễn Chí Bảo branded jewelry as generic B-roll). When uncertain, exclude the clip.
4. **Ratio, pacing & anti-repetition:**
   - Target **`~70%` B-roll (`65–75%`)** and **`~30%` Host**.
   - **First `5.0s`** after Frame 0 Thumbnail (`33,333 µs .. 5,033,333 µs`): **`100%` B-roll** (no talking head).
   - Place Host cuts (`2–6s` each; up to `~10s` on closing CTA) on transitions, new arguments, strong opinions, and final wrap-up/CTA.
   - Cut B-roll every **`1.0–3.0s`** (`<= 3.0s` max per shot); split longer explanations across multiple shots/angles.
   - **Max `2` uses per source file** across the entire video (pick a distinct segment/angle on reuse #2, never back-to-back).
5. **Minimalist full-frame presentation:**
   - `100%` full-screen (`1080 × 1920`, `cover` scale `>= max(1080/w, 1920/h)`), centered, zero black edges.
   - **`100%` straight cuts** (`transitions: []`). Zero PIP, collage, paper backgrounds, borders, background removal on B-roll, arrows, circles, stats boxes, or video slide/zoom animations (`animations`). Only if a still image is unavoidable, keep it `100%` full-screen (optionally `1.00 -> 1.05` subtle keyframe zoom).
   - Mute every B-roll clip (`volume: 0.0`, `speed: 1.0`).

### Phase 4 — Configure Track 0 Talking Head (`+10%` Zoom) & 1-Frame Thumbnail
1. **Talking-head `+10%` zoom:** Take the base scale that covers `9:16` (`coverScale`) and add `+0.10` (`+10%`), e.g. `1.00 -> 1.10`, `1.89 -> 1.98–1.99`. Verify zero black borders and clean headroom (never crop top of head or face).
2. **1-Frame Thumbnail (`0 .. 33,333 µs`):**
   - Place the `1`-frame opening thumbnail matching the target channel (**kênh chính** `@ Huyk kim hoàn & đá quý` or **kênh phụ** `HUYK - Mê Kim Hoàn`). Shift the main body timeline right after `33,333 µs` (or overlay on Frame 0 cleanly).

### Phase 5 — Build `UTM Bebas` Subtitles & Stepped `Text Hook bậc thang`
1. **Subtitles (mandatory on every spoken sentence):**
   - `UTM Bebas` (`UTM Bebas.ttf` / `UTM-Bebas.ttf`), `ALL CAPS`, `#FFFFFF`, black stroke, `has_shadow: false`, no background box, `font_size: 5.0`, **max `7–8` words per line**, centered at `x = 0.0, y = -0.48`.
   - Spell-check domain terms (`HuyK`, `24K`, `S925`, `Phỉ Thúy`, `Hòa Điền`…) without altering spoken meaning.
2. **Stepped `Text Hook bậc thang` (`2–3` separate text tracks):**
   - Placed at the opening hook (after the 1-frame Thumbnail) and key emphasis phrases over B-roll.
   - **Word-timestamp precision:** Each tier (`tầng`) enters at the exact **word timestamp** when that phrase is spoken; all tiers in the hook exit together cleanly at the end of the clause.
   - **Fonts & colors (NEVER use `timesbi.ttf`):**
     - Lead italic tier: `SVN-Qalisha Signature Serif.otf`, `#FFFFFF`, `font_size: 10.0–10.5`.
     - Keyword upright tier(s): `DTPhudu-Black.otf`, `ALL CAPS`, `font_size: 14.5–17.5`, `#FFFFFF` / `#E085D4` (magenta-pink) / `#FFE629` (bright yellow).
     - Black stroke thickness `16` (`border_width: 0.032`, `check_flag: 15`), `has_shadow: false`.
   - **CapCut Favorites animation (`category_id: "ruchang_fav"`):** Attach one of `Thu phóng mờ`, `Chữ rõ dần`, `Trượt lên`, `Trượt vào`, `Trượt phát sáng hiện ra`, `Tiếp xúc bên trái`, or `Phóng to`.

### Phase 6 — Layer Clean BGM (`nhạc nền`), Generate & Validate Draft
1. Select an understated instrumental track from `C:\Users\dochu\Desktop\nhạc nền` (low volume `~0.10–0.18` so speech remains front and center; zero flashy SFX).
2. Build and validate the draft JSON:
   ```powershell
   node ".agents/skills/A1/modules/knowledge-step-hook/scripts/build_a1_capcut_draft.mjs" `
     --config "<path/to/a1_config.json>" `
     --out-dir "<path/to/generated>"

   node ".agents/skills/A1/modules/knowledge-step-hook/scripts/validate_a1_capcut_draft.mjs" `
     --draft "<path/to/generated/draft_content.json>" `
     --meta "<path/to/generated/draft_meta_info.json>"
   ```
3. Confirm `[PASS]` with `0` errors and check any ratio/reuse warnings before touching AppData.

### Phase 7 — Safe Transfer into CapCut Desktop AppData
1. Never run PowerShell filesystem commands on `C:\Users\<user>\AppData\Local\CapCut\...`. Use `write_file` / `edit_file` only.
2. Write `draft_meta_info.json` (`Overwrite: true`), write `draft_content.json` sequentially from `chunks/dc_part_1.txt` (`Overwrite: true`) through `dc_part_K.txt` (`Append: true`), and update `tm_duration` + `tm_draft_modified` in `root_meta_info.json`.
3. Reopen the draft in CapCut Desktop for final visual + audio playback verification and export (`1080 × 1920`, `30 fps`).
