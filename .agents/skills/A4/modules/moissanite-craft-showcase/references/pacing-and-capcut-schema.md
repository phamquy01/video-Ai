# Pacing Choreography & CapCut v9.9.0 Schema Guide

Audited cut rhythm and strict CapCut Desktop JSON invariants derived from **`2 - bông tai moissanite`** (`26.233s` total, `20` body cuts across `23.933s` -> **`1.20s` Average Shot Length**) alongside flat vs compound-clip (`Clip ghép1`) architectural notes.

---

## 1. 4-Act Editorial Choreography (`20` Body Cuts, `1.20s` ASL)

Let external clean earring/product clips be:
- **`P1`** — `新款旋转耳环真的不挑人不挑衣服谁戴谁好看#耳环 #美出高级感 #时尚饰品 #女神必备.mp4` (`1440×2560`)
- **`P2`** — `旋转克拉恋人耳饰精致小巧洋气时尚款#网红饰品 #精致女人必备 #小众首饰.mp4` (`1080×1920`)
- **`P3`** — `就喜欢这样有个性的耳环戴出门超有范儿#高端饰品 #耳饰 #耳环控 #高端轻奢 #高级感.mp4` (`1440×2560`)

| Act | Cut # | Body Window (`s`) | Dur (`s`) | Shot Source / Visual Role |
| :--- | :---: | :--- | :---: | :--- |
| **Act I: Product Hook Trio** | 1 | `0.000 – 1.233` | `1.233` | `P1` (`0.067s`) — Opening sparkle hook |
| | 2 | `1.233 – 2.600` | `1.367` | `P2` (`0.300s`) — Close-up wearing motion |
| | 3 | `2.600 – 3.367` | `0.767` | `P3` (`1.767s`) — Punchy 3rd beauty cut |
| **Act II: Rapid Craft Montage** | 4 | `3.367 – 3.833` | `0.467` | `STOCK ALL/2. Do vang/261010_ST_Do-vang_DTA01_4.mp4` (`2.500s`) — Gold pouring flash |
| | 5 | `3.833 – 4.233` | `0.400` | `ONLY HUYK/5. Nung/261010_ST_HK_Nung_DTA01_26.mp4` (`10.500s`) — HuyK smelting flash |
| | 6 | `4.233 – 6.133` | `1.900` | `STOCK ALL/3. Nung/261010_ST_Nung_DTA01_2.mp4` (`26.000s`) — Molten glow hero beat |
| | 7 | `6.133 – 6.933` | `0.800` | `ONLY HUYK/15. Gan da/261030_ST_HK_Gan-da_DTA01_1.mov` (`8.000s`) — HuyK setting stones |
| **Act III: Sparkle ↔ Showroom** | 8 | `6.933 – 8.067` | `1.133` | `P3` (`5.267s`) — Product sparkle return |
| | 9 | `8.067 – 9.667` | `1.600` | `Stock huyk/...tu-van-cho-khach-tai-quay_MDA04_01.mp4` (`6.000s`) — HuyK showroom consultation |
| | 10 | `9.667 – 11.233` | `1.567` | `P2` (`7.600s`) — Side profile luster |
| | 11 | `11.233 – 12.167` | `0.933` | `P1` (`5.200s`) — Facet glint |
| | 12 | `12.167 – 14.167` | `2.000` | `P2` (`5.000s`) — `"với Huyk đôi khi chỉ một điểm nhấn nhỏ"` build |
| | 13 | `14.167 – 15.833` | `1.667` | `Stock huyk/...tu-van-cho-khach-tai-quay_MDA04_16.mp4` (`4.000s`) — HuyK showroom close-up |
| | 14 | `15.833 – 16.567` | `0.733` | `P2` (`2.600s`) — Short pivot |
| | 15 | `16.567 – 19.667` | `3.100` | `P2` (`10.100s`) — **Hero anchor hold** during `"chọn đúng một đôi khuyên tai"` |
| **Act IV: Showroom & Finale** | 16 | `19.667 – 20.200` | `0.533` | `Stock huyk/...sap-xep-do-trang-suc_MDA04_05.mp4` (`6.000s`) — Tray arrangement flash |
| | 17 | `20.200 – 21.000` | `0.800` | `P1` (`7.100s`) — Final beauty push 1 |
| | 18 | `21.000 – 22.100` | `1.100` | `P3` (`7.200s`) — Final beauty push 2 |
| | 19 | `22.100 – 23.267` | `1.167` | `P3` (`0.367s`) — Final beauty push 3 |
| | 20 | `23.267 – 23.933` | `0.667` | `P1` (`8.000s`) — Closing product frame + `"Kéo vào"` transition -> `0716 (1).mov` |

---

## 2. CapCut Desktop v9.9.0 Schema Invariants

