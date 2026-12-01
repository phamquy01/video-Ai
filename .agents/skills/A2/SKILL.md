---
name: A2
description: >-
  Master vertical 9:16 video production skill suite for HuyK Viễn Chí Bảo A2
  storytelling, cultural luxury, celebrity jewelry, investigative editorial,
  geopolitical map, and reflective podcast shorts. Consolidates all 6 cloned
  video styles under ./modules/ (oriental-luxury-multi-skill,
  luxury-motif-heritage, obsidian-editorial-debate, podcast-stacked-typo,
  vox-paper-collage, geo-map-explainer) with automated bandpass PCM host
  lip-sync, ±0.10s voice-pause auditing, moving video backdrops, single-focal-
  point no-redundant-subtitle layouts, and strict-TypeScript Remotion 4.0
  templates. Use whenever the user asks to create an A2 video, clone/add a new
  style into skill A2, or apply any of the 6 cloned HuyK video styles.
---

# Skill A2 — HuyK Viễn Chí Bảo Multi-Style Video Production Suite

Consolidated production skill housing all `6` cloned vertical `9:16` (`1080 × 1920`, `30 fps`, `48 kHz`) video styles for the **A2** storytelling track. Each style lives as a self-contained module under `./modules/<module-name>/` with its own `MODULE.md`, `references/`, `scripts/`, and `examples/`.

---

## Included Modules (`./modules/`)

| # | Module | Cloned From | Best Used For | Guide |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `oriental-luxury-multi-skill` | Approved Tập 03 v7 (`huyk-sao-hoa-ngu-ngoc-phi-thuy.mp4`) | Preserved v4 7-sequence multi-skill storytelling upgraded to 100% unique direct-subject real jewelry B-roll (`39/39` zero-repeat clips), decoupled steady same-subject `titleGroups`, `hideCutout: true` over real gem centerpieces, zero bottom subtitles, and automated PCM host lip-sync | [MODULE.md](./modules/oriental-luxury-multi-skill/MODULE.md) |
| **2** | `luxury-motif-heritage` | `1974` Elsa Peretti Tiffany Teardrop earring explainer | Iconic jewelry/horology motif origins: Velvet Noir & Midnight Hydro canvases, split-horizon straddling headline, archival press video/image card, progressive SVG vector contours, water-to-metal morphs, 4-quadrant DNA, rolling year odometers | [MODULE.md](./modules/luxury-motif-heritage/MODULE.md) |
| **3** | `obsidian-editorial-debate` | `nguoi-noi-tieng-2.mp4` dark editorial debate | Structured intellectual & value breakdowns: obsidian grid + moving video backdrops, numbered Champagne Gold beats (`01 — ...`), `9` dark-glass diagram templates (metric/video cards, scale bars, 3-node flows, quote boxes, timelines), feathered full-headroom speaker splits | [MODULE.md](./modules/obsidian-editorial-debate/MODULE.md) |
| **4** | `podcast-stacked-typo` | `chu-xep-tang-podcast.mp4` | Poetic cultural reflections & intimate talking-head cuts: lowercase tight-tracked stacked kinetic typography (*chữ xếp tầng* Hero + Micro rows), live-action B-roll cross-dissolves, fullscreen `cam_a` with `top_shelf` text | [MODULE.md](./modules/podcast-stacked-typo/MODULE.md) |
| **5** | `vox-paper-collage` | `vox-bao-bill-gates.mp4` | Investigative journalism, business & macro breakdowns: archival newsprint canvas, mastheads, grayscale white-bordered cutouts, tilted red stamps, ink-axis bar charts, torn-edge clippings, full-red punch cards | [MODULE.md](./modules/vox-paper-collage/MODULE.md) |
| **6** | `geo-map-explainer` | `ban-do-panama.mp4` | Geopolitical, trade & supply-chain explainers: continuous Web Mercator satellite fly-to choreography, country/water polygon highlights, glowing route arcs, radar alerts, glassmorphism KPI cards | [MODULE.md](./modules/geo-map-explainer/MODULE.md) |

---

## Core Production Workflow (Applies to All A2 Videos)

