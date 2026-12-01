# Vox Paper Collage — Visual & Print-Press Style Bible

Reverse-engineered design specification from `vox-bao-bill-gates.mp4` (`56.9s`, `9:16`, `30 fps`, tactile broadsheet investigative collage).

---

## 1. Canvas & Delivery Parameters

| Token | Value | Purpose |
| :--- | :--- | :--- |
| **Resolution** | `1080 × 1920` (`9:16`) | Crisp print hairlines, serif serifs, and halftone textures |
| **Frame Rate** | `30.00 fps` | Snappy spring cutout pops & tactile sheet slides |
| **Scene Pacing** | `2.2 – 5.2s` per card | Dense visual variety every sentence while leaving time to read |

---

## 2. Print-Press Color Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Archival Newsprint Base** | `#EAE4D7` | Warm textured paper background across 90%+ of frames |
| **Newspaper Sheet Clipping** | `#F4EFE4` | Brighter detached broadsheet card inside torn-edge scenes |
| **Print Ink Black** | `#1B1917` | Deep charcoal-black typography, thin `1–2px` divider rules, bar chart axes |
| **Editorial Crimson Red** | `#C13224` | Hero circle backdrop, tilted rubber stamp, rising stock bars, pull-quote `“`, full-bleed punch cards |
| **Muted Sage-Teal** | `#507E74` | Secondary environmental/greenwashing backdrops (`KHÍ BÃI RÁC`), vintage US map base |
| **Archival Cyan Tag** | `#3B90B6` | Small archival metadata badge (`BILL GATES`, `KHÍ SINH HỌC RNG`) |
| **Inactive Subtitle Ink** | `rgba(27, 25, 23, 0.36)` | Unspoken trailing words in progressive bottom reading captions |

### Paper Surface Details
- **Center Vertical Fold Shadow:** Subtle narrow vertical shading running down `x = 50%` (`linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(27,25,23,0.06) 50%, rgba(0,0,0,0) 100%)`), mimicking a folded newspaper broadsheet.
- **Halftone Dot Clusters & Compass Crosshairs:** Faint ink dot gradients (`radial-gradient` / SVG halftone pattern) and hairline dashed compass circles (`stroke-dasharray: 4 5`) framing portraits and money cutouts.

---

## 3. Three-Voice Editorial Typography System

| Typography Voice | Font Family & Weight | Scale (`1080×1920`) | Usage |
| :--- | :--- | :---: | :--- |
| **Impact Headline (Voice 1)** | `Roboto Condensed 800`, ALL-CAPS, tracking `-0.015em`, line-height `0.94` | `104 – 140 px` | `NGƯỜI HÙNG`, `GẦN / 30 NĂM`, `CỔ PHIẾU`, `240 TRIỆU TẤN`, `GOM + CHÔN = TIỀN`, `KHÍ BÃI RÁC`, `XẢ CÀNG NHIỀU / LÃI CÀNG LỚN` |
| **Editorial Serif (Voice 2)** | `Georgia, "Times New Roman", serif` (Bold for numbers/stats; Italic for quotes) | Bold `62 – 150 px`; Italic `46 – 52 px` | `1/5`, `114 TRIỆU USD`, `29 TỶ USD`, `VnExpress`, `-91%`, `-40%`, Robert Bullard italic quote, archival numbers |
| **Metadata & Progressive Sub (Voice 3)** | `Montserrat 500–700` | Masthead `17 px`; Badges `16–20 px`; Bottom Sub `31 px` | Persistent top masthead, small axis labels, progressive reading caption at bottom `~21%` |

---

## 4. Persistent Newspaper Masthead

Pinned horizontally across the safe top area (`top: 12.2%`, `left: 6.5%`, `right: 6.5%`):
- **Top Hairline:** `2px solid #1B1917` (or `#FFFFFF` on full crimson cards)
- **Middle Bar (`padding: 8px 0`):** 3 uppercase columns (`KAIRO AI` left | `GIẢI MÃ` center | `SỐ 07` right) at `fontSize: 17px`, `letterSpacing: 0.12em`
- **Bottom Hairline:** `1px solid rgba(27, 25, 23, 0.45)`

---

## 5. The 11 Visual Scene Templates

