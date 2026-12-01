# Line-Art Icon Grammar, Speaker Framing & Photo Cards

The signature luxury restraint of `nguoi-noi-tieng-2.mp4` depends on ultra-clean `1.8px` geometric line-art and disciplined framing inside the lower `53%` feathered speaker pane.

---

## 1. Built-In Thin-Stroke Icon Library (`11` Icons)

Every diagram node and beat kicker inside `ObsidianPrimitives.tsx` renders crisp vector line geometry (`strokeWidth: 1.8`, `strokeLinecap: 'round'`, `strokeLinejoin: 'round'`) paired with subtle Champagne Gold (`#E5D09D`) or clean White (`#F4F4F2`) strokes:

| Icon Key | Subject | Recommended Diagram Pairing |
| :--- | :--- | :--- |
| `'scales'` | Balanced justice scale | `Equal energy`, fairness, legal accountability |
| `'search'` | Minimalist magnifying glass | `The bigger issue`, hidden truth, audit |
| `'stethoscope'` | Crisp medical stethoscope | Healthcare, clinical standards, expert inspection |
| `'eye'` | Precision iris eye inside outline | `Radical transparency`, visibility, oversight |
| `'courthouse'` | Classical pediment pillar building | Government, FDA, legislation, institutional policy |
| `'factory'` | Industrial sawtooth roof factory | Corporations, pharma manufacturing, refining supply |
| `'pill'` | Tilted capsule wireframe pill | Big Pharma, supplements, product comparison pills |
| `'document'` | Folded-corner policy sheet | `New policy`, draft laws, certificates (`GIA`) |
| `'megaphone'` | Tilted public outreach horn | `Public comment`, market narrative, media announcements |
| `'user'` | Clean geometric person silhouette | `Stakeholders`, buyers, individual impact |
| `'revolving_arrows'` | Dual curved cycle arrows | `revolving_door_cycle` between two institutional boxes |

---

## 2. Lower `53%` Speaker Framing Checklist (`split_speaker` Mode)

Because `FeatheredSpeakerLayer` blends the top edge of the speaker video softly into matte `#0B0D12` starting at `top: 47%` and reaching full opacity around `y ~ 66%`:

1. **Position Eyes Between `y: 60% – 70%`:** If your raw talking-head video frames the head near the very top edge (`16:9` cropped tall or tight vertical headroom), keep vertical object-position / crop offset adjusted so the speaker's forehead sits safely below `y ~ 56%` — never darkened by the top black fade!
2. **Preserve Chest Clearance for Mixed Captions:** Keep captions parked at `bottom: 18.5% – 21%` (right across chest/shirt height), staying above `Bottom 22%` platform captions while never crossing over the speaker's mouth or chin.
3. **Alternate Camera Scales:** Match `nguoi-noi-tieng-2.mp4` by mixing `MCU` close reactions (`1` person looking toward host/camera) with wider studio table shots showing tension/microphones/table clock.

---

## 3. Dark-Glass Photo Thumbnails (`photo_stat_split`)

Whenever a beat features factual visual evidence (opioid bottles, mRNA lab vial, bullion vault, GIA loupe):
- Crop neatly into a vertical/square dark thumbnail card (`border-radius: 16px`, subtle `1px solid rgba(255, 255, 255, 0.14)` border, soft drop shadow `0 18px 36px rgba(0, 0, 0, 0.55)`).
- Never slap raw bright white-background stock PNGs onto `#0B0D12` — stick to moody low-key studio lighting or apply a gentle dark edge vignette inside the frame so photographs feel cohesive with the obsidian canvas.
- Anchor `1–2` tiny uppercase sans labels cleanly underneath the photo (`PRESCRIPTION PILLS / Opioid crisis`) to establish documentary citation weight.
