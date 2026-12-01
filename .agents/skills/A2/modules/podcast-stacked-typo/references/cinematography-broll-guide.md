# Multi-Cam Pacing, Poetic B-Roll & Transition Guide

`chu-xep-tang-podcast.mp4` feels completely different from fast TikTok explainers because its pacing honors human breath (`50.2s` spread across just `8–10` camera/B-roll shots, average shot length `~5.0–6.2s`).

---

## 1. Camera Setup & Pacing Rules

| Shot Role | Framing | Target Hold Time | Visual Purpose |
| :--- | :--- | :---: | :--- |
| **`cam_a` (MCU Hero)** | Medium Close-Up chest-to-head; subtle off-axis `3/4` gaze toward interviewer | `4.5 – 7.5s` | Intimate emotional connection during key personal confessions; leaves dark clothing room at chest height (`lower_chest`) |
| **`cam_b` (Wide Contextual)** | Wide armchair/studio shot showing chair, frames, warm lamp glow, hand gestures | `3.5 – 6.5s` | Visual exhale at transitions, laughs, and contemplative endings; subtle `1.00 → 1.03` Ken Burns zoom keeps stillness alive |
| **`broll` (Poetic Metaphor)** | Macro textures, brushwork, calligraphy on cream paper, sunlit reading, sunset silhouettes | `3.5 – 9.0s` | Illustrates *feeling and metaphor* (`35–40%` of total video), resetting viewer attention without breaking quietness |

---

## 2. Only Two Allowed Transitions

Avoid whips, slides, zoom blurs, glitches, or flash transitions completely:

1. **Clean Hard Cut (`transitionIn: 'hard_cut'`):**
   - Used strictly between synchronized `cam_a` ↔ `cam_b` podcast angles (or when moving briskly from one painting closeup directly into white calligraphy paper to underscore contrast).
   - Anchor hard cuts softly on natural phrasing boundaries, never mid-syllable.
2. **Poetic Double-Exposure Cross-Dissolve (`transitionIn: 'cross_dissolve'`, `transitionDurationSec: 0.85 – 1.25s`):**
   - Signature transition entering and exiting emotional B-roll (e.g., transitioning out of MCU `22.7s → 23.9s` where the artist's glasses remain dimly visible behind warm sunlit grass & notebook, then dissolving back across `27.0s → 28.2s`).
   - Pair gently with `warm_swell.wav` at `-19 dB`.

---

## 3. Anti-Jump-Cut Voice Discipline

- **Preserve Breath & Laughter:** Unlike rapid tip videos that slice away every pause `> 0.2s`, **preserve `0.3 – 0.8s` natural silences, blinks, smiles, and chuckles** (for example around `28.5s–30.5s` when the speaker smiles at his own humility before starting the next sentence).
- **Let the Piano Breathe:** During `0.6–1.5s` pauses inside B-roll bridges, swell `felt_piano_bed.wav` gently from `-21 dB` up toward `-16.5 dB`, then tuck smoothly back under `-20 dB` when speech resumes.

---

## 4. Subject-Aware Framing Checklist

- When framing `cam_a`, ensure the chest/jacket area (`y: 62% – 78%`) has smooth dark or clean tone so `lower_chest` stacked white type remains effortlessly legible without obscuring the speaker's chin or gesticulating hand.
- When sourcing `broll` footage, pair **half dark-moody shots** (`bgLuminance: 'dark'`) and **`1–2` luminous cream/sky shots** (`bgLuminance: 'light'`) to showcase the signature polarity flip (`#F8F8F6` ↔ `#141412`).
