---
name: oriental-luxury-multi-skill
description: >-
  Produces vertical 9:16 multi-skill luxury jewelry, gemstone, celebrity, and
  Oriental cultural storytelling shorts (cloned from approved Tập 03 v7
  huyk-sao-hoa-ngu-ngoc-phi-thuy.mp4) featuring a rapid 1.0–1.8s celebrity &
  gemstone dynamic video opening montage with decoupled steady titleGroups and a
  3-panel moving triptych split-horizon host pivot, seamless switching across
  moving-backdrop Obsidian Editorial Debate cards, live-action Oriental Podcast
  Stacked Typography, and Luxury Motif Heritage SVG/cutout showcases, 100%
  unique direct-subject jewelry footage (39/39 unique B-roll clips, zero
  generic nature fillers, zero burned-in Chinese text/price tags), zero
  redundant bottom subtitles, automated bandpass PCM host lip-sync correlation
  & speech-pause auditing (±0.10s visual lock), full host hair headroom, and
  zero-dependency Node.js CLI tooling. Use when the user asks to create a
  high-end celebrity jewelry explainer, cultural gemstone story, multi-skill
  HuyK luxury reel, or clone the Sao Hoa Ngữ Ngọc Phỉ Thúy style.
---

# Oriental Luxury Multi-Skill Storytelling

Produce cinema-grade vertical `9:16` (`1080 × 1920`, `30 fps`, `48 kHz`) cultural & celebrity luxury storytelling shorts that weave **4 distinct visual stages** into one cohesive `~2.2s`-ASL moving-video narrative — preserving the acclaimed `7`-Sequence **v4 multi-skill choreography** upgraded with **39/39 unique direct-subject real jewelry B-roll clips** (`<= 1` occurrence per clip), **zero redundant bottom subtitles** (1 clean visual focal point per frame), **decoupled steady `titleGroups`** across multi-angle cuts of the same person, **`hideCutout: true`** over live centerpiece backdrops, and **automated `0–14ms` host lip-sync** locked to multi-take host footage.

## Directory Layout

- `./MODULE.md` — 6-phase production workflow (this file)
- `./references/style-bible.md` — Velvet/Obsidian/Champagne Gold palette, single-focal-point no-subtitle hierarchy, full host headroom framing, `textShadow` legibility on bright/luminous backdrops, `hideCutout: true` rule, and RGBA cutout rules
- `./references/choreography-and-sync-guide.md` — 5-Act multi-skill choreography, `±0.10s` voice phrase audit protocol, `1:1` unique clip budget (`<= 1` occurrence/clip), `0ms` PCM lip-sync slicing (`trim=start:end,setpts=PTS-STARTPTS`), and Remotion `<Sequence layout="none">` clock reset rule
- `./scripts/sync_host_to_voice.mjs` — Zero-dependency Node.js CLI (uses local `ffmpeg-static`) that:
  1. Detects exact clause/sentence speech pauses (`350–3200 Hz` RMS) in `voice.MP3` for `±0.10s` visual-to-voice timing
  2. Runs bandpass PCM cross-correlation between a multi-take host video (`huyk nói ok.mp4`) and `voice.MP3` to find every lip-synced take (`corr >= 0.85`), outputs a JSON manifest, and optionally slices clean jump-cut-free `30 fps` `-an` host clips
- `./scripts/validate_multiskill_timeline.mjs` — Zero-dependency Node.js timeline auditor verifying contiguous frame coverage, zero gaps/overlaps, host clip duration safety margins, zero redundant bottom subtitles, and strict `1:1` clip uniqueness (`maxBrollReuse <= 1`)
- `./examples/sao-hoa-ngu-v7-reference.json` — Complete audited **Tập 03 v7** (`107.367s`, `3,221 frames`) reference blueprint covering all `9` lip-synced host takes, `48` moving cuts, and `39/39` unique on-topic B-roll clips (superseded earlier `sao-hoa-ngu-v4-reference.json` kept for backward compatibility)
- `./examples/remotion-template/` — Strict-TypeScript Remotion `4.0` + React `19` starter modules (`types.ts`, `StarMontageOpener.tsx`, `MultiSkillOrchestrator.tsx`, `CinematicBrollStage.tsx`) with decoupled `SubjectTitleGroup[]` support integrating with the workspace's `obsidian-debate`, `podcast-typo`, and `luxury-heritage` engines

---

## 6-Phase Production Workflow

### Phase 1 — Audit `voice.MP3` Pauses & Auto-Map Multi-Take Host Footage
1. Inspect ONLY the source files explicitly allowed by the user (e.g., `voice.MP3` + `huyk nói ok.mp4`).
2. Run the automated PCM lip-sync + speech-pause analyzer to locate **100% of genuine host speaking takes** and every breath/clause boundary before writing any code:
   ```bash
   node "<skill_dir>/scripts/sync_host_to_voice.mjs" \
     --voice "<path/to/voice.MP3>" \
     --host "<path/to/huyk nói ok.mp4>" \
     --slice-out "<public_dir>/<project>/huyk_ok" \
     --manifest "<scratch_dir>/sync_manifest.json"
   ```
3. Split `voice.MP3` into `10–30s` chunks and listen directly via `read_file` alongside the detected speech pauses so every single sentence, list item, and keyword is pinned within **`±0.10s`** (preventing the voice from ever racing ahead of illustrations or text).
4. Check if `voice.MP3` already contains mixed background music. If yes, **do NOT add a second BGM track** — layer only subtle transition micro-SFX (`-16 dB` to `-20 dB`) through `alimiter` (`max_volume <= -0.5 dB`).

