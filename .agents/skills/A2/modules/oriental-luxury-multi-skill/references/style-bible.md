# Style Bible — Oriental Luxury Multi-Skill

Visual design system cloned from approved **Tập 03 v7** (v4 7-sequence multi-skill architecture + 100% unique direct-subject jadeite clips, [huyk-sao-hoa-ngu-ngoc-phi-thuy.mp4](file:///D:/video%20AI/huyk-vien-chi-bao/exports/huyk-sao-hoa-ngu-ngoc-phi-thuy.mp4)).

## 1. Color & Lighting Palette

| Token | Hex / RGBA | Role |
| :--- | :--- | :--- |
| **Velvet Noir Canvas** | `#0E0D0B` | Opening montage & Luxury Heritage studio base |
| **Obsidian Canvas** | `#0B0D12` | Editorial debate grid base beneath moving backdrops |
| **Champagne Gold** | `#E5D09D` / `#EDE0C4` | Numbered kickers (`01 — ...`), horizon `3px` rule, SVG contours, gold scale bars |
| **Active Word Glow** | `#FFE6A3` / `#FFE9B0` | Progressive word-by-word illumination (`text-shadow: 0 0 26px rgba(255,224,140,0.85)`) |
| **Emerald Jade Bloom** | `rgba(123, 212, 160, 0.45)` | Subtle gem-color specular halo behind focal titles |
| **Ivory Editorial White** | `#F7F5F0` / `#F4F4F2` | Primary condensed titles & ALL-CAPS Sans |
| **Obsidian Glass Surface** | `rgba(255, 255, 255, 0.045)` | Diagram cards, quote boxes, pill badges (`border: 1.5px solid rgba(229,208,157,0.55)`) |

## 2. Vietnamese-Safe Typography Stack

1. **Display Condensed (`Roboto Condensed 800`, UPPERCASE):** Opening centerpiece badges (`86–126px`), Split-Horizon straddle words (`104–138px`), Luxury Heritage titles (`72–76px`).
2. **Editorial Serif (`"Times New Roman", Georgia, serif`, Italic & Roman):** Always list `"Times New Roman"` BEFORE `Georgia` so Chromium renders stacked Vietnamese diacritics (e.g., *ữ*, *ệ*, *ổ*, *ầ*) cleanly without glyph splitting.
3. **Clean Geometric Sans (`Montserrat 600–800`):** Numbered kickers (`22px`, `letter-spacing: 0.18em`), active star pill tabs (`16px`), Podcast stacked typography (`lowercase`, tight tracking).

## 3. Single Visual Focal Point Rule (No Redundant Subtitles)

- **Never render duplicate bottom subtitles** (`captions: []`, `subtitles: []`) on frames that already carry a centerpiece title, stacked keywords, Obsidian editorial diagram, or Luxury Heritage showcase.
- The viewer's eye locks cleanly onto **one focal visual zone** at all times:
  - Opening Montage: moving portrait/gemstone + active top pills + lower-third glowing headline.
  - Obsidian Full Stage: moving video backdrop + centered numbered glass diagram (`top: 26%..74%`).
  - Obsidian Host Split: upper diagram (`top: 10.5%..39.5%`) + lower unobstructed Host (`top: 40%..100%`).
  - Luxury Heritage Split-Horizon: upper moving visual (`0%..40%`) + straddling Champagne Cream keyword (`Y = 40%`) + lower unobstructed Host (`40%..100%`).
  - Podcast Stacked Typo: full-bleed moving Oriental video + `upper_sky` (B-roll) or `top_shelf` (Host `cam_a`) distilled stacked keywords.

## 4. Full Host Hair & Forehead Headroom Specs

| Stage Component | Framing Rule | Why |
| :--- | :--- | :--- |
| **`FeatheredSpeakerLayer` (Obsidian Split)** | `top: '40%'`, `objectPositionY: '54%'`, top black gradient ending strictly at `26%` (`0% -> 8% -> 17% -> 26% transparent`) | Keeps 100% of host's hair, forehead, and warm studio LED shelf bright and unclipped |
| **`SplitHorizonHookView` (Heritage / Opener)** | `splitRatioY: 0.38..0.41`, bottom host `objectPosition: '50% 56%'` | Centers host's face cleanly in the lower 59–62% with generous breathing room above hair |
| **`PodcastStackedComposition` (`cam_a`)** | Text stack placed in `zone: 'top_shelf'` | Keeps stacked typography above studio top shelf without touching host's hair |
| **`ObsidianBeatRenderer` (`dark_quote_card` in `split_speaker`)** | Compact `padding: '18px 26px'`, `fontSize: 31`, dark glass `rgba(11,13,18,0.72)` | Fits comfortably inside `10.5%..39.5%` with zero overlap onto host |

## 5. Moving Backdrop & Cutout Engineering

- **Moving Video Backdrops (`backdropClips`):**
  - Opacity `0.32–0.34` behind upper half of `split_speaker` scenes (usually drifting incense smoke `live_incense_smoke.mp4`).
  - Opacity `0.44–0.52` behind `full_dark` Obsidian beats and Luxury Heritage showcase scenes, topped by a dark radial vignette (`rgba(11,13,18,0.34)` center → `rgba(11,13,18,0.92)` edges) so light text maintains `> 10:1` contrast.
  - Switch backdrop clips every **`2.3s – 3.8s`** aligned to clause transitions.
- **Atmospheric Motion Synthesis on High-Res Stills (`dyn_*.mp4`):**
  - Pair `zoompan` camera travel (`z = 1.00 + 0.0024*on` to `0.0034*on` + smooth `x`/`y` glide) with `blend=all_mode=screen:all_opacity=0.14..0.28` using real live-action smoke or candlelight video so light & haze physically drift across portraits and gems at `30 fps`.
- **True RGBA Cutouts (`blendMode: 'normal'`) & `hideCutout: true` Rule:**
  - Never use `mix-blend-mode: screen` on `<Img>` elements that have CSS `transform` or `drop-shadow` (browser stacking contexts break screen blending into black squares). Flood-fill erase exterior & interior black pixels (e.g., center hole of a jade bangle) to alpha `0` in PNG.
  - Whenever an `encore_hero_lockup`, `svg_motif_outline_reveal`, or `quadrant_trait_showcase` scene already features a real live-action gemstone/jewelry video centered in `backdropClips`, set `hideCutout: true` so NO synthetic PNG cutout collides on top of the real jewelry, and add crisp dark `textShadow` + gradient scrims (`72%` left/top scrim) for high readability on bright footage.

## 6. Direct Subject QC, Anti-Repetition & Steady Same-Subject Titles (v7 Standard)

- **100% Direct Literal Subject Match:** Real jadeite for jadeite scripts, real gold for gold scripts, real silver for silver scripts. Reject off-topic diamonds and generic nature fillers (lotus, waterfalls, leaves, tea).
- **Douyin / Xiaohongshu Clean Framing:** Inspect a 3-timestamp contact sheet (`15%`, `50%`, `82%`) of every external clip via `read_file`; reject or trim/crop out any burned-in Chinese subtitles, price tags, creator overlays, or sponsor backdrops.
- **Strict `1:1` Unique Visual Budget (`<= 1` occurrence per clip):** Across ~45–50 cuts in a 107s vertical reel, curate enough distinct jewelry/subject clips so zero B-roll or backdrop shots repeat (only explicitly named celebrities may recur `>45s` later when named again).
- **Steady Same-Subject Titles (`titleGroups`):** Decouple `titleGroups` from `segments` in `StarMontageOpener` so cutting across 2+ angles of the same star keeps the title and kicker 100% still without re-bouncing.
