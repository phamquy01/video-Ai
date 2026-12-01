---
name: geo-map-explainer
description: >-
  Produces vertical 9:16 animated satellite-map documentary explainer videos
  (cloned from ban-do-panama.mp4) using Remotion and zero-dependency Node.js
  scripts: continuous Web Mercator fly-to camera choreography, highlighted
  country/water polygons with color morphing, glowing route arcs, red radar
  alerts, sequential queue dots, navy glassmorphism KPI/bar/line cards, and
  synchronized foley SFX. Use when the user asks to create a map explainer
  video, geopolitical/trade/macroeconomic geography short, or clone the
  ban-do-panama style.
---

# Geo-Map Explainer Skill

Build broadcast-grade `9:16` (`1080 × 1920`, `30 fps`) animated satellite-map documentary shorts with zero hard scene cuts — driven entirely by a continuous Web Mercator camera path, vector overlays, navy glassmorphism data cards, and synchronized foley audio.

## Directory Layout

- `./SKILL.md` — Main workflow runbook (this file)
- `./references/style-bible.md` — Visual tokens, colors, Montserrat typography, camera easing, 8 primitives, safe zones, and audio mix specs
- `./references/script-blueprint.md` — 6-beat documentary arc (`35–60s`), Panama breakdown, and macro gold/jewelry adaptation guide
- `./references/map-data-guide.md` — No-API-key ESRI World Imagery slippy tiles, Mercator projection math, `±180°` Pacific wrapping, and Natural Earth GeoJSON boundaries
- `./scripts/fetch_map_assets.mjs` — Pure Node.js fetcher/cacher for ESRI satellite tiles and country/local GeoJSON polygons
- `./scripts/synth_sfx_pack.mjs` — Pure Node.js 48 kHz stereo WAV foley synthesizer + optional FFmpeg multi-track mixer
- `./examples/geo-storyboard.schema.json` — JSON Schema for timed map storyboards
- `./examples/panama-reference.json` — Complete `43.8s` golden storyboard cloning `ban-do-panama.mp4`
- `./examples/remotion-template/` — Strict TypeScript Remotion `4.0` + React `19` components (`types.ts`, `GeoMapEngine.tsx`, `GlassDataCards.tsx`, `GeoExplainerComposition.tsx`)

---

## 6-Phase Production Workflow

### Phase 1 — Write the 6-Beat Documentary Script (`35–60s`)
1. Follow [Script Blueprint](./references/script-blueprint.md) to structure `110–160` spoken words (`~2.6–3.0` words/sec) across 6 beats:
   1. **Shock Number Hook** (`0–3.5s`) — Giant gold number + world-to-region fly-in.
   2. **Geographic Anchor & Scale** (`3.5–12.5s`) — Dashed distance line + territory polygon + count-up KPI card.
   3. **Global Actors & Flow** (`12.5–19.5s`) — Pacific-centered pull-back + dual country highlights + glowing curved route arc.
   4. **Hidden Mechanism & Crisis** (`19.5–26.5s`) — Micro zoom + local water/infra polygon morphing (cyan → red) + concentric radar pulse.
   5. **Escalating Data Proof** (`26.5–37.5s`) — Comparison bar chart + sequential queue dots + escalating line chart.
   6. **Systemic Punchline & Bookend** (`37.5–43.8s`) — Secondary KPI count-up + smooth pull-back revealing the region's global weight.
2. Eliminate filler greetings and ensure every spoken clause maps `1:1` to a visible camera move, polygon, arc, dot queue, or glass chart.

### Phase 2 — Prepare Voiceover & Beat Timestamps
1. Export narration as clean WAV/MP3 (`44.1 kHz` or `48 kHz`), trimming dead air `>0.2s` so information momentum never stalls.
2. Measure exact start/end seconds of every beat and numeric reveal (`0% → 6%`, `~40 → 32`, `150K → 1M → 5M`) so keyframe timestamps align tightly to spoken cues at `30 fps`.

