# CapCut Desktop v9.9.0 Schema & QC Protocol (`A2`)

Technical invariants for programmatic generation (`build_a2_capcut_draft.mjs`) and auditing (`validate_a2_capcut_draft.mjs`) of `A2` Knowledge/Authority CapCut drafts.

---

## 1. Track Stack & Segment Invariants

Set `render_index_track_mode_on: true` at draft root and assign strictly ascending `track_render_index`:

| Track | Type | `flag` | Purpose | Key Invariants |
| :--- | :--- | :---: | :--- | :--- |
| **Track 0** | `video` | `0` | `1`-frame Thumb BG + straight-cut B-roll & Talking-Head (`0 .. totalDurationUs`) | Contiguous (`gap <= 2 µs`). Thumb (`0..33,333 µs`), `5s` post-thumb (`33,333..5,033,333 µs`) `100%` B-roll. B-roll: `speed: 1.0`, `volume: 0.0`, `dur <= 3.0s`, `<= 2` uses/source, zero transitions. Host: `speed: 1.1`, `is_tone_modify: false`, `scale >= coverScale + 0.10`. |
| **Track 1..K** *(optional)* | `video` | `2` | `1`-frame Channel Thumbnail PNG overlays (HuyK cutout beneath `@ Huyk` orange bar, or `HUYK - Mê Kim Hoàn` bar) | Present **strictly** during `0 .. 33,333 µs` (`1` frame). Never overlaps body B-roll. |
| **Thumb Title Track** *(optional)* | `text` | `0` | `1`-frame Thumbnail Headline (`0 .. 33,333 µs`) | `UTM Bebas`, high-contrast `#00ff18` or `#FFE629`, black stroke. |
| **Subtitle Track** | `text` | `1` | Mandatory Speech Subtitles (`type: "subtitle"`, `add_type: 1`) | Covers every spoken sentence; `UTM Bebas`, `ALL CAPS`, `#FFFFFF`, black stroke `0.10`, `has_shadow: false`, `font_size: 5.0`, `y: -0.48`, `<= 8` words/line. |
| **Text Hook Tier Tracks (`2–3` tracks)** | `text` | `0` | Stepped `Text Hook bậc thang` (`type: "text"`, `add_type: 0`) | Separate track per tier (`tier 1`, `tier 2`, optional `tier 3`); word-timestamp staggered `startUs`, shared `endUs`; `border_width: 0.032`, `check_flag: 15`, `has_shadow: false`, `ruchang_fav` animation. |
| **Voice Audio Track** | `audio` | `0` | `1.1x` Host Voice (`extract_music` or `video_original_sound`) | `speed: 1.1`, `is_tone_modify: false`, `volume: 1.0`. Sample-accurate `0ms` sync with Track 0 Host segments. |
| **BGM Audio Track** *(optional)* | `audio` | `0` | Subtle instrumental bed from `C:\Users\dochu\Desktop\nhạc nền` | Omit if voice audio already contains pre-mixed BGM; otherwise `speed: 1.0`, `volume: 0.12–0.16`. |

---

## 2. Speed & Pitch Preservation (`1.1x` vs `1.0x`)

- **Host Video & Voice Audio (`1.1x`):**
  - `materials.speeds`: `{ "id": "<UUID>", "type": "speed", "mode": 0, "speed": 1.1, "curve_speed": null }`
  - Segment: `speed: 1.1`, **`is_tone_modify: false`**, `target_timerange.duration ≈ Math.round(source_timerange.duration / 1.1)` (snapped to `33,333 µs` frame grid).
- **B-Roll Video (`1.0x`, Muted):**
  - `speed: 1.0`, `volume: 0.0`, `target_timerange.duration === source_timerange.duration`.

---

## 3. AppData Backup & `<= 15 KB` 1-in-1 Transfer Protocol

1. **Mandatory Backup:** Always read `root_meta_info.json` and save untouched `draft_content.json` + `draft_meta_info.json` into `scratch/orig_<draft>/` before editing.
2. **No Shell on AppData:** Never run PowerShell commands on `C:\Users\<user>\AppData\Local\CapCut\...`. Use `read_file` / `write_file` / `edit_file` only.
3. **`<= 15 KB` Comma Chunking:** `build_a2_capcut_draft.mjs` defaults to `--chunk-bytes 14500` (`<= 15,000 bytes`), splitting strictly after `,` outside JSON strings and verifying `JSON.parse(chunks.join('\n'))`.
4. **1-in-1 Sequential Appends:** Keep strictly **1 chunk in flight per turn** (`write dc_part_k` + `read dc_part_{k+1}` verbatim), then read back `draft_content.json` to confirm line count `== N`, clean boundary joins ending in `"fps":{"num":0,"den":1}}}`, and intact audio/text tracks before updating `tm_duration` and `tm_draft_modified` in `root_meta_info.json`.