### Phase 2 — Curate & Visually Inspect 100% On-Topic Real Subject Video B-Roll (v6 Standard)
1. Follow [Style Bible](./references/style-bible.md): **100% direct literal subject match** — every single clip MUST show the exact material spoken in the voiceover (real jadeite bangles, translucent Glassy *Thủy Tinh Chủng*, raw imperial green jade cutting, and master jade carving when speaking about jadeite; real gold when about gold; real silver when about silver). **ZERO off-topic luxury tropes (no diamonds on a jade script) AND ZERO generic nature fillers (no lotus flowers, waterfalls, forest leaves, or unrelated tea stock).**
2. Source authentic jewelry live-action video from Douyin (`douyin.com`), Xiaohongshu (`xiaohongshu.com`), or gemology/jewelry footage. Build a labeled multi-timestamp contact sheet (`3+` frames per video) and **visually inspect every tile via `read_file`** to ensure zero burned-in Chinese subtitles, zero platform watermarks, zero sponsor logos (`CHANEL`, `ELLE`), and zero distracting elements; crop/zoom or slice clean ranges as needed (`1080 × 1920 @ 30fps`, `-an`).
3. Keep visual-first bright luminance (`~65–75%` bright `100%`-luminance live-action B-roll & clean full-frame Host via `CinematicBrollStage.tsx`, with only `~25–35%` sparse high-contrast editorial graphic peaks).
4. When a graphic overlay scene (`encore_hero_lockup`, `svg_motif_outline_reveal`, `quadrant_trait_showcase`) already features a real centered gemstone in its live-action `backdropClips`, set `hideCutout: true` so NO synthetic PNG cutout collides on top of the real gem. Only use true RGBA flood-filled PNG cutouts (`blendMode: 'normal'`) on pure studio backgrounds.
5. Decouple subject title overlays (`TITLE_GROUPS`) from B-roll cuts (`VIDEO_SEGMENTS`) whenever cutting across multiple angles of the same person or subject so the title remains 100% stationary (zero re-bounce, zero text change).

### Phase 3 — Choreograph the 5-Act Single-Focal-Point Storyboard
Follow [Choreography and Sync Guide](./references/choreography-and-sync-guide.md):
- **Act I Opening (`0–11s`):** `StarMontageOpener` — rapid `0.8–1.8s` gemstone & celebrity video cuts, active top name pills, glowing centerpiece badge, and a `split_triptych_huyk` 3-panel moving triptych + lip-synced Host #1 pivot (**zero bottom subtitles**).
- **Act I Pivot & Act III & Act V (`ObsidianDebateComposition`):** Numbered editorial beats (`01`..`07`) backed by rotating moving `backdropClips` (`opacity 0.34–0.50` + radial vignette), moving `photoVideoSrc` cards, progressive word-glow headlines/nodes/quotes/bars, full-headroom `FeatheredSpeakerLayer` host splits, and **`captions: []`**.
- **Act II Cultural Depth (`PodcastStackedComposition`):** Live-action Oriental video + dynamic subject clips cutting every `~2.2–2.9s`, lowercase tight-tracked Hero/Micro kinetic stacked text, and fullscreen lip-synced host cut with `top_shelf` text above hair.
- **Act IV Aesthetic Showcase & Act V Continuous Bookend Finale (`LuxuryHeritageComposition`):** Moving hydro/emerald/candle `backdropClips`, `encore_hero_lockup`, progressive SVG vector contours around RGBA cutouts, moving `cardVideoSrc` archival press card, 4-quadrant DNA callouts synced to exact syllables, continuous multi-beat `split_horizon_hook` host finale, and **`subtitles: []`**.

### Phase 4 — Validate Timeline Coverage & Sync Invariants
Run the automated validator on your storyboard manifest before rendering:
```bash
node "<skill_dir>/scripts/validate_multiskill_timeline.mjs" --manifest "<path/to/storyboard.json>"
```
Verify:
- Contiguous frame coverage (`sum(sequence.dur) === totalFrames`), zero gaps or overlaps.
- Every mid-Sequence `<OffthreadVideo>` is wrapped inside `<Sequence from={clipStartFrame} layout="none">`.
- Every source clip's duration exceeds its timeline slot (`clipDur >= slotDur + 0.02s`) so zero frames freeze.
- `captions.length === 0` and `subtitles.length === 0` on all scenes that already carry focal text/graphics.

### Phase 5 — Build Master Audio, Type-Check & Visual QC Stills
1. Mix `voice_master_48k.wav` + exact cut-aligned transition micro-SFX (`-16 dB` to `-20 dB`) via FFmpeg `amix` + `alimiter=limit=0.91`.
2. Run `.\node_modules\.bin\tsc.cmd --noEmit` (`0` errors — on Windows PowerShell never call `npx` directly).
3. Render an 8–12 frame diagnostic QC contact sheet using `@remotion/renderer` (shared Chrome instance) across opening, moving backdrops, SVG/quadrant reveals, and host split-screens, and inspect visually via `read_file`.

### Phase 6 — Render Final Master MP4 & Verify
1. Export H.264 master:
   ```powershell
   .\node_modules\.bin\remotion.cmd render <CompositionId> "../exports/<output>.mp4" --codec=h264 --crf=18 --log=error
   ```
2. Verify with `ffprobe` (`1080 × 1920`, `30/1 fps`, `48000 Hz` stereo), `volumedetect` (`max_volume <= -0.5 dB`), and extract 2 spot-check frames from the final MP4 via `read_file`.
