---
name: podcast-stacked-typo
description: >-
  Produces vertical 9:16 reflective podcast, interview, and editorial
  storytelling shorts (cloned from chu-xep-tang-podcast.mp4) featuring lowercase
  tight-tracked stacked kinetic typography ("chữ xếp tầng" with Hero + inline
  Micro rows, fixed-slot blur-rise reveals, and adaptive light/dark polarity),
  multi-cam A/B + poetic B-roll double-exposure cross-dissolves, and minimalist
  felt-piano audio using Remotion and zero-dependency Node.js scripts. Use when
  the user asks to create a podcast clip, interview highlight, stacked
  editorial typography video, or clone the chu-xep-tang-podcast style.
---

# Podcast Stacked Typography Skill ("Chữ Xếp Tầng")

Build warm, contemplative `9:16` (`1080 × 1920`, `30 fps`) podcast and editorial storytelling shorts that trade noisy auto-captions and harsh jump-cuts for poetic distilled text hierarchies ("chữ xếp tầng"), gentle double-exposure cross-dissolves, and minimalist felt-piano music.

## Directory Layout

- `./SKILL.md` — Main 6-phase production runbook (this file)
- `./references/style-bible.md` — Typography scale ratios (`~2.6:1`), negative tracking, adaptive light/dark polarity, fixed-slot blur-rise motion, subject zones, and felt-piano audio mix specs
- `./references/distillation-guide.md` — Distilling verbatim speech (`40–65%` reduction) into the 5 stacking patterns, 11-cluster breakdown of `chu-xep-tang-podcast.mp4`, and artisan storytelling adaptation
- `./references/cinematography-broll-guide.md` — Multi-cam A/B pacing (`4.0–9.5s/shot`), `35–40%` visual-metaphor B-roll pairing, `0.8–1.2s` double-exposure dissolves, and natural pause preservation
- `./scripts/parse_transcript_to_stacks.mjs` — Pure Node.js `.srt` → storyboard scaffolder and strict storyboard timing/density validator
- `./scripts/synth_podcast_audio.mjs` — Pure Node.js `48 kHz` stereo WAV minimalist felt-piano bed & poetic SFX synthesizer + optional FFmpeg mixer
- `./examples/podcast-storyboard.schema.json` — JSON Schema for timed multi-cam + stacked typography storyboards
- `./examples/artist-ideal-reference.json` — Complete `50.2s` golden storyboard cloning `chu-xep-tang-podcast.mp4` (`8` shots, `11` clusters)
- `./examples/remotion-template/` — Strict TypeScript Remotion `4.0` + React `19` components (`types.ts`, `PoeticFootageStage.tsx`, `StackedTypographyOverlay.tsx`, `PodcastStackedComposition.tsx`)

---

## 6-Phase Production Workflow

### Phase 1 — Select Raw Moment & Preserve Natural Rhythm (`35–70s`)
1. Follow [Cinematography & B-Roll Guide](./references/cinematography-broll-guide.md) to pick a single self-contained reflection (`35–70s`), keeping warm natural pauses (`0.3–0.8s`), sighs, and gentle laughter rather than trimming aggressively at `0.2s`.
2. Assign alternating Talking-Head angles (`cam_a` MCU portrait vs `cam_b` Wide 3/4 armchair) paired with `35–40%` poetic metaphor B-roll joined via `0.8–1.2s` cross-dissolves.

### Phase 2 — Distill Transcript into Stacked Typography Clusters
1. Follow [Distillation Guide](./references/distillation-guide.md) to distill spoken sentences by `40–65%` into emotional anchors — **never** run verbatim multi-line auto-captions.
2. Assign each phrase to one of the 5 stacking blueprints (*Sandwich 3-Tier*, *Inline-Mixed Baseline*, *Connector-Above-Hero*, *Hero-Above-Connector*, *Solo Breath Word*).

