# Geo-Map Explainer — Visual & Audio Style Bible

Reverse-engineered visual specification from `ban-do-panama.mp4` (`43.8s`, `9:16`, `30 fps`, zero hard cuts).

---

## 1. Resolution, Aspect Ratio & Timeline Architecture

| Parameter | Standard Value | Notes |
| :--- | :--- | :--- |
| **Canvas Size** | `1080 × 1920` (`9:16`) | Upscaled master of `720 × 1280` reference for crisp platform delivery |
| **Frame Rate** | `30.00 fps` | Uniform across camera easing, SVG animations, and audio sync |
| **Cut Philosophy** | **0 Hard Scene Cuts** | Single continuous Mercator camera path flying/zooming across the globe |
| **Camera Hold Floor** | `0.8 – 1.5s` settle, never frozen `> 5s` | Even while reading a glass card, maintain subtle drift or active SVG motion |

---

## 2. Color System

| Token | Hex / RGBA | Usage |
| :--- | :--- | :--- |
| **Deep Ocean Blue** | `#091C3B` / `#0D2854` | Vignette shadow, map sea atmosphere, ocean base grade |
| **Glass Card Fill** | `rgba(14, 34, 68, 0.88)` | Floating KPI, comparison bar, and line chart containers |
| **Glass Card Border** | `rgba(147, 197, 253, 0.22)` | Crisp `1px` translucent hairline border (`border-radius: 20px`) |
| **Glass Backdrop** | `blur(8px)` | Separates card typography cleanly over textured satellite land/ocean |
| **Gold Highlight** | `#FACC15` / `#F5C542` | Hero numbers, trade routes, key nations (e.g., Panama, China), KPI metrics, baseline bar |
| **Gold Glow** | `0 0 18px rgba(250, 204, 21, 0.45)` | Soft glow on active gold arcs, queue dots, and hero KPI digits |
| **Danger / Crisis Red** | `#EF4444` / `#E5483B` | El Niño alert, dried lake morph, drop comparison bar, escalating auction line, wait warnings |
| **Cyan / Partner Blue** | `#38BDF8` / `#60A5FA` | Freshwater lake pre-drought state, secondary nation highlight (e.g., USA) |
| **Text White** | `#FFFFFF` | Country/ocean/lock labels and glass card titles (`text-shadow: 0 2px 8px rgba(0,0,0,0.85)`) |

### Satellite Color Grading
Apply directly on the base map tile layer so white/gold/red graphics pop at high contrast:
```css
filter: brightness(0.84) saturate(0.88) contrast(1.08);
```
Pair with a subtle radial dark-navy vignette overlay (`rgba(5, 14, 32, 0.55)` at edges) to deepen oceans without crushing landmass detail.

---

## 3. Typography (`Montserrat`)

Load `@fontsource/montserrat` weights `600`, `700`, `800`, `900` with explicit Vietnamese-safe metrics (`lineHeight: 1.2–1.35`, never crop `y`-ascenders/descenders like `Ă, Â, Đ, Ố, Ụ`).

| Element | Weight & Transform | Typical Size (`1080×1920`) | Style Details |
| :--- | :--- | :--- | :--- |
| **Hero Shock Number** | `900` Black | `110 – 130px` | Gold `#FACC15`, strong dark shadow + warm gold outer glow (`$5.000.000`) |
| **KPI Card Value** | `900` Black | `96 – 116px` | Gold `#FACC15`, centered inside glass card (`6%`, `20¢`) |
| **Glass Card Title** | `700` Bold, ALL-CAPS | `24 – 28px` | White `#FFFFFF`, `letter-spacing: 0.04em` |
| **Chart Row / Axis Label** | `700` Bold | `26 – 30px` | Left-aligned category (`Đầu năm` / `Bây giờ`), right-aligned numeric counter |
| **Map Country / Ocean Label** | `800` ExtraBold, ALL-CAPS | `26 – 34px` | White `#FFFFFF` + tight dark stroke/shadow (`MỸ`, `TRUNG QUỐC`, `THÁI BÌNH DƯƠNG`) |
| **Map Micro-Feature / Alert** | `700–800` Bold, ALL-CAPS | `22 – 28px` | Gold or Red (`HỒ GATUN`, `EL NIÑO`, `CHỜ 3 TUẦN`, `80 KM`) |

---

## 4. Camera Choreography & Easing

