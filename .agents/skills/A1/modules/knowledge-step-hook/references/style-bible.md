# Style Bible — `A1` Knowledge & Authority (`knowledge-step-hook`)

Exact speed, framing, B-roll, stepped Text Hook (`Text Hook bậc thang`), subtitle, thumbnail, and audio rules for **HuyK – Viễn Chí Bảo** `A1` Knowledge/Authority videos in CapCut Desktop v9.9.0.

---

## 1. Canvas, Timeline & Speed Standards

| Property | Standard Value | Notes |
| :--- | :--- | :--- |
| **Canvas** | `1080 × 1920` (`9:16`) | `canvas_config: { ratio: "original", width: 1080, height: 1920 }` |
| **FPS** | `30.0 fps` | `1 frame = 33,333.33 µs` |
| **Render Order** | `render_index_track_mode_on: true` | Forces CapCut Desktop to follow track z-order strictly |
| **Thumbnail Duration** | `1 frame` (`33,333 µs`) | Opening frame at `0 .. 33,333 µs` |
| **Talking-Head Speed** | **`1.1x`** (`speed: 1.1`) | **`is_tone_modify: false`** (preserve natural voice pitch); never exceed `1.1x` unless requested |
| **B-Roll Speed & Audio** | **`1.0x`**, **`volume: 0.0`** | Completely muted; straight cuts only |
| **Timestamp Anchor** | Post-`1.1x` timeline | Always compute subtitles, stepped Text Hooks, and B-roll timestamps **after** applying `1.1x` speed |

---

## 2. Track 0 — Speech Cleanup, `+10%` Zoom & Framing

### Speech Pre-Edit (Before Visuals)
- Trim dead air, awkward pauses, hesitations, and excessive breaths; keep natural sentence cadence (**`~0.15s` before** and **`~0.25s` after** each spoken clause when cutting to subtitle bounds).
- Remove false starts, stumbles, incomplete restarts, wrong takes, and crew instructions; when a sentence is recorded multiple times, retain the cleanest full take.
- **Forbidden:** Rewriting lines, changing meaning, deleting intentional emphasis repeats, clipping first/last words, or causing audio glitches/distortion.

### Talking-Head Framing (`+10%` Zoom Rule)
- Every segment showing the speaker's face applies **`+10%` zoom** over its `9:16` CapCut canvas-fit cover scale (in CapCut Desktop, `scale = 1.0` fits any `9:16` clip at `100%` canvas cover; non-`9:16` clips require `coverScale = max(1080/(w*fit), 1920/(h*fit))` where `fit = min(1080/w, 1920/h)`):
  $$\text{talkingScale} = \text{coverScale} + 0.10$$
  - Example: `1080×1920` or `720×1280` (`coverScale = 1.00`) -> **`1.10`** (`110%`).
  - Example: `16:9` (`1920×1080`) zoomed to cover (`coverScale = 3.16`) -> **`3.26`** (`326%`).
- Must cover **`100%` of `1080 × 1920`** with **zero black bars**, balanced composition, and no clipped head/forehead.

---

## 3. Straight-Cut Knowledge B-Roll (`~70%` B-Roll / `~30%` Host)

