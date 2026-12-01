# Grayscale Paper-Cutout & Archival Asset Guide

The unmistakable tactile feel of `vox-bao-bill-gates.mp4` comes from treating digital photos like scissored print clippings pasted onto heavy warm broadsheet paper.

---

## 1. The Paper-Cutout Preparation Standard

When exporting real PNG cutouts (`transparent` background) for portraits, products, money stacks, trucks, or landmarks:

1. **Tonal Grade:** Convert source photos to **high-contrast warm grayscale** (`saturation: 0`, slight shadow depth boost so newsprint blacks match `#1B1917`).
2. **Signature White Trim:** Add a clean **`7–10px` off-white `#FAF8F4` border** around either a tight silhouette contour (portraits, dollar stack, garbage truck) OR a slightly tilted crisp rectangle (archival press photo cards, landmark prints).
3. **Soft Paper Elevation Shadow:** Cast a soft directional paper shadow (`drop-shadow(0 12px 24px rgba(27, 25, 23, 0.22))`) underneath so each cutout physically floats `1–2mm` above the backdrop circle/halftone layer.

---

## 2. Archival Citations & Metadata Stickers

Authentic Vox explainers build instant credibility through tiny source labels:
- **Person Cutout Sticker:** Stack 2 crisp micro bars at the lower-left edge of portraits:
  - Line 1 (`#3B90B6` solid tag, white text): `BILL GATES`
  - Line 2 (`rgba(59,144,182,0.22)` tinted strip, blue text): `COP21 · PARIS 2015`
- **Press Clipping Attribution:** Underneath any `torn_newspaper_clipping`, print a clean uppercase source note in muted ink (`NGUỒN: VNEXPRESS (THEO CNN, PROPUBLICA)`). Always cite real, verifiable articles matching your claim.
- **Public Domain / Editorial Fair Use Imagery:** Prefer Wikipedia / Wikimedia Commons press photos, Open Access museum artifacts, or licensed editorial stills — never lift watermarked stock previews.

---

## 3. Built-in Vector Fallback Illustrations

So you can preview layout, rhythm, and timing immediately BEFORE final PNG cutouts are clipped, `PaperCollagePrimitives.tsx` includes clean monochrome paper-trimmed SVG illustrations keyed by `fallbackIcon`:

| Key | Visual Subject | Ideal Template Pairing |
| :--- | :--- | :--- |
| `'portrait'` | High-contrast monochrome bust portrait silhouette | `hero_cutout_circle`, `big_stat_kinetic`, `editorial_quote_card` |
| `'cash_stack'` | Angled bundle of crisp banknote bills | `money_stamp_stat` (`114 TRIỆU USD`, `KHÍ BÃI RÁC`) |
| `'truck'` | Side-profile monochrome industrial truck | `vintage_map_cutout`, `scrapbook_collage_split` |
| `'landfill'` | High-contrast aerial heap & smokestack card | `big_stat_kinetic`, `scrapbook_collage_split` |
| `'trash_bag'` | Crinkled high-contrast black refuse bag | `big_stat_kinetic` (`RÁC`) |
| `'monument_de'` | Clean silhouette of Brandenburg Gate | `dual_circle_compare` (`ĐỨC`) |
| `'monument_us'` | Clean silhouette of Statue of Liberty | `dual_circle_compare` (`MỸ`) |

Once production PNGs are ready in `public/`, simply populate `cutoutSrc: "vox-assets/gates_cutout.png"` on the scene in JSON and the engine renders your photo with matching grayscale + paper shadow automatically!
