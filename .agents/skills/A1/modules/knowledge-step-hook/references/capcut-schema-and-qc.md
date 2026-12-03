# CapCut Desktop v9.9.0 Schema & QC Protocol (`A1`)

Technical invariants for programmatic generation (`build_a1_capcut_draft.mjs`) and auditing (`validate_a1_capcut_draft.mjs`) of `A1` Knowledge/Authority CapCut drafts.

---

## 1. Track Stack & Segment Invariants

Set `render_index_track_mode_on: true` at draft root and assign strictly ascending `track_render_index`:

| Track | Type | `flag` | Purpose | Key Invariants |
| :--- | :--- | :---: | :--- | :--- |
| **Track 0** | `video` | `0` | 1-frame Thumb BG + alternating straight-cut B-roll & Talking-Head (`0 .. totalDurationUs`) | Contiguous (`gap <= 2 µs`). Thumb (`0..33,333 µs`), `5s` post-thumb (`33,333..5,033,333 µs`) `100%` B-roll. B-roll: `speed: 1.0`, `volume: 0.0`, `dur <= 3.0s`, zero transitions. Host: `speed: 1.1`, `is_tone_modify: false`, `scale >= coverScale + 0.10`. |
| **Track 1..K** *(optional)* | `video` | `2` | Channel Thumbnail overlays (e.g., HuyK cutout / `@ Huyk` orange bar or `HUYK - Mê Kim Hoàn` frame) | Present **strictly** during `0 .. 33,333 µs` (`1` frame). Never overlaps body B-roll. |
| **Subtitle Track** | `text` | `1` | Speech subtitles (`type: "subtitle"`, `add_type: 1`) | Every spoken sentence covered; `UTM Bebas`, `ALL CAPS`, `#FFFFFF`, black stroke, `has_shadow: false`, `font_size: 5.0`, `y: -0.48`, `<= 8` words/line. |
| **Text Hook Tier Tracks (2–3 tracks)** | `text` | `0` | Stepped `Text Hook bậc thang` (`type: "text"`, `add_type: 0`) | One track per tier (`tier 1`, `tier 2`, optional `tier 3`) so stacked lines never collide on the same track; word-timestamp staggered `startUs`, shared `endUs`; `SVN-Qalisha Signature Serif.otf` (`~10.0–10.5`) / `DTPhudu-Black.otf` (`~14.5–17.5`), `border_width: 0.032`, `check_flag: 15`, `has_shadow: false`, `ruchang_fav` animation. |
| **Voice Audio Track** | `audio` | `0` | Continuous or cleanly spliced `1.1x` Host Voice (`video_original_sound` or `music`) | `speed: 1.1`, `is_tone_modify: false`, `volume: 1.0`. Must match Track 0 talking-head source cuts cleanly (`0ms` drift). |
| **BGM Audio Track** *(optional)* | `audio` | `0` | Clean instrumental bed from `C:\Users\dochu\Desktop\nhạc nền` | `speed: 1.0`, low ducked `volume` (`~0.10–0.18`). No flashy SFX tracks. |

---

## 2. Speed & Pitch Preservation (`1.1x` vs `1.0x`)

Every video/audio segment references a `speeds` object in `materials.speeds` via `extra_material_refs` AND duplicates the speed scalar on `segment.speed`:

- **Talking-Head Video & Voice Audio (`1.1x`):**
  ```json
  { "id": "<SPEED-UUID>", "type": "speed", "mode": 0, "speed": 1.1, "curve_speed": null }
  ```
  On the segment itself:
  - `speed: 1.1`
  - `is_tone_modify: false` (**MUST** be `false` so CapCut preserves natural vocal pitch)
  - `target_timerange.duration ≈ Math.round(source_timerange.duration / 1.1)` (aligned to 30fps frame grid `33,333 µs`).
- **B-Roll Video (`1.0x`, Muted):**
  - `speed: 1.0`, `volume: 0.0`, `target_timerange.duration === source_timerange.duration`.

---

## 3. Text Hook `ruchang_fav` Animation & Border Schema

1. **Border & Shadow (`texts` material + `content` JSON):**
   - `border_color: "#000000"`, `border_width: 0.032`, `border_mode: 0`, `check_flag: 15`, `has_shadow: false`.
   - Inside `content` JSON `styles[0]`:
     - `strokes: [{ content: { render_type: "solid", solid: { color: [0, 0, 0] } }, width: 0.032, mode: 0 }]`
     - `font: { path: "<fontPath>", id: "" }`
2. **Favorites Entrance Animation (`materials.material_animations`):**
   ```json
   {
     "id": "<ANIM-UUID>",
     "type": "sticker_animation",
     "multi_language_current": "none",
     "animations": [
       {
         "anim_adjust_params": null,
         "category_id": "ruchang_fav",
         "category_name": "Yêu thích",
         "duration": 500000,
         "id": "<EFFECT-ID>",
         "material_type": "text",
         "name": "Trượt lên",
         "panel": "",
         "path": "<CAPCUT-CACHE-EFFECT-PATH>",
         "platform": "all",
         "request_id": "",
         "resource_id": "<RESOURCE-ID>",
         "start": 0,
         "type": "in"
       }
     ]
   }
   ```
   > **Important:** Because CapCut effect cache paths (`C:/Users/<user>/AppData/Local/CapCut/User Data/Cache/effect/...`) depend on locally downloaded CapCut animations, pass exact `effectId`/`resourceId`/`path` from an existing draft on disk when available. If omitted in config, `build_a1_capcut_draft.mjs` records the desired `ruchang_fav` preset name and warns the user to select/verify it inside CapCut's *Yêu thích* tab if CapCut doesn't auto-resolve it.

---

## 4. Static Image Subtle Zoom (`1.00 -> 1.05`, Only When Needed)

If a static image is unavoidable for a B-roll slot, cover `100%` of `1080 × 1920` and optionally add `common_keyframes` linear scale interpolation from `coverScale` to `coverScale * 1.05` (`UNIFORM_SCALE`) across the segment's duration so the frame is never dead-still.

---

## 5. AppData Sync & Safe Transfer Protocol

1. **Preserve User Edits:** Read `root_meta_info.json` and check existing project files before regenerating an edited draft.
2. **No PowerShell on AppData:** Never run `Get-Content` / `Set-Content` / `Copy-Item` on `C:\Users\<user>\AppData\Local\CapCut\...`. Always use `read_file` / `write_file` / `edit_file`.
3. **Comma-Safe JSON Chunking:** `build_a1_capcut_draft.mjs` splits `draft_content.json` right after `,` outside strings (`<= 34 KB` chunks) and verifies `JSON.parse(chunks.join('\n'))` succeeds before writing `dc_part_1..K.txt`.
4. **Update `root_meta_info.json`:** Sync `tm_duration` and `tm_draft_modified` after writing `draft_meta_info.json` and `draft_content.json`.
