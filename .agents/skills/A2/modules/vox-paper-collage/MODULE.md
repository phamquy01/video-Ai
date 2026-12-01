---
name: vox-paper-collage
description: >-
  Produces vertical 9:16 Vox-style investigative newspaper collage explainer
  videos (cloned from vox-bao-bill-gates.mp4) featuring archival newsprint
  backgrounds, persistent top mastheads, grayscale white-bordered paper cutouts,
  tilted red rubber stamps, ink-axis bar charts, torn-edge newspaper clippings,
  full-red punch cards, editorial pull-quote cards, sliding paper-sheet
  transitions, progressive bottom reading subtitles, and investigative
  pizzicato BGM + paper/print foley SFX using Remotion and zero-dependency
  Node.js scripts. Use when the user asks to create a Vox-style explainer,
  newspaper collage video, investigative business/macro breakdown, or clone the
  vox-bao-bill-gates style.
---

# Vox Paper Collage Skill

Build crisp, print-inspired `9:16` (`1080 × 1920`, `30 fps`) investigative documentary explainers shaped like an animated editorial broadsheet — complete with warm newsprint grain, persistent newspaper mastheads, grayscale cutout photography, crimson ink stamps, torn-paper clippings, progressive bottom reading captions, and dry newsroom percussion.

## Directory Layout

- `./SKILL.md` — Main 6-phase workflow runbook (this file)
- `./references/style-bible.md` — Print-press color palette, 3-voice typography, persistent masthead geometry, 11 scene templates, `slide_wipe` physics, safe zones, and foley balance
- `./references/investigative-script-blueprint.md` — 7-beat "Follow The Money" documentary structure (`45–65s`), complete 14-scene `vox-bao-bill-gates.mp4` breakdown, and HuyK gold/jewelry investigative topics
- `./references/cutout-asset-guide.md` — Grayscale paper-cutout preparation (`8px` white trim, metadata labels, citation hygiene) and built-in vector fallback guide
- `./scripts/validate_vox_storyboard.mjs` — Pure Node.js storyboard structural validator and `.srt` subtitle timing synchronizer
- `./scripts/synth_vox_foley.mjs` — Pure Node.js `48 kHz` stereo PCM WAV investigative marimba/pizzicato bed & print/paper foley synthesizer + optional FFmpeg mixer
- `./examples/vox-storyboard.schema.json` — JSON Schema (`draft-2020-12`) covering all 11 collage scene templates
- `./examples/bill-gates-reference.json` — Complete `56.9s` golden storyboard cloning `vox-bao-bill-gates.mp4` (`16` chronological scene beats)
- `./examples/remotion-template/` — Strict TypeScript Remotion `4.0` + React `19` modules (`types.ts`, `PaperCollagePrimitives.tsx`, `VoxSceneRenderer.tsx`, `VoxCollageComposition.tsx`)

---

## 6-Phase Production Workflow

### Phase 1 — Write the 7-Beat Investigative Script (`45–65s`)
1. Follow [Investigative Script Blueprint](./references/investigative-script-blueprint.md) to structure `150–195` crisp spoken words (`~2.8–3.2` words/sec) across 7 beats:
   1. **Public Image** — Popular narrative or hero framing
   2. **Ironic Twist** — Unexpected fraction/fact breaking that premise
   3. **Origin Investment** — Concrete historical date + capital deployed
   4. **Scale Proof** — National market share + multiplying stock chart
   5. **Hidden Profit Mechanism** — Double-dipping revenue stream (`+ = TIỀN`)
   6. **Institutional Conflict + Print Evidence** — Methane/emissions comparison + real press clipping opposing regulation
   7. **Expert Pull Quote + Closing Thesis** — Authority quote card + *"Follow the money"* punchline
2. Eliminate greetings and filler words so every sentence reveals a concrete artifact, stat, stamp, chart, or press clipping.

### Phase 2 — Prepare Cutout Assets & Narration Timings
1. Follow [Cutout Asset Guide](./references/cutout-asset-guide.md) to prepare transparent grayscale B&W cutouts with crisp paper trim (`8px` white edge) — or prototype rapidly with the built-in stylized SVG cutouts inside `PaperCollagePrimitives.tsx`.
2. Export clean `48 kHz` narration (`160–175 wpm`, dead air `>0.2s` trimmed cleanly) and capture an `.srt` or sentence start/end map.

