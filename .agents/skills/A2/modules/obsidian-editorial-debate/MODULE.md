---
name: obsidian-editorial-debate
description: >-
  Produces vertical 9:16 dark-luxury obsidian editorial debate, interview, and
  intellectual breakdown videos (cloned from nguoi-noi-tieng-2.mp4) featuring an
  obsidian grid canvas with drifting slate orbs, seamless full-dark to feathered
  split-screen speaker transitions, sequential Champagne Gold numbered beat
  headers (01 — ...), 9 minimalist dark-glass diagram templates (metric cards,
  scale bars, 3-node flows, year timelines, revolving-door cycles, quote boxes),
  mixed ALL-CAPS Sans + Italic Gold Serif kinetic captions, and refined micro-SFX
  using Remotion and zero-dependency Node.js scripts. Use when the user asks to
  create a dark editorial debate clip, luxury minimalist infographic interview,
  Apple-Keynote style talking-head explainer, or clone the nguoi-noi-tieng-2
  style.
---

# Obsidian Editorial Debate Skill

Build sleek, high-IQ vertical `9:16` (`1080 × 1920`, `30 fps`) debate, interview, and authority commentary explainers on a matte obsidian grid canvas — alternating effortlessly between feathered split-screen speaker footage and luminous Champagne Gold editorial diagrams with signature mixed Sans + Italic Serif captions.

## Directory Layout

- `./SKILL.md` — Main 6-phase production runbook (this file)
- `./references/style-bible.md` — Obsidian grid canvas (`#0B0D12`), Champagne Gold (`#E5D09D`) palette, mixed baseline typography (`Montserrat` + `Georgia Serif`), feathered split-screen mask, 9 diagram templates, and Keynote micro-SFX tokens
- `./references/debate-beats-guide.md` — Numbered beat segmentation (`01`, `02`, `03`…), alternating split-vs-dark rhythm, `2–5` word caption formulas, and HuyK Viễn Chí Bảo debate/Q&A adaptation
- `./references/icon-and-footage-guide.md` — Thin `1.8px` monochrome/gold SVG icon library (`11` icons), speaker lower-53% framing rules, and dark-glass thumbnail styling
- `./scripts/parse_debate_beats.mjs` — Pure Node.js `.srt` → mixed-caption & numbered beat scaffolder and strict storyboard validator
- `./scripts/synth_obsidian_sfx.mjs` — Pure Node.js `48 kHz` stereo PCM WAV Apple-Keynote micro-SFX synthesizer (`silky_whoosh`, `glass_tick`, `node_ping`, `deep_pulse`, `obsidian_bed`) + optional FFmpeg mixer
- `./examples/obsidian-storyboard.schema.json` — JSON Schema (`draft-2020-12`) covering all `9` dark-glass diagram templates
- `./examples/pharma-debate-reference.json` — Complete `48.0s` master storyboard cloning `nguoi-noi-tieng-2.mp4` across `11` numbered beats exercising all `9` templates
- `./examples/remotion-template/` — Strict TypeScript Remotion `4.0` + React `19` modules (`types.ts`, `ObsidianPrimitives.tsx`, `ObsidianBeatRenderer.tsx`, `ObsidianDebateComposition.tsx`)

---

## 6-Phase Production Workflow

### Phase 1 — Segment Debate / Interview into Numbered Visual Beats (`45–180s`)
1. Follow [Debate Beats Guide](./references/debate-beats-guide.md) to divide raw dialogue or solo argumentation into sequential numbered chapters (`01`, `02`, `03`… holding `3.5–6.5s` per beat).
2. Alternate `~45%` feathered split-screen speaker reaction shots (`split_speaker`) with `~55%` full-dark diagram proof scenes (`full_dark`) every `1–2` beats to sustain focus without visual clutter.

### Phase 2 — Craft Mixed-Font Captions & Prepare Visuals
1. Compress each spoken clause into a crisp `2–5` word rhythmic caption combining bold ALL-CAPS White Sans lead-in words (`caps_sans`) with Italic Champagne Gold Serif emphasis (`italic_serif`) — never overflow multi-line boxy subtitles.
2. Pair thin line icons or rounded dark-glass thumbnail plates following [Icon & Footage Guide](./references/icon-and-footage-guide.md), keeping speaker eyes centered cleanly inside `y: 62%–68%` so the top vignette never obscures faces.

