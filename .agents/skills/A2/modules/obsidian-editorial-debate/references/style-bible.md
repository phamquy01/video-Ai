# Obsidian Editorial Debate — Dark-Luxury Visual & Audio Style Bible

Reverse-engineered production specification from `nguoi-noi-tieng-2.mp4` (`160.9s`, `9:16`, `30 fps`, quiet Keynote-grade intellectual storytelling).

---

## 1. Canvas & Backdrop Architecture

| Parameter | Standard Value | Notes |
| :--- | :--- | :--- |
| **Resolution** | `1080 × 1920` (`9:16`) | Upscaled master of `720 × 1280` reference for razor-sharp hairline geometry |
| **Frame Rate** | `30.00 fps` | Silky blur-fade entrances (`0.22–0.38s`) |
| **Canvas Base** | Matte Obsidian `#0B0D12` | Deep near-black studio slate |
| **Grid Texture** | `60 × 60 px` cells, `1px` line `rgba(255, 255, 255, 0.032)` | Subtle editorial precision grid behind all full-dark cards |
| **Volumetric Slate Orbs** | Radial blur pools `rgba(38, 64, 102, 0.34)` | Two slowly drifting soft radial lights giving depth without distracting foreground copy |

---

## 2. Color System

| Token | Hex / RGBA | Role |
| :--- | :--- | :--- |
| **Champagne Gold** | `#E5D09D` | Numbered chapter kickers (`04 — SCALE OF HARM`), italic Serif caption emphasis, giant metric digits (`$7B`, `$3.8B`), thin icon highlights, `1946` timeline origin |
| **Editorial White** | `#F4F4F2` | Bold ALL-CAPS Sans lead-in caption words, diagram labels, card headlines |
| **Coral Warning Accent** | `#E27D76 → #7E3538` | Gradient scale bar (`PHARMA`), `2025` / danger climax endpoint on timelines |
| **Dark Glass Node Fill** | `rgba(255, 255, 255, 0.045)` | Node boxes (`New policy`, `Gov't`, `Industry`), quote container, rounded topic pills (`HIV`, `Maternal health`) |
| **Glass Hairline Border** | `rgba(255, 255, 255, 0.14)` | Crisp `1px` border on inactive diagram cards/pills |
| **Active Gold Rim** | `rgba(229, 208, 157, 0.55)` | Highlight border on the active middle node (`Public comment`) or active comparison pill |
| **Muted Chrome / Metadata** | `rgba(255, 255, 255, 0.45)` | Quote source attributions, axis baselines, subtle connector rules |

---

## 3. Mixed Baseline Typography (`Montserrat` + `Georgia Serif`)

| Component | Font & Weight | Size (`1080×1920`) | Style Details |
| :--- | :--- | :---: | :--- |
| **Numbered Kicker** | `Montserrat 600`, ALL-CAPS | `22 px` | `#E5D09D`, wide `letter-spacing: 0.18em` (`04 — SCALE OF HARM`) |
| **Inline Caption — Frame** | `Montserrat 700–800`, ALL-CAPS | `42 – 44 px` | `#F4F4F2`, `letter-spacing: 0.02em`, crisp `0 4px 16px rgba(0,0,0,0.85)` |
| **Inline Caption — Emphasis** | `Georgia, serif` Italic (`400/700`) | `54 – 56 px` (`~1.30×`) | `#E5D09D`, baseline-aligned seamlessly inside the same centered line (`GIVE UP` *`$7 billion`*) |
| **Hero Metric Stat** | `Georgia, serif` Regular (`400`) | `140 – 170 px` | `#E5D09D`, tight tracking (`-0.02em`), subscript unit tag `$7` + smaller italic `B` |
| **Split Top Headline** | `Georgia, serif` Regular/Italic | `58 – 64 px` | `#F4F4F2` with italic gold keyword (*`In every way.`*, *`Don't like him — / but agree?`*) |
| **Glass Pill / Node Label** | `Montserrat 500–600` | `26 – 28 px` | Centered inside dark pill (`border-radius: 999px`) or rectangular flow node (`border-radius: 16px`) |

