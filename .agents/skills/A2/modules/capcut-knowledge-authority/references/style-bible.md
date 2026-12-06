# Style Bible — `A2` CapCut Knowledge & Authority (`VIDEO A2 – CHỈ TRÁM SOURCE`)

Authoritative editing, speed, framing, B-roll, subtitle, stepped Text Hook, and thumbnail specification for **HuyK – Viễn Chí Bảo** `A2` Knowledge/Authority videos in CapCut Desktop v9.9.0.

---

## 1. Canvas, Speed & Pre-Edit Standards (`Rules 1–5`)

| Property | Standard Value | Notes |
| :--- | :--- | :--- |
| **Canvas & FPS** | `1080 × 1920` (`9:16`) @ `30.0 fps` | `canvas_config: { ratio: "original", width: 1080, height: 1920 }`, `render_index_track_mode_on: true` |
| **Opening Thumbnail** | `1 frame` (`0 .. 33,333 µs`) | Main channel (`@ Huyk kim hoàn & đá quý`) or Secondary channel (`HUYK - Mê Kim Hoàn`) |
| **Speech Trim Padding** | `~0.15s` pre / `~0.25s` post | Trim dead air, stumbles, retakes, crew talk; preserve natural breaths & exact wording |
| **Host & Voice Speed** | **`1.1x`** (`speed: 1.1`) | **`is_tone_modify: false`** (preserve natural pitch; never `> 1.1x` unless asked) |
| **B-Roll Speed & Volume** | **`1.0x`**, **`volume: 0.0`** | Muted completely; zero audio bleed |
| **Timing Clock** | Post-`1.1x` timeline | Calculate all subtitle cues, Text Hook steps, and B-roll cuts **after** `1.1x` speed-up |

---

## 2. Main Talking-Head Track (`Rule 6`)

- Continuous voice anchor (`0ms` lip-sync on every visible Host window); no aspect distortion, no heavy color grading.
- **`+10%` Zoom on Talking-Head Segments:** Starting from the `9:16` full-frame cover scale (`coverScale`), add **`+0.10` (`+10%`)**:
  - `1.00` (`100%`) -> **`1.10`** (`110%`)
  - `1.89` (`189%`) -> **`1.98–1.99`** (`198%–199%`)
- **Zero Black Bars:** `100%` of `1080 × 1920` covered at all times without cropping off the speaker's face or top of head.

---

## 3. Full-Screen Straight-Cut B-Roll (`Rule 7: CHỈ TRÁM SOURCE`)

| Invariant | Standard | Details |
| :--- | :--- | :--- |
| **Keyword & Knowledge Match (`7.1`)** | **100% Literal & Domain-Accurate** | Cut on exact spoken keyword. Discussing silver -> never show gold; discussing Hetian (`Hòa Điền`) -> never show Jadeite (`Phỉ Thúy`) unless comparing; **never show HuyK – Viễn Chí Bảo products**. Omit if uncertain. |
| **Runtime Split (`7.2`)** | **`~70%` B-Roll (`65–75%`)** / `~30%` Host | Host appears at topic transitions, start of new arguments, emphasis statements (`2–6s`), and final CTA (`<= 10s`). |
| **First `5.0` Seconds (`7.2`)** | **`100%` B-Roll** (`33,333 .. 5,033,333 µs`) | Immediately after the 1-frame thumbnail, 0% Host face for a full `5.0s`. |
| **Cut Duration (`7.2`)** | **`1.0 – 3.0s`** (`<= 3,000,000 µs`) | Longer B-roll spans must cut to another source/angle every `<= 3.0s`. |
| **Source Reuse Limit (`7.2`)** | **`<= 2` uses per source** | Never use any B-roll file `> 2` times; on 2nd use pick a distinct segment/angle and avoid consecutive placement. |
| **Presentation (`7.3`)** | **`100%` Full-Screen Straight Cut** | `cover` fit (`1080×1920`, centered, zero black borders). **Zero** PIP, collage, paper mats, borders, B-roll cutouts, arrows/circles/KPIs, `transitions`, video `animations`, or flashy SFX. Still images (if unavoidable): `100%` cover + optional `1.00 -> 1.05` subtle zoom. |
| **Source Priority (`7.4`)** | `User Folder` -> `Raw Folder` -> **`Douyin` / `Xiaohongshu`** | Ask where to save downloaded files. **Strictly forbidden:** TikTok, YouTube, Facebook, or other creators' channels. |

---

## 4. Subtitles & Stepped `Text Hook bậc thang` (`Rule 8`)

### 8.1 Mandatory Speech Subtitles (Every Sentence)
- **Font:** `UTM Bebas` (`C:/Users/<user>/AppData/Local/Microsoft/Windows/Fonts/UTM Bebas.ttf` or `UTM-Bebas.ttf`)
- **Format:** **`ALL CAPS`**, White **`#FFFFFF`**, Black stroke (`border_width: 0.10`), **`has_shadow: false`**, no background box (`background_alpha: 0.0`)
- **Size & Layout:** **`font_size: 5.0`**, **max `7–8` words per line**, centered at **`x = 0.0, y = -0.48`**
- **Terminology Check:** `HuyK`, `24K`, `S925`, `Phỉ Thúy`, `Hòa Điền`… (zero ASR typos like `"Huy CA"`, zero meaning edits)

### 8.2 Stepped `Text Hook bậc thang` (`2–3` Separate Text Tracks)
- Each stepped tier lives on its own `text` track (`flag: 0`), entering on the exact **word timestamp** of its spoken phrase and exiting together at the end of the hook clause.
- **Typography (`NEVER` `timesbi.ttf`):**
  - **Lead Tier:** `SVN-Qalisha Signature Serif.otf` (`10.0–10.5`, `#FFFFFF`), black stroke `border_width: 0.032`, `check_flag: 15`, `has_shadow: false`.
  - **Keyword Tier(s):** `DTPhudu-Black.otf` (`ALL CAPS`, `14.5–17.5`, `#FFFFFF` / `#FFE629` / `#E085D4`), black stroke `border_width: 0.032`, `check_flag: 15`, `has_shadow: false`.
  - **Local Font Fallback:** If `SVN-Qalisha Signature Serif.otf` / `DTPhudu-Black.otf` are not installed on the user's machine, fall back cleanly to `UTM Bebas.ttf` (`italic_degree: 12` for Lead, `0` for Keyword) so CapCut has zero broken fonts, and disclose the missing fonts in the report.
- **Animations (`category_id: "ruchang_fav"`):** `Thu phóng mờ`, `Chữ rõ dần`, `Trượt lên`, `Trượt vào`, `Trượt phát sáng hiện ra`, `Tiếp xúc bên trái`, `Phóng to`.

---

## 5. `1`-Frame Thumbnail & BGM Defaults

- **Main Channel (`@ Huyk kim hoàn & đá quý`):**
  - Orange sidebar frame: `E:/Ảnh THUM OK/1786595976146_1764510047233368910_1764510047233368910_a5bfb9f6d6ff6c1543386e87d43c846e-Photoroom.png`
  - HuyK PNG cutouts: `E:/Ảnh THUM OK/` (inspect z-order via `read_file` so HuyK sits cleanly beneath the orange `@ Huyk` sidebar)
- **Secondary Channel (`HUYK - Mê Kim Hoàn`):** `E:/Khung/HUYK - Mê Kim Hoàn (1).png` + `E:/Ảnh bìa Huyk/Ảnh THUMB/`
- **Default BGM Folder:** `C:\Users\dochu\Desktop\nhạc nền` (skip adding BGM if voice audio already has pre-mixed background music).