1. **`hero_cutout_circle`:** Bold Condensed header (`NGƯỜI HÙNG`) + giant `#C13224` circle + halftone/compass accents + B&W white-bordered person cutout + bottom-left cyan archival pill (`BILL GATES` / `COP21 · PARIS 2015`).
2. **`big_stat_kinetic`:** Oversized crimson/black stat (`1/5`, `GẦN 30 NĂM`, `RÁC` burst, `29 TỶ USD` + mini portrait) inside technical compass rings.
3. **`money_stamp_stat`:** Bold Serif giant money figure (`114 TRIỆU USD`) between horizontal rules + red subhead + white-bordered dollar stack cutout + tilted **`-7deg` Crimson Ink Rubber Stamp (`5,2%`)** slamming into upper right!
4. **`vintage_map_cutout`:** Top bold Crimson headline (`SỐ 2 NƯỚC MỸ`) + subtle rectangular map cutout (`#EAE4D7` + sage landmass + crimson target state + labeled city dot `HOUSTON`) + foreground cutout truck.
5. **`editorial_bar_chart`:** Bold header (`CỔ PHIẾU ×30`, `KHÍ METHANE`) + crisp L-shaped ink axes (`2px solid #1B1917`) + animated bar growth (`#1B1917` baseline `×1` vs `#C13224` giant `×30` / `×80`).
6. **`scrapbook_collage_split`:** Top equation headline (`GOM + CHÔN = TIỀN`) + crimson square/dark ink geometric accent + staggered black-and-white cutout photo cards with hard rectangular label tags (`THU GOM`, `CHÔN LẤP`).
7. **`dual_circle_compare`:** Top headline (`CẮT GIẢM METHANE`) + two sequential B&W monument cutouts backed by Crimson semicircles/circles (`ĐỨC −91%` vs `MỸ −40%`).
8. **`torn_newspaper_clipping`:** Elevated `#F4EFE4` sheet tilted `-0.6deg` with ragged torn bottom teeth, publication header (`VnExpress`), date/section rules, bold Serif headline, B&W aerial photo, 2-column justified body text (with amber/cream highlight sweep), and source citation below (`NGUỒN: VNEXPRESS`).
9. **`full_red_punch`:** Sudden full-bleed `#C13224` crimson background inversion (inverted white masthead) delivering a stark high-impact takeaway (`XẢ CÀNG NHIỀU / LÃI CÀNG LỚN`).
10. **`editorial_quote_card`:** Giant crimson opening quotation mark (`“`) + dark-to-light progressive italic Serif quote + short crimson bar + speaker name & affiliation (`ROBERT BULLARD / Giáo sư, ĐH Texas Southern`) beside lower-right cutout portrait in crimson circle.
11. **`closing_thesis`:** Final punchy typography lockup combining black/crimson Condensed display (`HÃY XEM / TIỀN CỦA HỌ / NẰM Ở ĐÂU`) + italic Serif kicker (`trước khi tin lời họ nói`).

---

## 6. Transition, Animation & Safe-Zone Mechanics

- **`slide_wipe` Transition (`0.38s`):** Incoming broadsheet glides smoothly right-to-left (`translateX(100% → 0%)`) over the outgoing sheet while casting a dark paper shadow along its left leading edge (`box-shadow: -22px 0 42px rgba(27,25,23,0.24)`).
- **Cutout Pop & Stamp Slam:** Cutouts pop in with snappy damped scale (`0.84 → 1.0`) and `marker_swipe` / `shutter_click` SFX; rubber stamps slam down from `scale(1.45) rotate(-14deg)` → `scale(1.0) rotate(-7deg)` with `stamp_thud.wav`.
- **Bottom Progressive Reading Subtitle:** Pinned cleanly at `bottom: 20.5%` (`left: 8%`, `right: 14%`, safely above `Bottom 22%` / `Right 15%`), transitioning trailing grey ink words into solid `#1B1917` (or `#FFFFFF` on full crimson cards) synchronized to spoken cadence.

---

## 7. Audio Mix Targets

- **Voiceover:** Tight investigative pacing (`160–175 wpm`), dead air `>0.2s` cut cleanly, peak `-3 dB` to `-1.3 dB`, mean `~ -17 LUFS`.
- **Newsroom Pluck Bed (`newsroom_pluck_bed.wav`):** Marimba/pizzicato + brushed dry pulse ducked at **`-21 dB`** beneath voiceover.
- **Tactile Foley (`-14` to `-18 dB`):** `paper_slide.wav` on `slide_wipe`, `stamp_thud.wav` on stamps/crimson punch, `shutter_click.wav` on cutouts, `marker_swipe.wav` on charts, `coin_clink.wav` on dollar metrics.
