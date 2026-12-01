# Podcast Stacked Typography — Visual & Audio Style Bible

Reverse-engineered pixel specification from `chu-xep-tang-podcast.mp4` (`50.2s`, `9:16`, `30 fps`, quiet literary editorial atmosphere).

---

## 1. Canvas & Delivery Specs

| Property | Standard Value | Notes |
| :--- | :--- | :--- |
| **Resolution** | `1080 × 1920` (`9:16`) | Upscaled master of `720 × 1280` reference for razor-sharp lowercase kerning |
| **Frame Rate** | `30.00 fps` | Smooth `1.0s` cross-dissolves and blur-rise typography animations |
| **Editing Temperament** | Unhurried, intimate, literary | Zero flashy zooms, zero cartoon stickers, zero bright UI pill boxes |

---

## 2. Typography Tokens ("Chữ Xếp Tầng")

- **Font Family:** Geometric / Neo-Grotesque Sans with full Vietnamese tone support. Default offline stack uses `@fontsource/montserrat` (`600`, `700`, `800`); optionally override `meta.fontFamily` with `Be Vietnam Pro`, `Inter`, or `Helvetica Neue` if installed locally.
- **Case Rule:** **100% lowercase** (`textTransform: 'lowercase'`) — lowercases feel conversational, humble, poetic, and close to handwritten notes (`lý tưởng`, `mình thích`, `góc riêng`). Reserve capitals only for strict brand/proper names when unavoidable.
- **Anti-Bumper Rule:** **Zero black outline strokes (`WebkitTextStroke: 0`)** and **zero rounded background boxes**. Contrast comes strictly from adaptive color polarity + diffuse ambient text shadow.

| Tier | Weight | Size (`1080×1920`) | Letter Spacing | Line Height | Scale Ratio | Role |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`hero`** | `800` ExtraBold | `92 – 98 px` (`~94px`) | `-0.05em` | `0.88 – 0.92` | **`2.6 : 1`** | Emotional core noun/verb/phrase (`lý tưởng`, `mình thích`, `nhân vật`) |
| **`micro`** | `600` SemiBold | `34 – 38 px` (`~35px`) | `-0.025em` | `1.05` | **`1.0 : 1`** | Soft spoken connectors (`chỉ là làm việc`, `từ lúc`, `dù phải`, `đơn giản / lắm`) |

Notice the tight vertical compression (`marginTop: -6px` to `-10px` between adjacent stacked rows) so rows interlock like a graphic magazine poster rather than loose vertical subtitle lines.

---

## 3. Adaptive Light / Dark Polarity

Each storyboard shot tags `bgLuminance: 'dark' | 'light'`. When a `textStack` sets `polarity: 'auto'`, the renderer resolves contrast automatically:

| Mode | Text Fill Color | Ambient Shadow | When Used |
| :--- | :--- | :--- | :--- |
| **`light_on_dark`** | Warm Off-White `#F8F8F6` | `0 4px 22px rgba(0, 0, 0, 0.48), 0 1px 6px rgba(0, 0, 0, 0.52)` | Dark jackets, armchair rooms, shaded canvas paintings, evening shadows, forest foliage |
| **`dark_on_light`** | Deep Ink Black `#141412` | `0 2px 10px rgba(0, 0, 0, 0.14)` | Cream calligraphy paper, overcast bright skies, bright studio light backdrops |

---

## 4. Motion Physics — Fixed-Slot Blur-Rise Reveal

Never use pop/spring overshoot (`Pop` feels childish in reflective podcasts) and never dynamically insert words so existing text jumps horizontally.

1. **Fixed-Slot Layout:** Lay out ALL segments of every row from the cluster's `startSec` inside an `inline-flex` (`alignItems: 'baseline'`) container. Hidden future segments stay in DOM layout with `opacity: 0`.
2. **Word-by-Word Progression:** When `timeSec >= segment.appearSec`, animate over `0.32s` (`easeOutCubic`):
   - `opacity`: `0 → 1`
   - `translateY`: `14px → 0px`
   - `filter`: `blur(4px) → blur(0px)`
3. **Inline Baseline Pairings:** When a `micro` connector precedes or follows a `hero` word on the same row (e.g., `chỉ có` + `thế thôi` or `viết` + `đọc`), align along `baseline` with tight spacing (`gapLeftPx: 10–14px`) so tiny connectors hug big type organically.
4. **Cluster Exit:** Cross-fade the entire stack smoothly over `fadeOutSec` (`0.25–0.32s`) before the next thought enters.

---

## 5. Subject-Aware Safe Zones (`1080 × 1920`)

Every stack selects one of **3 vertical placement zones** based on what sits underneath the frame, keeping horizontal margins clear (`paddingLeft: 9%`, `paddingRight: 15%` to respect right interaction icons):

| Zone Key | Top Offset (`%` of `1920px`) | Ideal Visual Framing |
| :--- | :---: | :--- |
| **`upper_sky`** | `26% – 30%` (`~520px`) | Open overcast sky above silhouettes (`hài hoà / người thân`), upper cream paper above brush nib (`từ trẻ / đến già`), blue painted canvas (`vẽ / viết đọc / viết chữ`) |
| **`mid_focus`** | `50% – 54%` (`~1000px`) | Centered environmental B-roll where hands/book occupy lower or upper edges without centered faces |
| **`lower_chest`** | `64% – 68%` (`~1260px`) | Standard MCU or Wide `3/4` Talking-Head shots — sits squarely over the speaker's dark shirt/chest, below the chin/hands and safely above `Bottom 22%` platform captions |

---

## 6. Color Grade & Audio Balance Tokens

- **Film Look Grade on Footage:** Subtle warm nostalgic grade (`contrast: 1.04`, `saturate: 0.94`), soft edge vignette (`rgba(10, 8, 6, 0.42)` on dark scenes; omitted/softened on `bgLuminance: 'light'` scenes).
- **Audio Mix Balance:**
  - **Voiceover:** Natural, un-rushed dynamic range, peak `-3 dB` to `-1.1 dB`, mean `-17 LUFS`. Never chop out `0.3–0.8s` sighs/laughs.
  - **Minimalist Felt-Piano Bed:** Warm muted felt-piano chord cycle (`-20 dB` to `-22 dB` under speech), gently swelling to `-16.5 dB` during wordless B-roll breaks.
  - **Poetic Micro-SFX:** Soft glassy chime (`soft_chime`, `-20 dB`), dissolve pad swell (`warm_swell`, `-19 dB`), sunlight shimmer (`air_shimmer`, `-21 dB`), brush air texture (`page_breath`, `-22 dB`). Zero aggressive whooshes or cartoon boings.