- **Log-Space Zoom Interpolation:** Zooming from `z=2.0` to `z=7.6` linearly in exponential zoom space feels unnatural (accelerates slowly then snaps fast at high zoom). Always interpolate scale linearly in log-zoom or inverse-scale carefully, or interpolate `zoom` smoothly with cubic ease-in-out `3t^2 - 2t^3` and project via `scale = 2^zoom` so visual zoom speed stays optically balanced.
- **Smooth Coordinate Panning:** Interpolate `(lon, lat)` between keyframes using sine/cubic ease-in-out (`0.5 - 0.5 * Math.cos(Math.PI * u)`), tracking shortest unwrapped longitude deltas when panning across the Pacific Ocean (`±180°`).

---

## 5. The 8 Visual Primitives

1. **Satellite Base + Ocean Vignette:** Slippy ESRI World Imagery tiles darkened to `#091C3B`-leaning cinematic tone.
2. **Hero Shock Number Overlay:** Centered giant gold number popping in at `00:00.2` via damped spring overshoot, fading cleanly as the camera dives into the target region.
3. **Dashed Distance Line:** Dotted straight vector (`stroke-dasharray: 10 10`, `#FACC15` / `#FDE047`) with crisp circular endpoint pins and centered unit badge (`80 KM`).
4. **Polygon Highlight + Color Morph:** Smooth GeoJSON boundary overlay with `0.28–0.38` fill opacity and `2–3px` luminous outline (`#FACC15` or `#38BDF8`), supporting timed RGB morph transitions (e.g., Lake Gatun `#38BDF8` → `#EF4444` over `2.0s` when El Niño strikes).
5. **Glowing Curved Route Arc:** Quadratic/cubic Bezier arc projected in Mercator space and drawn smoothly via animated `stroke-dashoffset` (`blur` drop-shadow glow under crisp `4px` gold core).
6. **Concentric Red Radar Pulse:** `3` staggered circular rings expanding smoothly from radius `10px → 150px` while fading opacity `0.85 → 0`, emphasizing drought/conflict/chokepoint stress.
7. **Sequential Queue Dots:** Linearly spaced ship dots (`radius 7–9px`, alternating `#FACC15` and `#FFFFFF` with soft glow) popping in `1` by `1` at `0.10–0.14s` intervals on both sides of the choke point, topped by a pulsing red status badge (`CHỜ 3 TUẦN`).
8. **3 Navy Glassmorphism Data Cards:**
   - **Count-Up KPI Card:** Animated integer/decimal interpolation (`0% → 6%`, `0¢ → 20¢`) with headline above and subline below.
   - **Comparison Bar Card:** Two horizontal pill tracks (`rgba(255,255,255,0.08)` background) filling sequentially: baseline Gold bar (`~40`) then constrained Red bar (`32`).
   - **Escalating Line Chart Card:** Progressive SVG polyline connecting milestone dots (`150K $` → `1 TRIỆU $` → `5 TRIỆU $`), finishing with an enlarged pulsing white-ringed Red climax dot.

---

## 6. Safe Zones (`1080 × 1920`)

- **Top Safe Margin (`0% – 15%`, `y: 0–288px`):** Leave free of hero titles and data cards (phone status bar / platform chrome).
- **Primary Data Card Zone (`20% – 46%`, `y: 384–883px`):** Ideal floating region for all Navy Glassmorphism Cards (`width: 82%–86%` centered), leaving the lower half visible for the map focal area!
- **Primary Map Focus Zone (`46% – 75%`, `y: 883–1440px`):** Frame key polygons, locks, queue dots, and radar pulses in this window whenever a Glass Card is active above them.
- **Right Interaction Rail (`Right 15%`, `x > 918px`) & Bottom Caption Zone (`Bottom 22%`, `y > 1498px`):** Never park essential numeric badges or map callouts inside these platform UI zones.

---

## 7. Audio & SFX Balance

| Track Layer | Target Level | Timing Rule |
| :--- | :--- | :--- |
| **Voiceover (VO)** | Peak `-3 dB` to `-1.1 dB`, Mean `-17` to `-15 LUFS` | Trim breath gaps `> 0.2s`; clean voice carries full documentary clarity |
| **Tension BGM Bed** | **`-22 dB` to `-26 dB`** below peak VO | Subtle pulsing low-end synth drone running continuously edge-to-edge |
| **Camera Dive / Pull-back** | `-12 dB` | `whoosh.wav` (and `sub_boom.wav` at `00:00.2`) synced to peak zoom velocity |
| **Country / Lake / KPI Pop** | `-14 dB` | `soft_tick.wav` / `pop.wav` synced frame-accurately to each reveal |
| **Crisis Alert** | `-13 dB` | `radar_ping.wav` aligned to radar pulse activation |
| **Money / Ship / Climax** | `-12 dB` | `cash_chime.wav` (`$5M`) and `foghorn_swell.wav` (ship queues / climax) |