### Phase 3 — Author & Validate the Vox Storyboard JSON
1. Review [Style Bible](./references/style-bible.md) for the `#EAE4D7` archival newsprint palette, 3 typography voices (`Roboto Condensed`, `Georgia Serif`, `Montserrat`), persistent masthead slots, and `11` visual templates.
2. Author `<topic>-storyboard.json` conforming to [Storyboard Schema](./examples/vox-storyboard.schema.json), modeling scenes against [Bill Gates Reference](./examples/bill-gates-reference.json).
3. Optionally sync voiceover `.srt` timestamps into your scenes and validate structure & template constraints:
   ```bash
   node "<skill_dir>/scripts/validate_vox_storyboard.mjs" --sync-srt "<voiceover.srt>" --storyboard "<topic>-storyboard.json" --out "<topic>-storyboard.json"
   node "<skill_dir>/scripts/validate_vox_storyboard.mjs" --validate "<topic>-storyboard.json"
   ```

### Phase 4 — Synthesize Newsroom Pluck Bed & Tactile Foley SFX
1. Generate the 6-file `48 kHz` stereo PCM WAV pack (`newsroom_pluck_bed.wav`, `paper_slide.wav`, `stamp_thud.wav`, `shutter_click.wav`, `marker_swipe.wav`, `coin_clink.wav`):
   ```bash
   node "<skill_dir>/scripts/synth_vox_foley.mjs" --out "<public_dir>/vox-sfx"
   ```
2. Optionally pre-mix voiceover + ducked pizzicato/marimba bed (`-21 dB`) + delayed tactile paper/stamp cues via FFmpeg:
   ```bash
   node "<skill_dir>/scripts/synth_vox_foley.mjs" --out "<public_dir>/vox-sfx" --mix --storyboard "<topic>-storyboard.json" --voice "<voiceover.wav>" --out-mix "<public_dir>/vox_mix.wav"
   ```

### Phase 5 — Wire Remotion Composition & Render (`1080×1920 @ 30fps`)
1. Copy or import the 4 strict-TypeScript modules from [Remotion Template](./examples/remotion-template/) into `video-studio/src/vox-collage/`:
   - [types.ts](./examples/remotion-template/types.ts)
   - [PaperCollagePrimitives.tsx](./examples/remotion-template/PaperCollagePrimitives.tsx)
   - [VoxSceneRenderer.tsx](./examples/remotion-template/VoxSceneRenderer.tsx)
   - [VoxCollageComposition.tsx](./examples/remotion-template/VoxCollageComposition.tsx)
2. Register `<Composition>` in `Root.tsx` (`width={1080}`, `height={1920}`, `fps={30}`, `durationInFrames={Math.round(meta.durationSec * 30)}`).
3. Verify critical stills with `npx remotion still` (cutout circle hero, `slide_wipe` edge shadow mid-transition, torn `VnExpress` clipping, full-red punch card, and italic pull-quote card) before rendering H.264 High MP4:
   ```bash
   npx remotion render <CompositionId> exports/<topic>-vox-collage.mp4 --codec=h264
   ```

### Phase 6 — Print & Editorial QC Checklist
Verify all points before delivery:
- [ ] **Masthead Continuity:** Double-rule editorial header (`left | center | right`) remains pinned cleanly below `Top 12–15%` and inverts cleanly to crisp white on crimson full-red cards.
- [ ] **3-Voice Typography Discipline:** Condensed ALL-CAPS for headlines, Editorial Serif for financial figures/clippings/quotes, light Sans for subtitles — Vietnamese diacritics crisp with zero clipping.
- [ ] **Cutout & Torn-Paper Craft:** B&W cutouts carry clean white borders + subtle ambient shadow; torn-bottom clippings show crisp zig-zag drop-shadows.
- [ ] **Tactile Sheet Transitions:** `slide_wipe` entries glide horizontally right-to-left with realistic cast shadow along the leading paper fold.
- [ ] **Safe Zones & Readability:** Progressive bottom subtitles remain centered inside `bottom: 20%–23%` (`left: 8%`, `right: 14%`), clear of TikTok/Reels overlays; audio peak `<= -1.0 dB` with newsroom bed ducked `-21 dB`.