### Phase 3 — Author the Geo-Storyboard JSON
1. Review [Style Bible](./references/style-bible.md) for color palette (`#091C3B` navy, `#FACC15` gold, `#EF4444` danger red, `#38BDF8` cyan water), `Montserrat` typography, card placement (`y: 20%–48%`), and safe zones.
2. Create `<topic>-storyboard.json` validating against [Storyboard Schema](./examples/geo-storyboard.schema.json), using [Panama Reference](./examples/panama-reference.json) as a structural baseline.
3. Keep longitudes continuous along the intended pan direction (for Pacific transitions across `±180°`, see [Map Data Guide](./references/map-data-guide.md)).

### Phase 4 — Fetch Map Assets & Synthesize Audio
1. Dry-run tile planning first to verify zoom levels, tile budget, and referenced ISO A3 country codes:
   ```bash
   node "<skill_dir>/scripts/fetch_map_assets.mjs" --storyboard "<topic>-storyboard.json" --out "<public_dir>/geo-assets" --dry-run
   ```
2. Download and cache ESRI World Imagery tiles (`tiles/{z}/{y}/{x}.jpg`) plus Natural Earth GeoJSON country polygons (`polygons.json`):
   ```bash
   node "<skill_dir>/scripts/fetch_map_assets.mjs" --storyboard "<topic>-storyboard.json" --out "<public_dir>/geo-assets"
   ```
3. Generate the 8-file 48 kHz stereo foley & tension bed pack (`sub_boom.wav`, `whoosh.wav`, `cash_chime.wav`, `soft_tick.wav`, `pop.wav`, `radar_ping.wav`, `foghorn_swell.wav`, `tension_bed.wav`):
   ```bash
   node "<skill_dir>/scripts/synth_sfx_pack.mjs" --out "<public_dir>/sfx"
   ```
4. Optionally pre-mix voiceover + ducked tension bed (`-24 dB`) + timed SFX cues with FFmpeg:
   ```bash
   node "<skill_dir>/scripts/synth_sfx_pack.mjs" --out "<public_dir>/sfx" --mix --storyboard "<topic>-storyboard.json" --voice "<voiceover.wav>" --out-mix "<public_dir>/audio_mix.wav"
   ```

### Phase 5 — Wire Remotion Composition & Render (`1080×1920 @ 30fps`)
1. Copy or import the 4 strict-TypeScript modules from [Remotion Template](./examples/remotion-template/) into `video-studio/src/geo-map/`:
   - [types.ts](./examples/remotion-template/types.ts)
   - [GeoMapEngine.tsx](./examples/remotion-template/GeoMapEngine.tsx)
   - [GlassDataCards.tsx](./examples/remotion-template/GlassDataCards.tsx)
   - [GeoExplainerComposition.tsx](./examples/remotion-template/GeoExplainerComposition.tsx)
2. Register `<Composition>` in `Root.tsx` (`width={1080}`, `height={1920}`, `fps={30}`, `durationInFrames={Math.round(meta.durationSec * 30)}`) passing `storyboard` and loaded `polygonGeoJson`.
3. Inspect key frames with `npx remotion still <CompositionId> out.png --frame=<f>` at Hook (`f=25`), Route (`f=480`), Radar/Bar (`f=860`), Line Chart (`f=1080`), and Bookend (`f=1275`) before running full render:
   ```bash
   npx remotion render <CompositionId> exports/<topic>-map-explainer.mp4 --codec=h264
   ```

### Phase 6 — QC Validation Checklist
Before delivering any rendered video, confirm every check passes:
- [ ] **Continuous Camera:** Zero hard scene cuts; every transition glides smoothly across Web Mercator space (log-space zoom + eased lon/lat).
- [ ] **Zero Missing Tiles & Clean Seam:** Every viewport frame has cached ESRI imagery and zero torn polygons across `±180°` Pacific wrapping.
- [ ] **Vietnamese Diacritics & Contrast:** All `Montserrat` labels and glass card metrics render accented Vietnamese crisply with no `TOFU` glyphs or clipped descenders.
- [ ] **Safe-Zone Compliance:** Floating glass cards stay in `y: 20%–48%`; map focal elements avoid `Top 15%`, `Right 15%`, and `Bottom 22%`.
- [ ] **Audio Clarity:** Voice leads clearly (`-16` to `-14 LUFS`), peak `max_volume <= -0.5 dB` (no clipping), tension bed ducked `-22` to `-26 dB`, and SFX cues land on exact visual frames.