### Phase 3 — Scaffold & Validate the Obsidian Storyboard JSON
1. Review [Style Bible](./references/style-bible.md), [Schema](./examples/obsidian-storyboard.schema.json), and [Pharma Debate Reference](./examples/pharma-debate-reference.json).
2. Optionally scaffold an initial storyboard directly from `.srt` subtitles or validate a hand-authored JSON:
   ```bash
   node "<skill_dir>/scripts/parse_debate_beats.mjs" --from-srt "<debate.srt>" --out "<topic>-storyboard.json" --title "<Title>"
   node "<skill_dir>/scripts/parse_debate_beats.mjs" --validate "<topic>-storyboard.json"
   ```

### Phase 4 — Synthesize Apple-Keynote Micro-SFX Pack
1. Generate the 5-file `48 kHz` stereo PCM WAV pack (`silky_whoosh.wav`, `glass_tick.wav`, `node_ping.wav`, `deep_pulse.wav`, `obsidian_bed.wav`):
   ```bash
   node "<skill_dir>/scripts/synth_obsidian_sfx.mjs" --out "<public_dir>/obsidian-sfx"
   ```
2. Optionally pre-mix voiceover/dialogue + ultra-low pad (`-28 dB`) + subtle Keynote cues via FFmpeg:
   ```bash
   node "<skill_dir>/scripts/synth_obsidian_sfx.mjs" --out "<public_dir>/obsidian-sfx" --mix --storyboard "<topic>-storyboard.json" --voice "<voiceover.wav>" --out-mix "<public_dir>/obsidian_mix.wav"
   ```

### Phase 5 — Wire Remotion Composition & Render (`1080×1920 @ 30fps`)
1. Copy or import the 4 strict-TypeScript modules from [Remotion Template](./examples/remotion-template/) into `video-studio/src/obsidian-debate/`:
   - [types.ts](./examples/remotion-template/types.ts)
   - [ObsidianPrimitives.tsx](./examples/remotion-template/ObsidianPrimitives.tsx)
   - [ObsidianBeatRenderer.tsx](./examples/remotion-template/ObsidianBeatRenderer.tsx)
   - [ObsidianDebateComposition.tsx](./examples/remotion-template/ObsidianDebateComposition.tsx)
2. Register `<Composition>` in `Root.tsx` (`width={1080}`, `height={1920}`, `fps={30}`, `durationInFrames={Math.round(meta.durationSec * 30)}`).
3. Verify critical stills with `npx remotion still` (feathered split-screen speaker blend, `$7B` photo card, scale comparison bars, 3-node workflow, `1946–2025` timeline, and revolving-door cycle) before rendering H.264 High MP4:
   ```bash
   npx remotion render <CompositionId> exports/<topic>-obsidian-debate.mp4 --codec=h264
   ```

### Phase 6 — Dark Editorial QC Checklist
Confirm every item before finalizing:
- [ ] **Feathered Split Seam:** Lower speaker video melts upward into `#0B0D12` across a smooth velvet gradient with zero hard horizontal dividing lines or clipped foreheads.
- [ ] **Mixed Baseline Alignment:** ALL-CAPS White Sans (`~42px`) and Italic Champagne Gold Serif (`~56px`) align organically on the same baseline at `bottom: 18.5%–21.5%`, never wrapping awkwardly past 2 short lines.
- [ ] **Numbered Continuity:** Chapter kickers (`01 — ...`, `02 — ...`) progress consistently without overlap and respect `Top 15%` / `Right 15%` safe margins.
- [ ] **9-Template Restraint:** Diagrams rely solely on hairline geometry, muted glass pills, and controlled gold/coral accents — zero saturated neon colors or cartoony pop animations.
- [ ] **Refined Audio Mix:** Spoken debate leads clearly with restrained Keynote micro-SFX (`max_volume <= -1.0 dB`; optional studio pad muted softly around `-28 dB`).
