# Cutout, SVG Motif & Press Card Guide — `luxury-motif-heritage`

This reference documents visual asset specifications and built-in procedural generators so every scene looks polished both with real photography/video and during rapid draft previews.

---

## 1. Isolated Jewelry Cutouts (`productCutoutSrc` / `goldSingleCutoutSrc`)

- **Preferred Format:** Transparent `PNG` (`>= 900 × 900` px) cropped tightly around a single piece (`goldSingleCutoutSrc` for `element_to_gold_morph` & `quadrant_trait_showcase`) or matched pair (`productCutoutSrc` for `svg_motif_outline_reveal` & `encore_hero_lockup`).
- **Studio Black JPEG/WebP Fallback:** If only dark-background studio photography (`#000000`–`#12100E`) is available without alpha channels, set `blendMode: "screen"` on the scene or cutout config and center a subtle vignette mask so the edges vanish smoothly into `#0E0D0B`.
- **Procedural Studio Fallback:** Leaving `productCutoutSrc` or `goldSingleCutoutSrc` omitted renders a photoreal-inspired metallic Champagne Gold SVG teardrop sculpture with brushed specular highlights, earring hooks, and soft contact shadow — useful for testing timing before final studio macro renders arrive.

---

## 2. Built-in Normalized SVG Motif Contours (`viewBox="0 0 400 520"`)

Set `motifPreset` in `svg_motif_outline_reveal` to any built-in iconic silhouette, or provide `customSvgPath` in the same `400 × 520` coordinate box:

| Preset (`motifPreset`) | Representative Icons / Houses | Silhouette Geometry |
| :--- | :--- | :--- |
| `"teardrop"` | Tiffany & Co. Elsa Peretti Teardrop, Boucheron Serpent Bohème drop | Open hook loop rising into an asymmetric sculpted droplet belly (`default`) |
| `"heart"` | Elsa Peretti Open Heart, Chopard Happy Hearts | Sweeping calligraphic double-lobe loop |
| `"clover_quatrefoil"` | Van Cleef & Arpels Alhambra | Symmetrical 4-petal scalloped quatrefoil with delicate beaded corner inflection |
| `"oval_link"` | Tiffany HardWear, Cartier Panthère / Santos chain link | Elongated beveled oval gauge link with inner void contour |
| `"diamond_marquise"` | Graff / Harry Winston solitaire cluster | Crisp 4-point faceted marquise pavilion + outer halo trace |
| `"serpent_drop"` | Bvlgari Serpenti / pear-cut drop | Flowing S-curve neck meeting a faceted pear-drop base |
| `"custom"` | Any bespoke hallmark, watch case, or Chinese seal | Uses `customSvgPath` (`path d="..."` normalized to `400 × 520`) |

### Placement Rules
- The SVG frame renders centered horizontally (`left: 50%`, `translateX(-50%)`) at `width: 390px`, `height: 507px` around `top: 29%`.
- In **Phase A** (`phaseSplitSec` before title transition), the `3` stacked traits occupy `left: 7%`, `top: 16%`, staying strictly clear of the drawn contour.
- In **Phase B** (around the last `2.8s` of the scene), traits fade out cleanly and the apex title (`THE TEARDROP` + *`motif`*) fades in centered at `top: 17%`, directly above the drawn SVG hook apex.

---

## 3. Natural Element Morph (`element_to_gold_morph`)

- **Canvas:** `#0A131C` top → `#070D14` floor with soft radial hydro aura centered at `Y = 47%`.
- **Stage 1 (Natural Element):** Optional `inspirationSrc` falls smoothly from `Y = 12%` to center (`Y = 48%`). When `inspirationSrc` is omitted, `<ProceduralWaterDropletAndRipples />` draws a translucent refractive cyan-white water droplet impacting a calm surface and expanding `3` concentric perspective ellipses (`rx: 95..340px`, `ry: 24..86px`).
- **Stage 2 (Metal Morph):** At `morphStartSec`, an expanding warm gold core luminance peaks while `scale` settles cleanly (`0.94 -> 1.00`), cross-fading the natural element directly into `goldSingleCutoutSrc` at identical screen coordinates while top copy transitions to `transitionLabel` (*`became gold`*).

---

## 4. Archival Magazine / Press Clipping (`archival_press_card`)

- Provide an archival magazine photograph (`cardImageSrc`, e.g., scanned Vogue/Tiffany catalog page, `4:3` or square) OR omit `cardImageSrc` to trigger `<ProceduralArchivalPressCard />`, which composes an authentic `1970s` monochrome + Tiffany-blue split spread (`cardMasthead`, `cardSubhead`, `cardHeadline`, `cardColumns`, `portraitSrc`, `productSrc`) tilted gently at `rotate(2.2deg)` with aged off-white paper texture and drop shadow.

---

## 5. Footage Framing (`split_horizon_hook` & `copyright_disclaimer_slate`)

- **Top Half (`topClip` in `split_horizon_hook`):** Keep the model's eyes and ear cleanly centered inside `Y = 45%–62%` of the upper `44.5%` frame so neither `DID YOU KNOW?` (top-left) nor `TEARDROP earrings` (bottom-left of top half) overlaps the jewelry.
- **Bottom Half (`bottomClip` in `split_horizon_hook`):** Frame host face at `objectPosition: "50% 24%"` so the giant `1974` straddling year (`Y ≈ 44.5%`) brushes right above the hair/forehead line without covering eyes.
- **Copyright Slate (`copyright_disclaimer_slate`):** Frame host cleanly in full `9:16` workbench shot (`objectPosition: "50% 35%"`) with generous headroom so the top `COPYRIGHT NOTICE` outline pill sits cleanly in the dark workshop upper wall.
