# Motif Choreography Guide — `luxury-motif-heritage`

Use this beat blueprint to pace luxury jewelry, timepiece, gem, or couture design stories (`35–90s`) using the 8-scene arc of the 1974 Teardrop clone.

---

## 1. The 8-Scene Narrative Spine

| # | Template (`type`) | Typical Duration | Visual Function | Spoken Script Pattern |
| :--- | :--- | :--- | :--- | :--- |
| `01` | `split_horizon_hook` | `5.5 – 8.5s` | 50/50 horizontal split (`3px` rule at `Y = 44.5%`): model wearing the piece on top + host on bottom; hero title (`TEARDROP / earrings`) swaps into giant **straddling origin year** (`1974`) across the divider line | Curious hook linking a viral contemporary silhouette back to its unexpected debut year (*"Did you know ... actually designed as far back as 1974?"*) |
| `02` | `archival_press_card` | `3.5 – 5.5s` | Tilted vintage magazine / maison press clipping over `#0E0D0B` + bottom reveal of founder/designer (`ELSA PERETTI / joins Tiffany & Co.`) | Historical pin: who joined or founded which maison in that exact year |
| `03` | `svg_motif_outline_reveal` | `5.5 – 8.5s` | Floating jewelry cutout + `3` left-aligned traits (`NATURE / MINIMAL / REFINED`) while a thin Champagne Gold SVG contour draws itself around the piece, concluding with apex lockup (`THE TEARDROP / motif`) | Design philosophy & aesthetic break from the era's excess |
| `04` | `element_to_gold_morph` | `4.5 – 6.5s` | Midnight Hydro-Slate backdrop: natural element (e.g., water drop) falls into concentric elliptical ripples, then shimmers directly into a single isolated gold sculpture (*`became gold`*) | Poetic inspiration metaphor turning nature into precious metal or stone |
| `05` | `quadrant_trait_showcase` | `2.8 – 4.5s` | Centered single piece surrounded by 4 staggered corner adjectives (`SIMPLE`, `ELEGANT`, `FLUID`, `GRACEFUL`) | 4 crisp rhythmic adjectives spoken on beat (`~0.55s` apart) |
| `06` | `framed_era_counter` | `3.8 – 5.0s` | Warm exposure flash → `6px` framed lifestyle photo at top → rolling year odometer (`1974 → 2024`) → tracked comeback badge (`50 YEARS LATER / a striking comeback`) | Bridging decades from archive to modern revival |
| `07` | `encore_hero_lockup` | `3.5 – 5.0s` | Warm exposure flash → stacked climax statement (`MORE SOUGHT-AFTER / THAN EVER`) → floating hero pair → subtle luxury channel signature | Emotional climax underscoring timeless desirability |
| `08` | `copyright_disclaimer_slate` | `6.0 – 12.5s` | **Music stops cleanly**; fullscreen lip-synced host at workbench; outlined pill (`COPYRIGHT NOTICE` / `THÔNG BÁO BẢN QUYỀN`) | Transparent intellectual-property notice explaining the maison owns the design and advising viewers to purchase from authorized boutiques |

---

## 2. Adapting for HuyK Viễn Chí Bảo (Vietnamese Channel Guidelines)

When adapting this template to Vietnamese voiceovers and HuyK host footage (`HuyK Viễn Chí Bảo`):

1. **Tight Hook (`split_horizon_hook`):**
   - Example kicker: `BẠN CÓ BIẾT?`
   - Hero lockup: `GIỌT LỆ VÀNG` / *`bông tai biểu tượng`* -> morphing on beat to giant Champagne Cream **`1974`** straddling the horizon line between an editorial close-up (top `44.5%`) and HuyK speaking at his jeweler desk (bottom `55.5%`).
2. **Concise Vietnamese Display Copy:**
   - Keep condensed display traits (`svg_motif_outline_reveal` & `quadrant_trait_showcase`) to **1–2 short words** per slot (`TỰ NHIÊN`, `TỐI GIẢN`, `TINH TẾ` or `ĐƠN GIẢN`, `THANH LỊCH`, `MỀM MẠI`, `KIÊU SA`) so `72px` condensed type retains sculptural negative space around the jewelry piece.
3. **Mandatory Spoken Copyright Outro (`copyright_disclaimer_slate`):**
   - Whenever HuyK showcases trademarked high-jewelry designs from Cartier, Tiffany & Co., Van Cleef & Arpels, Bvlgari, Piaget, or Hermes, close with `copyright_disclaimer_slate` (`muteBgm: true`):
     - Top pill badge: `THÔNG BÁO BẢN QUYỀN` (or `COPYRIGHT NOTICE`).
     - Spoken advisory pattern: *"Đây là những thiết kế mang tính biểu tượng đã được bảo hộ bản quyền của các thương hiệu danh tiếng thế giới. HuyK không sản xuất hay kinh doanh các sản phẩm này; quý anh chị nên tìm mua tại hệ thống cửa hàng chính hãng để đảm bảo giá trị và tránh hàng giả."*
4. **Audio-First Cutoff Rule:**
   - Do NOT let ambient music fade lazily over the legal disclaimer. `LuxuryHeritageComposition.tsx` and `synth_heritage_audio.mjs` cut `chamber_strings_bed.wav` across a `0.35s` ramp right as `copyright_disclaimer_slate` starts, giving the disclaimer unmistakable sincerity and authority.
