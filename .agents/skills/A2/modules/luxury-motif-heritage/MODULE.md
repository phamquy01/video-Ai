---
name: luxury-motif-heritage
description: >-
  Produces vertical 9:16 luxury high-jewelry, horology, and iconic motif
  heritage storytelling shorts (cloned from the 1974 Elsa Peretti Tiffany
  Teardrop earring explainer) featuring Velvet Espresso-Noir and Midnight
  Hydro-Slate canvases, a 50/50 split-horizon opening with a giant Champagne
  Cream origin year straddling the rule, tilted archival magazine press cards,
  progressive SVG motif contour line-drawing around floating cutouts, natural
  element-to-gold morphs with perspective water ripples, 4-quadrant design-DNA
  callouts, rolling chronological year odometers after warm exposure flashes,
  per-line rounded subtitle pills, chamber-strings audio that stops cleanly for
  the spoken brand copyright notice slate, and zero-dependency Node.js CLI
  tooling. Use when the user asks to create a luxury jewelry history video,
  iconic design origin reel, brand heritage story, or clone the 1974 teardrop
  earring storytelling style.
---

# Luxury Motif Heritage Skill

Produce museum-grade vertical `9:16` (`1080 × 1920`, `30 fps`) luxury jewelry, timepiece, and maison motif origin stories built around dark studio showcases, three-font editorial typography, progressive SVG vector contours, poetic element-to-metal morphs, chronological year odometers, and a clean spoken copyright compliance outro.

## Directory Layout

- `./SKILL.md` — Main 6-phase production runbook (this file)
- `./references/style-bible.md` — Velvet Espresso-Noir (`#0E0D0B`) & Midnight Hydro-Slate (`#0A131C`) canvases, Champagne Cream (`#EDE0C4`) tokens, 3-font Vietnamese-safe typography, `0.22s` exposure flashes, and pill subtitle safe zones
- `./references/motif-choreography-guide.md` — Pacing across all `8` signature scenes (`35–90s`), hook-to-odometer narrative arc, and HuyK Viễn Chí Bảo Vietnamese adaptation + spoken copyright notice
- `./references/cutout-and-svg-guide.md` — Preparing isolated studio jewelry cutouts, normalized `400 × 520` SVG motif presets (`teardrop`, `heart`, `clover_quatrefoil`, `oval_link`, `diamond_marquise`, `serpent_drop`), droplet ripple geometry, and archival press card layouts
- `./scripts/scaffold_heritage_storyboard.mjs` — Zero-dependency Node.js `.srt` → 8-scene storyboard scaffolder and strict JSON validator
- `./scripts/synth_heritage_audio.mjs` — Zero-dependency Node.js `48 kHz` stereo PCM WAV luxury SFX & chamber strings synthesizer (`water_drop`, `gold_shimmer`, `exposure_flash`, `odometer_tick`, `paper_archive`, `chamber_strings_bed`) + optional FFmpeg mix stopping music before `copyright_disclaimer_slate`
- `./examples/heritage-storyboard.schema.json` — JSON Schema (`draft-2020-12`) covering all `8` discriminated scene templates
- `./examples/teardrop-1974-reference.json` — Complete `48.6s` Elsa Peretti `1974` Teardrop reference storyboard exercising all `8` templates
- `./examples/remotion-template/` — Strict-TypeScript Remotion `4.0` + React `19` modules (`types.ts`, `HeritagePrimitives.tsx`, `HeritageSceneRenderer.tsx`, `LuxuryHeritageComposition.tsx`)

---

## 6-Phase Production Workflow

### Phase 1 — Structure the Heritage Narrative (`35–90s`)
1. Follow [Motif Choreography Guide](./references/motif-choreography-guide.md) to map the voiceover across the `8` signature beats:
   - `split_horizon_hook` → `archival_press_card` → `svg_motif_outline_reveal` → `element_to_gold_morph` → `quadrant_trait_showcase` → `framed_era_counter` → `encore_hero_lockup` → `copyright_disclaimer_slate`.
2. Ensure every brand-attribution story ends cleanly on `copyright_disclaimer_slate` with `muteBgm: true` so chamber music halts before the calm spoken authenticity/boutique advisory.