### A. Flat Timeline vs Compound Clip (`Clip ghép1`) vs Preserve-Voice `Track 1` Overlay
- **Compound Clip (`2 - bông tai moissanite` original):** The `20` body video cuts and `20` sliced VO+BGM segments were grouped inside a compound subdraft (`materials.drafts[0].draft` named `"Clip ghép1"`, duration `23,933,333 µs`), referenced from Track 0.
- **Mode A — Flat Timeline (`build_a4_moissanite_draft.mjs`):** Laying the `20` body video cuts flat directly on Track 0 (`66,666..24,000,000 µs`) paired with one continuous `VO+BGM` audio segment on its dedicated audio track (`source_timerange.start = 100,000`, `target_timerange.start = 66,666`) produces identical output while allowing clean timing edits, Track-1 Split-Screen masks, and `validate_a4_capcut_draft.mjs` auditing (`Mode A` only).
- **Mode B — Preserve-Voice `Track 1` Overlay (`build_1204_overlay.mjs`):** When an existing draft already contains the user's edited `Track 0` segments + original voice (`volume: 1.0`) and the request specifies **"giữ nguyên voice chỉ trám cảnh"**, NEVER replace `Track 0`. Keep `tracks[0]` 100% untouched (no Thumb/Outro/Subtitle injection unless requested), build **`Track 1`** (`type: "video"`, `flag: 2`, `render_index: 1`, `track_render_index: 1`, `volume: 0.0`) spanning `0..duration` cleanly aligned to `Track 0` Act boundaries, register new materials into `draft_meta_info.json` (`type: 0`), and generate fresh non-colliding UUIDs (`seedLabel`) so CapCut cache never loads stale paths from earlier drafts.
- `validate_a4_capcut_draft.mjs` validates **Mode A** (flat and compound-clip) builds; **Mode B** drafts are verified directly by `Track 0` preservation + `Track 1` contiguity (`0..duration`) + resolved `material_id`s + `JSON.parse(chunks.join('\n'))`.

### B. Track Rendering Stack & `extra_material_refs`
Always set `render_index_track_mode_on: true` at the draft root and assign monotonic `track_render_index` (`0, 1, 2, ...`):
- **Track 0 (`video`, `flag: 0`):** Thumb BG (`0..66666`), N contiguous body cuts (`volume: 0.0`, final cut carries `"Kéo vào"` transition UUID in `extra_material_refs`), Outro (`volume: 1.0`). Each video segment references `speed`, `placeholder_info`, `canvas_color`, `sound_channel_mapping`, `material_color`, `loudness`, `vocal_separation` (+ optional `transition`).
- **Track 1 (`video`, `flag: 2`):** Masked top overlays (`Thumb Hero` + any Split-Screen product clips). Every segment carries its `Tách` mask UUID from `materials.common_mask` inside `extra_material_refs`, **AND** its own segment ID MUST be registered in `draft_meta_info.json` -> `draft_segment_extra_info`:
  ```json
  { "extra_mask_aspect_ratio_locked": false, "extra_segmend_id": "<SEGMENT-UUID>" }
  ```
- **Track 2 (`video`, `flag: 2`):** HuyK PNG cutout (`scale: 0.75`).
- **Track 3 (`video`, `flag: 2`):** Orange sidebar PNG (`17865959...Photoroom.png`, renders ON TOP of Track 2).
- **Track 4 (`text`, `flag: 1`, when subtitles present):** Vietnamese `type: "subtitle"` cues referencing `sticker_animation` IDs (`render_index: 14000 + i`).
- **Track 5 (`text`, `flag: 0`):** Thumbnail green `UTM Bebas` title (`render_index: 14000`).
- **Track 6 (`audio`):** Continuous original `VO+BGM` (`type: "video_original_sound"`, preserving exact `source_timerange.start` offset). References `speed`, `placeholder_info`, `beats`, `sound_channel_mapping`, `vocal_separation`.
- **Track 7 (`audio`):** Outro SFX 1 (`WhooshCartoon CTE02_88.2`, `sound`) and Outro SFX 2 (`4a631359...aac`, `music`).

### C. Exact Linear Mask (`Tách`) Geometry Formula
When placing any top/bottom Split-Screen overlay or Thumbnail Hero (`clip.scale = s`, `clip.transform.y = ty`) with a desired canvas split fraction `seamFrac` measured top-down (`0.0` = top edge, `0.5` = vertical midpoint, `1.0` = bottom edge):
```js
centerY = -((2 * seamFrac - (1 - ty)) / s)
```
Verification against audited drafts:
- `2 - bông tai moissanite` Track 1 Thumb (`s = 1.05, ty = 0.58, centerY = -0.7065401322867015`) -> reveals `seamFrac ≈ 0.581`.
- `2 - lắc tay tam sinh` Split-Screen `SEG01` (`s = 1.18, ty = 0.72, seamFrac = 0.46`) -> `centerY = -0.5423728813559322`.

### D. Windows CapCut AppData Transfer Protocol (Backup + `<= 15 KB` 1-in-1 Audit)
1. **Mandatory Pre-Edit Backup:** Always back up the untouched `draft_content.json` and `draft_meta_info.json` to `scratch/orig_<draft>/` before editing any project under `C:\Users\<user>\AppData\Local\CapCut\...`.
2. Never invoke PowerShell filesystem commands on `C:\Users\<user>\AppData\Local\CapCut\...` (`Access is denied`). Use `read_file` / `write_file` / `edit_file` only.
3. Because `write_file(Append: true)` inserts `\n` before appended text and large writes risk silent payload truncation, split `draft_content.json` strictly after `,` characters **outside JSON strings** at **`<= 15,000 bytes` (`~15 KB`)** per chunk (`dc_part_1.txt..dc_part_N.txt`) and verify `JSON.parse(chunks.join('\n'))` succeeds before writing.
4. **1-in-1 Turn Transfer:** Copy `draft_meta_info.json` (`Overwrite: true`), write `dc_part_1.txt` (`Overwrite: true`), then append `dc_part_2..N` via `write_file(Append: true)` **strictly 1 chunk per turn** keeping only the single next chunk in flight (`write dc_part_k` + `read dc_part_{k+1}` verbatim; never re-type or batch multiple chunks).
5. **Post-Write Audit & Sync:** Immediately read back `AppData/.../draft_content.json` via `read_file` to verify total line count === `N`, clean line-to-line continuity, closing `"fps":{"num":0,"den":1}}}`, and intact `tracks` (never dropped VO/audio/text tracks). Finally update `tm_duration` and `tm_draft_modified` in `root_meta_info.json`.