Notice why **`italic_serif` renders at `~1.30×` of `caps_sans`**: uppercase Montserrat fills tall cap height cleanly, whereas lowercase Georgia Italic has shorter x-height — scaling Georgia Italic to `56px` beside `42px` Montserrat gives balanced optical punch!

---

## 4. Seamless Dual-Mode Layout (`full_dark` vs `split_speaker`)

1. **`full_dark` Mode:**
   - Pure obsidian grid backdrop (`#0B0D12`), beat diagram centered vertically in `top: 28% – 60%`.
   - Mixed caption anchors cleanly at `bottom: 19.5%`.
2. **`split_speaker` Mode (Feathered Velvet Top-Fade):**
   - Lower speaker video occupies `top: 47%` to `bottom: 0` (`53%` lower frame).
   - A continuous top-down linear mask fades opaque `#0B0D12` at `top: 47%` down into `transparent` by `y ~ 66%` (`35%` of clip height), creating an invisible velvet transition with zero harsh seam!
   - Meanwhile, the numbered chapter beat + compact visual diagram shifts smoothly upward into **`top: 20% – 43%`** right above the feathered fade, and the mixed caption floats cleanly across the speaker's chest around `bottom: 19%`.

---

## 5. The 9 Minimalist Obsidian Diagram Templates

1. **`photo_stat_split`:** Rounded dark photo plate on left (`1px` glass border + micro sub-label) paired with numbered kicker, metric headline (`$7B` or `Future treatments`), and thin horizontal rule on right.
2. **`vertical_scale_bars`:** Numbered header over two crisp minimal vertical columns (`ONE DEALER` muted charcoal vs `THE INDUSTRY / PHARMA` tall coral-crimson gradient bar).
3. **`icon_pills_focus`:** Large `1.8px` gold wireframe icon (`scales`, `search`, `stethoscope`, `eye`, `courthouse`) centered cleanly above 1–2 dark pill tags (`Supplements`, `Big Pharma`) joined by subtle line rules.
4. **`editorial_statement_pills`:** Serif mixed headline (`In every way.`, `Don't like him — / but agree?`) floating over compact pill tags (`Balls` / `Strikes`), built primarily for `split_speaker` upper panels.
5. **`process_flow_nodes`:** Horizontal 3-node workflow (`New policy` — `Public comment` [active gold rim] — `Stakeholders`) connected by crisp hairlines.
6. **`horizontal_year_timeline`:** Bold gold year (`1946`) with open circle left → thin horizontal gold-to-coral line drawing left-to-right → filled coral dot & year (`2025`) on right.
7. **`dark_quote_card`:** Glass bordered rectangle containing champagne `“`, dark-to-gold italic Serif quotation, and wide-tracked uppercase attribution (`QUOTE READ ON STAGE · ATTRIBUTED TO RFK JR.`).
8. **`revolving_door_cycle`:** Dual square glass nodes (`Gov't` ← rotating gold cycle arrows → `Industry`) illustrating institutional feedback loops.
9. **`hero_metric_pills`:** Clean centered giant champagne serif figure (`$3.8B`) over `1–2` horizontal dark glass pill badges (`HIV`, `Maternal health`).

---

## 6. Refined Micro-SFX Mix Guidelines

Zero aggressive cartoon whooshes or heavy percussion. Sound feels like **Apple Keynote meets NYT Opinion**:
- **Spoken Debate:** Warm balanced dynamic mix (`mean -17 LUFS`, `peak <= -1.2 dB`).
- **Studio Pad (`obsidian_bed.wav`, optional):** Keep ultra-subtle at **`-28 dB`** (omit completely if raw multi-mic podcast room tone already carries natural presence).
- **Keynote Micro-Cues:** `silky_whoosh.wav` (`-16 dB`) on `full_dark ↔ split_speaker` shifts; `glass_tick.wav` (`-17 dB`) on pills/bars; `node_ping.wav` (`-17 dB`) on workflow nodes & timelines; `deep_pulse.wav` (`-15 dB`) under hero dollar figures (`$7B`, `$3.8B`).
