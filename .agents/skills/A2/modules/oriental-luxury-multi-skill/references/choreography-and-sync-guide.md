# Choreography & Exact Audio-Visual Sync Guide

## 1. Five-Act Multi-Skill Narrative Arc (`~90–120s`, `~2.3s` ASL)

| Act | Engine | Pacing & Purpose | Visual Moves |
| :--- | :--- | :--- | :--- |
| **Act I — Hook (`0–11s`)** | `StarMontageOpener` | `0.8–1.8s` rapid cuts; hook viewer with real subject gems + 3 iconic figures, then pivot to Host #1 | Gem suite → wrist/wearable shot → Star #1 → Star #2 (2 angles) → Star #3 (2 angles) → 3-panel Moving Triptych + Host #1 Split-Horizon → hero star close-up |
| **Act I Pivot (`11–16s`)** | `ObsidianDebateComposition` | Frame the deeper thesis ("not just expensive jewelry") | Host #2 Split-Speaker (`01`) → Moving Video Card `photo_stat_split` over rippling water & candlelight |
| **Act II — Cultural Depth (`16–36s`)** | `PodcastStackedComposition` | Poetic cultural storytelling (`2.2–2.9s` cuts) + intimate Host #3 break | Live-action Oriental architecture, bamboo, dark water, pouring tea + moving gem mist + fullscreen Host #3 (`top_shelf` text) |
| **Act III — Symbolism & Proof (`36–61s`)** | `ObsidianDebateComposition` | Structured analytical breakdown (`02`..`05`) with 2 Host anchors (#4 & #5) | Split-speaker Host #4 → `icon_pills_focus` → `editorial_statement_pills` → 3-node `process_flow_nodes` timed to exact spoken list items → Host #5 `dark_quote_card` split → reflection beat → Star Signature `photo_stat_split` |
| **Act IV — Aesthetic Masterpiece (`61–87s`)** | `LuxuryHeritageComposition` | Sensory craftsmanship climax (`Thủy Tinh Chủng`, `Bản Ngã`, `Tâm Linh`) with 2 Host anchors (#6 & #7) | `encore_hero_lockup` (floating RGBA gem over live water) → `svg_motif_outline_reveal` (3 traits + golden contour + apex reveal) → Host #6 Split-Horizon → Moving `cardVideoSrc` `archival_press_card` → Host #7 Split-Horizon → 4-quadrant DNA callouts |
| **Act V — Contrast & Bookend CTA (`87–107s`)** | `ObsidianDebateComposition` → `LuxuryHeritageComposition` | Contrast ordinary vs iconic value (`06`–`07`) + continuous Host #8 & #9 finale | Host #8 Split-Speaker → `Sức hút riêng` video card → `vertical_scale_bars` (each bar rises on exact spoken phrase!) → Continuous Host #9 Split-Horizon switching top visuals cleanly on exact breath pauses (`Câu chuyện` → `Fan cứng?` → `Bình luận`) |

---

## 2. Exact `±0.10s` Voice-to-Visual Synchronization Protocol

Never guess intermediate timestamps between host takes! Always execute this 3-step pipeline BEFORE writing storyboard timestamps:

1. **Run Automated Pause + Host Sync Analysis:**
   ```bash
   node ".agents/skills/oriental-luxury-multi-skill/scripts/sync_host_to_voice.mjs" \
     --voice "<voice.MP3>" --host "<huyk nói ok.mp4>" \
     --slice-out "<public_dir>/huyk_ok" --manifest "<scratch>/sync.json"
   ```
2. **Audit Every Spoken Phrase (`10–30s` Chunks):**
   - Split `voice.MP3` into short chunks (`chunk1`, `chunk2`, `chunk3`, `chunk4`, plus `10s` zoom-in chunks for dense list sections) and listen with `read_file`.
   - Match each spoken sentence and enumerated list item against the exact bandpass pause list (`350–3200 Hz` RMS dips `>= 0.12s`).
3. **Lock List Animations to Exact Spoken Syllables:**
   - **3-Node Flow (`process_flow_nodes`):** Never start the flow diagram during a 3-second intro clause! Give the intro clause its own `editorial_statement_pills` beat, then start `process_flow_nodes` at the exact second the first list item begins so all 3 nodes illuminate `1:1` with speech.
   - **Trait / Quadrant Callouts (`traits`, `quadrants`):** Set each `revealSec` to `(exactGlobalWordSec - actStartSec)` (`±0.10s`).
   - **Comparison Scale Bars (`vertical_scale_bars`):** Set Bar 1 `delaySec` (`~0.2s`) to the first comparative phrase (*"độ lấp lánh"*) and Bar 2 `delaySec` (`exactBar2Start - beatStart`) to the second comparative phrase (*"chất ngọc"*).
   - **Continuous Multi-Beat Host Finale (`HuyK #9`):** Place scene transitions strictly on detected breath pauses, using exact integer-frame timestamps (e.g., `71 / 30 = 2.367s`, `150 / 30 = 5.000s`) and matching `startFromSec` values so the host's lips remain continuously locked across visual top-panel switches.

---

## 3. Zero-Drift Host Lip-Sync & Remotion Clock Reset Architecture

### A. Output-Accurate Trimming (Zero Keyframe Drift)
When slicing single-take segments from a multi-take host video (`huyk nói ok.mp4`), **NEVER** place `-ss` before `-i` (fast input seek snaps to keyframes and shifts lip-sync by `40–120ms` or bleeds jump-cut frames!). Always use:
```bash
ffmpeg -i "huyk nói ok.mp4" -an \
  -vf "trim=start=<S>:end=<E>,setpts=PTS-STARTPTS,fps=30:round=near,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,format=yuv420p" \
  -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p huyk_ok_01.mp4
```
Trim `20ms` strictly inside each take's boundaries (`start + 0.02s`, `end - 0.02s`) so zero adjacent take frames ever flash at clip edges, and ensure `clipDur >= timelineSlotDur + 0.02s`.

### B. Mandatory `<Sequence from={clipStartFrame} layout="none">` Rule
In Remotion, `<OffthreadVideo startFrom={N}>` reads frame **`(nearestSequenceLocalFrame + N)`**.
If a video clip starts mid-way through an Act Sequence (e.g., at `localSec = 10.10s` = `frame 303`), rendering `<OffthreadVideo>` directly without wrapping it in `<Sequence from={303} layout="none">` causes Remotion to seek to frame `303` of a `146`-frame clip — freezing the video!
**Rule:** Always wrap EVERY mid-Sequence `<OffthreadVideo>` inside `<Sequence from={Math.max(0, Math.round(clipStartSec * fps))} layout="none">` with a unique `key`.

---

## 4. Zero-Repetition Clip Budget & Same-Subject Title Locking (v7)

- **Clip Uniqueness Rule (`<= 1` occurrence per clip):** Never reuse the same B-roll or atmospheric backdrop clip across multiple acts from start to finish. Pair `v7_douyin/` real jewelry categories (rings, earrings, Ping An Kou, necklaces, bangles, loose cabochons) with unique editorial clips so every sequence transition reveals a fresh visual angle (`39/39` unique B-roll clips in `sao-hoa-ngu-v7-reference.json`).
- **Same-Subject `titleGroups` Decoupling:** Keep subject names, kickers, and spring entrances anchored to `titleGroups` intervals while `segments` switches across multiple angles of that same celebrity/object.
- **Audit with `validate_multiskill_timeline.mjs`:** Populate `visualClips[]` and `rules.maxBrollReuse = 1` in your storyboard manifest so Check #5 enforces zero accidental non-exempt repeats before final render.