| Rule | Target / Limit | Enforcement Detail |
| :--- | :--- | :--- |
| **B-Roll vs Host Split** | **`~70%` (`65–75%`) B-roll** / `~30%` Host | Majority visual proof; Host appears for pivots, new points, emphasis (`2–6s`), and closing CTA (up to `~10s`) |
| **First `5.0` Seconds** | **`100%` B-roll** (`33,333 µs .. 5,033,333 µs`) | Zero talking-head face during the first `5s` immediately after the 1-frame thumbnail |
| **Shot Duration** | **`1.0 – 3.0s`** (`<= 3,000,000 µs` hard max) | Split longer explanations across fresh shots or angles |
| **Source Reuse Limit** | **`<= 2` times** per source clip | If used twice, pick a distinct timestamp range/angle and never place consecutively |
| **Framing** | **`100%` full-screen cover (`1080×1920`)** | Centered, zero black borders; `volume: 0.0`; `speed: 1.0` |
| **BANNED Visual Clutter** | **Zero** PIP / collage / arrows / transitions | No PIP frames, no collage, no paper borders, no B-roll cutout, no circles/arrows/KPI overlays, no transitions, no video slide/entrance animations |
| **Still Image Fallback** | Only if unavoidable | `100%` full-screen cover (optional subtle keyframe zoom `1.00 -> 1.05` so frame isn't frozen) |

### Domain & Source Priority
1. **Literal Knowledge Match:** Show the exact jewelry type, gemstone, alloy, craft step, or comparison being spoken at that timestamp. Never show gold when discussing silver, never show Jadeite when discussing Hetian jade (except during explicit side-by-side comparison), and **never use HuyK – Viễn Chí Bảo branded products** as B-roll. If unsure, omit.
2. **Source Priority (Market-Matched):**
   1. User-supplied B-roll folder.
   2. Clean unused clips in the raw shoot folder.
   3. **TikTok Vietnam (Priority #1 for Vietnamese jewelry/wedding customs):** For topics tied to Vietnamese customs or local clasps (e.g., `kiềng cổ vàng 24K cưới`, `cô dâu trao vàng`, `kiềng chốt vặn / khuy cài`), source directly from Vietnamese creators/gold shops on TikTok Vietnam (`tikwm.com` clean non-watermarked download + visual QC sheet) so outfits and jewelry styles match Vietnamese viewers authentically.
   4. **Douyin / Xiaohongshu:** Use for jadeite, global gemstone craft, or studio macro subjects where Chinese sources excel (inspect contact sheets via `read_file` to reject/crop burned-in Chinese text or watermarks).

---

## 4. Typography — Subtitles & Stepped `Text Hook bậc thang`

### A. Mandatory Speech Subtitles (Every Sentence)
| Token | Value | Notes |
| :--- | :--- | :--- |
| **Font** | `UTM Bebas` (`UTM Bebas.ttf` / `UTM-Bebas.ttf`) | Located in `C:/Users/<user>/AppData/Local/Microsoft/Windows/Fonts/` |
| **Case & Color** | **`ALL CAPS`**, White **`#FFFFFF`** (`[1, 1, 1]`) | Spell-check terms (`HuyK`, `24K`, `S925`, `Phỉ Thúy`, `Hòa Điền`…) |
| **Stroke / Shadow** | Black `#000000` stroke (`width: 0.10`), **`has_shadow: false`** | Zero drop shadow, zero background box (`background_alpha: 0.0` / off) |
| **Size & Wrapping** | **`font_size: 5.0`**, **max `7–8` words per line** | Keep single-line clean whenever possible (`line_max_width: 0.86`) |
| **Position** | Centered at **`x = 0.0, y = -0.48`** | Consistent lower-third readable position |

### B. Stepped Text Hook (`Text Hook bậc thang`)
Placed on **2–3 separate text tracks** (one track per tier) at the opening hook (starting right after Frame 0 Thumbnail) and key emphasis phrases over B-roll:

- **Word-Timestamp Timing Rule:**
  - Tier 1 starts at the exact word timestamp of phrase 1 (`t1`).
  - Tier 2 starts at the exact word timestamp of phrase 2 (`t2 > t1`).
  - Tier 3 (if 3-tier) starts at the exact word timestamp of phrase 3 (`t3 > t2`).
  - **All tiers in the same hook end together** at `tEnd` when the clause concludes.
- **Typography Tokens (NEVER use `timesbi.ttf`):**

| Tier Role | Font File | Style & Case | Size | Color Palette | Border / Shadow |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lead / Context Line** | `SVN-Qalisha Signature Serif.otf` | Script/Italic accent | `10.0 – 10.5` | `#FFFFFF` (`[1, 1, 1]`) | Black stroke thickness `16` (**`border_width: 0.032`**, **`check_flag: 15`**), `has_shadow: false` |
| **Keyword Line(s)** | `DTPhudu-Black.otf` | Upright Bold **`ALL CAPS`** | `14.5 – 17.5` | `#FFFFFF` / `#E085D4` / `#FFE629` | Black stroke thickness `16` (**`border_width: 0.032`**, **`check_flag: 15`**), `has_shadow: false` |

- **CapCut Favorites Animations (`category_id: "ruchang_fav"`):**
  - `Thu phóng mờ`
  - `Chữ rõ dần`
  - `Trượt lên`
  - `Trượt vào`
  - `Trượt phát sáng hiện ra`
  - `Tiếp xúc bên trái`
  - `Phóng to`

---

## 5. Thumbnail `1` Frame (`0 .. 33,333 µs`) & Local Asset Paths

- **Kênh chính (`@ Huyk kim hoàn & đá quý`):**
  - Orange sidebar frame: `E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png`
  - HuyK PNG cutouts: `E:/Ảnh THUM OK/` (`t7pw4es0d9rmt0czkbcr18n64w_preview_0.png`, `ssp7ftthj5rmt0czkbhrh1n0z0_preview_0.png`, etc.)
- **Kênh phụ (`HUYK - Mê Kim Hoàn`):**
  - Blue bar overlay: `E:/Khung/HUYK - Mê Kim Hoàn (1).png`
  - Pre-shot HuyK thumb stills: `E:/Ảnh bìa Huyk/Ảnh THUMB/` & `E:/Ảnh HUYK THUMBnail/`
- **Background Music (BGM):**
  - Default folder: `C:\Users\dochu\Desktop\nhạc nền` (choose calm instrumental/cinematic bed matching knowledge tone; mix quietly beneath `1.1x` speech; zero flashy SFX).