### Phase 2 — Prepare Cutouts, SVG Motifs & Footage
1. Export transparent PNGs (or clean `#0E0D0B` studio shots) for paired jewelry, single isolated gold/metal pieces, model close-ups, and lip-synced host workbench clips per [Cutout and SVG Guide](./references/cutout-and-svg-guide.md).
2. Choose one of the `6` built-in normalized SVG contours (`teardrop`, `heart`, `clover_quatrefoil`, `oval_link`, `diamond_marquise`, `serpent_drop`) or pass `customSvgPath` in `svg_motif_outline_reveal`. Procedural fallback sculptures and archival spreads render cleanly even before raster assets are linked.

### Phase 3 — Scaffold & Validate the Heritage Storyboard JSON
1. Inspect [Style Bible](./references/style-bible.md), [JSON Schema](./examples/heritage-storyboard.schema.json), and [Teardrop 1974 Reference](./examples/teardrop-1974-reference.json).
2. Generate an initial scaffold from `.srt` subtitles or validate a custom storyboard JSON:
   ```bash
   node "<skill_dir>/scripts/scaffold_heritage_storyboard.mjs" --from-srt "<voice.srt>" --out "<topic>-heritage.json" --title "<Title>" --origin-year 1974 --comeback-year 2024 --motif teardrop
   node "<skill_dir>/scripts/scaffold_heritage_storyboard.mjs" --validate "<topic>-heritage.json"
   ```

### Phase 4 — Synthesize `48 kHz` Luxury Foley & Chamber Strings Bed
1. Generate all `6` stereo `48 kHz` WAV cues (`water_drop.wav`, `gold_shimmer.wav`, `exposure_flash.wav`, `odometer_tick.wav`, `paper_archive.wav`, `chamber_strings_bed.wav`):
   ```bash
   node "<skill_dir>/scripts/synth_heritage_audio.mjs" --out "<public_dir>/heritage-sfx" --bed-duration 40
   ```
2. Optionally produce a broadcast-leveled mix via FFmpeg (automatically stopping `chamber_strings_bed.wav` at the start of `copyright_disclaimer_slate` and firing scene-aligned SFX):
   ```bash
   node "<skill_dir>/scripts/synth_heritage_audio.mjs" --out "<public_dir>/heritage-sfx" --mix --storyboard "<topic>-heritage.json" --voice "<voiceover.mp3>" --out-mix "<public_dir>/heritage_mix.wav"
   ```

### Phase 5 — Wire Remotion Composition & Render (`1080×1920 @ 30fps`)
1. Copy or import the `4` strict-TypeScript modules from [Remotion Template](./examples/remotion-template/) into `video-studio/src/<project>/` (also pre-mirrored at `video-studio/src/skills/luxury-heritage/`).
2. Register `<Composition>` in `Root.tsx` (`width={1080}`, `height={1920}`, `fps={30}`, `durationInFrames={Math.round(meta.durationSec * 30)}`) with `"classic_12pct"` (`bottom: 12%`) or `"reels_safe_22pct"` (`bottom: 22.5%`) subtitle mode.
3. Inspect key stills (`split_horizon_hook` year straddle, `archival_press_card`, `svg_motif_outline_reveal`, `element_to_gold_morph`, `framed_era_counter` rolling year, `copyright_disclaimer_slate`) via `npx remotion still`, then export final H.264 MP4.

### Phase 6 — Luxury Heritage QC Checklist
Verify every item before delivery:
- [ ] **Split-Horizon Precision:** `split_horizon_hook` maintains a crisp `3px` Champagne Cream rule at `Y ≈ 44.5%`, with the giant condensed origin year straddling cleanly without clipping either the model's eyes (`top`) or host's face (`bottom`).
- [ ] **Vietnamese Font Integrity:** Heavy Condensed Sans (`Roboto Condensed 800`), Italic Serif (`"Times New Roman", Georgia, serif` with `Times New Roman` first), and `Montserrat` pill subtitles display Vietnamese diacritics cleanly with zero split glyphs.
- [ ] **Poetic Morph & Flash Continuity:** `element_to_gold_morph` aligns droplet and metal sculpture at the exact center anchor, while `0.22s` ivory-sepia exposure flashes land cleanly on `framed_era_counter` and `encore_hero_lockup` cuts.
- [ ] **Clean Disclaimer Audio Cutoff:** Chamber strings stop cleanly before `copyright_disclaimer_slate`, leaving clear voiceover and an unobstructed top pill badge (`COPYRIGHT NOTICE` / `THÔNG BÁO BẢN QUYỀN`).
