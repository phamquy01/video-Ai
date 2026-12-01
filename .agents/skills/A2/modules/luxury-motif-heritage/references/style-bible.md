# Style Bible — `luxury-motif-heritage`

This visual specification preserves the exact studio lighting, typography hierarchy, color restraint, and transition cadence of the `1974` Elsa Peretti Teardrop heritage explainer (`9:16`, `1080 × 1920`, `30 fps`).

---

## 1. Canvas & Backdrop Tokens

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `canvasNoir` | `#0E0D0B` | Primary velvet espresso-noir studio backdrop (`archival_press_card`, `svg_motif_outline_reveal`, `quadrant_trait_showcase`, `framed_era_counter`, `encore_hero_lockup`) |
| `noirSpotlight` | `radial-gradient(circle at 50% 48%, rgba(218, 195, 152, 0.085) 0%, rgba(14, 13, 11, 0) 62%)` | Warm studio tabletop vignette illuminating floating jewelry cutouts |
| `canvasHydroTop` | `#0A131C` | Midnight hydro-slate upper backdrop during `element_to_gold_morph` |
| `canvasHydroBottom` | `#070D14` | Deeper hydro floor under perspective water ripples |
| `champagneCream` | `#EDE0C4` | Giant straddling origin year (`1974`), highlighted stacked adjectives (`MINIMAL`, `THE TEARDROP`, `ELEGANT`, `THAN EVER`), portrait border frames (`6px`), hairline SVG motif contours (`1.8px`), and split-screen horizontal rule (`3px`) |
| `ivoryWhite` | `#F7F5F0` | Primary heavy condensed display lines (`TEARDROP`, `ELSA PERETTI`, `NATURE`, `REFINED`, `SIMPLE`, `FLUID`, `MORE SOUGHT-AFTER`) |
| `warmTaupe` | `#C8BCA6` | Wide-tracked small-caps kickers (`DID YOU KNOW?`, `THAT YEAR`, `50 YEARS LATER`) and secondary italic closure text |
| `slateSilver` | `#9CAAB8` | Cool muted condensed headline (`ONE SINGLE DROP`) and hydro ripple stroke highlights |
| `pillSurface` | `rgba(0, 0, 0, 0.62)` | Individual per-line rounded subtitle pill background |

---

## 2. Three-Font Editorial Pairing (Vietnamese-Safe)

Always maintain this exact three-voice hierarchy:

1. **Heavy Impact Condensed Sans (`fontDisplay`)**
   - Stack: `"Roboto Condensed", "Impact", sans-serif` (import `@fontsource/roboto-condensed/700.css` and `800.css`)
   - Weight / Case: `800`, `textTransform: "uppercase"`, `lineHeight: 0.92`, `letterSpacing: "-0.015em"`
   - Sizes: `225–240px` for straddling years (`1974`, `2024`), `64–78px` for stacked display headers (`TEARDROP`, `NATURE / MINIMAL / REFINED`, `MORE SOUGHT-AFTER / THAN EVER`).
   - Why `Roboto Condensed`: Unlike `Anton` or `Bebas Neue` which sometimes lack full Vietnamese glyph coverage or tight stacked accent positioning, `Roboto Condensed` ships dedicated `vietnamese-800` subsets and preserves tall editorial compression.

2. **Editorial Italic Serif (`fontSerif`)**
   - Stack: `"Times New Roman", Georgia, serif`
   - Style: `fontStyle: "italic"`, `fontWeight: 400`, `lineHeight: 1.05`
   - Sizes: `42–56px` paired immediately beneath or after condensed sans lines (`earrings`, `joins Tiffany & Co.`, `motif`, `of water`, `became gold`, `a striking comeback`).
   - **Critical Remotion Rule:** Always list `"Times New Roman"` ahead of `Georgia`. Chromium on Windows occasionally splits combined Vietnamese diacritics (`ê`, `ồ`, `ấ`) when falling back through Georgia italic.

3. **Tracked Sans Kicker & Reading Pill Font (`fontSans`)**
   - Stack: `"Montserrat", sans-serif` (import `@fontsource/montserrat/500.css`, `600.css`, `700.css`)
   - **Kickers:** `22–26px`, `fontWeight: 600`, `letterSpacing: "0.24em"`, `textTransform: "uppercase"`, color `warmTaupe` (`#C8BCA6`).
   - **Subtitles:** `28px`, `fontWeight: 500`, `color: "#FFFFFF"`, `lineHeight: 1.35`, rendered as **separate per-line pill spans** (`display: "inline-block"`, `backgroundColor: "rgba(0, 0, 0, 0.62)"`, `borderRadius: 10`, `padding: "4px 16px"`, `marginBottom: 6`). Splitting long sentences into 1–2 short lines with independent pill boxes reproduces the exact airy editorial captions in the reference video rather than a solid rectangle block.

---

## 3. Safe-Zone Modes (`safeZoneMode`)

| Mode | Bottom Pill Position | Copyright Top Pill Position | When to Use |
| :--- | :--- | :--- | :--- |
| `"classic_12pct"` (default clone) | `bottom: 12%` (`y ≈ 1690px`) | `top: 4.8%` | Exact 1:1 visual clone of the 1974 Teardrop reference video or clean player previews |
| `"reels_safe_22pct"` | `bottom: 22.5%` (`y ≈ 1488px`) | `top: 15%` | HuyK Viễn Chí Bảo social publishing (TikTok / Facebook Reels / YouTube Shorts) avoiding bottom caption & top notch overlays |

---

## 4. Signature Motion & Exposure Flash Curve

- **Warm Ivory-Sepia Film Exposure Flash (`WarmExposureFlash`):**
  - Duration: `0.22s` (`7 frames` at `30 fps`).
  - Envelope: rapid `2-frame` rise to `opacity: 0.72` radial ivory core (`#FFF7E6` → `#E8D4AE`), `5-frame` smooth exponential tail back to `0`.
  - Placed specifically at the start of nostalgic archival transitions: entering `framed_era_counter` (`1974 → 2024`) and `encore_hero_lockup`.
- **Jewelry Studio Levitation:**
  - Floating paired or single cutouts oscillate vertically by `Math.sin(t * 1.45) * 6px` with subtle specular sheen sweep (`0.96 -> 1.00` gentle settle on scene entrance).
- **SVG Motif Contour Draw:**
  - `strokeWidth: 2.2`, `stroke: #E8D7B4`, `strokeLinecap: "round"`, normalized `pathLength={1000}`, interpolating `strokeDashoffset` from `1000` to `0` across `3.2–4.0s` while traits appear sequentially in the left margin.
- **Chronological Year Odometer (`framed_era_counter`):**
  - Rapid non-linear ease-out interpolation from `originYear` (`1974`) to `targetYear` (`2024`) across `1.8s`, snapping cleanly to `targetYear` before revealing the kicker below (`50 YEARS LATER` / *`a striking comeback`*).