### Phase 3 — Scaffold or Author the Podcast Storyboard JSON
1. Optionally scaffold an initial storyboard JSON straight from a clean `.srt` subtitle file:
   ```bash
   node "<skill_dir>/scripts/parse_transcript_to_stacks.mjs" --from-srt "<clip.srt>" --out "<topic>-storyboard.json" --title "<Title>"
   ```
2. Refine timestamps, visual zones (`upper_sky` / `mid_focus` / `lower_chest`), `bgLuminance` (`dark` / `light`), and `hero` vs `micro` tiers against [Style Bible](./references/style-bible.md), [Schema](./examples/podcast-storyboard.schema.json), and [Artist Reference](./examples/artist-ideal-reference.json).
3. Validate timing monotonicity, overlap-free stacks, lowercase purity, and word budget:
   ```bash
   node "<skill_dir>/scripts/parse_transcript_to_stacks.mjs" --validate "<topic>-storyboard.json"
   ```

### Phase 4 — Synthesize Minimalist Felt-Piano Bed & Poetic SFX
1. Generate the 5-file `48 kHz` stereo PCM WAV pack (`felt_piano_bed.wav`, `soft_chime.wav`, `warm_swell.wav`, `air_shimmer.wav`, `page_breath.wav`):
   ```bash
   node "<skill_dir>/scripts/synth_podcast_audio.mjs" --out "<public_dir>/podcast-sfx"
   ```
2. Optionally pre-mix voiceover + ducked felt piano (`-20 dB`) + delicate dissolves/chimes via FFmpeg:
   ```bash
   node "<skill_dir>/scripts/synth_podcast_audio.mjs" --out "<public_dir>/podcast-sfx" --mix --storyboard "<topic>-storyboard.json" --voice "<voiceover.wav>" --out-mix "<public_dir>/podcast_mix.wav"
   ```

### Phase 5 — Wire Remotion Composition & Render (`1080×1920 @ 30fps`)
1. Copy or import the 4 strict-TypeScript modules from [Remotion Template](./examples/remotion-template/) into `video-studio/src/podcast-typo/`:
   - [types.ts](./examples/remotion-template/types.ts)
   - [PoeticFootageStage.tsx](./examples/remotion-template/PoeticFootageStage.tsx)
   - [StackedTypographyOverlay.tsx](./examples/remotion-template/StackedTypographyOverlay.tsx)
   - [PodcastStackedComposition.tsx](./examples/remotion-template/PodcastStackedComposition.tsx)
2. Register `<Composition>` in `Root.tsx` (`width={1080}`, `height={1920}`, `fps={30}`, `durationInFrames={Math.round(meta.durationSec * 30)}`).
3. Verify critical stills with `npx remotion still` (especially mid-word reveals, light-paper `dark_on_light` B-roll, and `0.5s` inside a `1.0s` `cross_dissolve` blend) before final render:
   ```bash
   npx remotion render <CompositionId> exports/<topic>-podcast-typo.mp4 --codec=h264
   ```

### Phase 6 — Editorial & Visual QC Checklist
Confirm all checks before exporting or publishing:
- [ ] **Lowercase & Negative Tracking:** All editorial stacks use clean lowercase (`-0.05em` Hero, compressed vertical stack) unless a proper noun intentionally requires capitalization; zero thick black outlines (`WebkitTextStroke`).
- [ ] **Fixed-Slot Stability:** When a new inline word reveals next to an earlier word on the same row, existing words stay pixel-locked with zero sideways shifting.
- [ ] **Adaptive Polarity & Zone Fit:** `dark_on_light` (`#141412`) switches on automatically for cream paper / bright sky shots; clusters avoid faces, eyes, `Right 15%`, and `Bottom 22%`.
- [ ] **Double-Exposure Cross-Dissolves:** B-roll entries/exits blend smoothly over `0.8–1.2s` rather than snappy TikTok cuts.
- [ ] **Breathing Audio Mix:** Natural pauses preserved; felt piano sits softly around `-20 dB` (no harsh percussion or clipping, `max_volume <= -1.0 dB`).