1. **Respect Explicit Source Allowlists:** Use ONLY the exact source files requested by the user (e.g., `voice.MP3` + `huyk nói ok.mp4`); ignore all other files in the source folder.
2. **Audit Voice Phrase Timestamps (`±0.10s`) & Auto-Map Host Lip-Sync (`0–14ms`):**
   Run the bundled PCM analyzer before drafting any timeline:
   ```bash
   node ".agents/skills/A2/modules/oriental-luxury-multi-skill/scripts/sync_host_to_voice.mjs" \
     --voice "<path/to/voice.MP3>" \
     --host "<path/to/huyk nói ok.mp4>" \
     --slice-out "<public_dir>/<project>/huyk_ok" \
     --manifest "<scratch_dir>/sync_manifest.json"
   ```
   Listen to `10–30s` voice slices via `read_file` alongside the detected speech pauses so every visual cut, list node, trait, quadrant, and scale bar triggers on the exact spoken syllable.
3. **Select & Combine Modules Deliberately:** Read only the `MODULE.md` files for the modules needed by the script's tone (you do NOT need to force every module into one video).
4. **Enforce Approved A2 Quality Invariants:**
   - **Single Visual Focal Point:** Disable redundant bottom subtitles (`captions: []`, `subtitles: []`) on any scene that already displays focal headlines, diagrams, progressive word-glow cards, or stacked typography.
   - **Mature Affluent Mobile Readability (`25–44+`, High-Contrast Big Type Only):** For HuyK luxury jewelry buyer reels targeting women aged `25–44+`, **BAN** tiny `< 38px` Obsidian pills, cramped 3-box wireframe flows (`process_flow_nodes`), small multi-line `dark_quote_card` blocks, and faded/dim word-by-word text (`opacity < 0.85`). Use crisp `80–124px` `Roboto Condensed 800` `1–2` line headlines (`2–4` words/line, `100%` opacity, secondary badges `>= 44px`) synced 1:1 to spoken phrases over bright `45/55` split-screen or full-luminance B-roll.
   - **100% Direct Literal Subject Match & `1:1` Clip Uniqueness (`<= 1` occurrence per clip):** Source real live-action jewelry footage matching the spoken material (jadeite for jadeite, gold for gold, silver for silver — zero generic nature fillers like lotus/waterfalls/leaves). Visually inspect multi-frame contact sheets via `read_file` to reject Douyin/XHS burned-in Chinese text, price tags, watermarks, or sponsor logos, and maintain a strict `1:1` unique visual budget so zero B-roll or backdrop shots repeat across the timeline.
   - **Decoupled Steady Subject Titles (`titleGroups`) & Clean Gem Overlays (`hideCutout: true`):** Keep subject names/kickers stationary across multi-angle cuts of the same person, and set `hideCutout: true` with crisp `textShadow` whenever a graphic scene already has a real gemstone centered in `backdropClips`.
   - **High-Motion Visuals (`~2.0–3.2s` ASL):** Pair live-action jewelry & atmospheric video (`backdropClips`, radial vignette) and video cards (`photoVideoSrc`, `cardVideoSrc`) — zero static matte-black holds and zero off-topic stock tropes.
   - **Remotion `<OffthreadVideo>` Clock Reset:** Wrap every mid-Sequence `<OffthreadVideo>` inside `<Sequence from={clipStartFrame} layout="none">` to guarantee zero frozen frames and `0ms` lip-sync.
   - **Full Host Hair Headroom:** `FeatheredSpeakerLayer` `top: '40%'`, `objectPositionY: '54%'`, top feather ending at `26%`; `SplitHorizonHook` host `objectPosition: '50% 56%'`; Podcast `cam_a` text in `top_shelf`.
   - **Pre-Mixed Voice BGM Check:** If `voice.MP3` already contains music, mix ONLY subtle transition micro-SFX (`-16 dB` to `-20 dB`) with `alimiter` (`max_volume <= -0.5 dB`).
5. **Validate, Type-Check & Visually QC:**
   - Run `node ".agents/skills/A2/modules/oriental-luxury-multi-skill/scripts/validate_multiskill_timeline.mjs" --manifest "<storyboard.json>"`.
   - Run `.\node_modules\.bin\tsc.cmd --noEmit` (`0` errors) and inspect rendered QC stills via `read_file` before exporting the final `1080 × 1920 @ 30 fps` H.264 MP4.

---

## Adding Future Cloned Videos to `A2` (or Another Named Skill)

When the user asks to clone a new reference video or an approved finished video into **`A2`** (or another target skill name such as `A1`, `A3`, `B1`):
1. Create `.agents/skills/<TargetSkill>/modules/<style-slug>/` containing `MODULE.md` (not `SKILL.md`, so only the parent skill registers cleanly), `references/`, `scripts/`, and `examples/`.
2. Add a new row to the `Included Modules` table inside `.agents/skills/<TargetSkill>/SKILL.md` and update `AGENTS.md` + Section 10 of `quy-tac-lam-video-huyk-vien-chi-bao.md`.
