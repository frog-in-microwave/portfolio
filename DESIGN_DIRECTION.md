# Portfolio Design Direction: Warm Analog Creative Studio (`ref2`)

> **Direction:** Full adoption of the **layout structure, open editorial pacing, color palette, typography, and tactile analog studio vibe** of `ref2`.

---

## 1. Core Vibe & Layout Philosophy

- **Open-Air Editorial Color-Blocking (Zero Boxy Wireframes):** Full-bleed horizontal sections flow cleanly down the page inside a generous `max-w-6xl` container. Instead of heavy black grid cages, hierarchy comes from **whitespace, typography scale, subtle hairline rules inside dark/terracotta bands, and full-bleed background shifts**.
- **Warm Analog Creative Studio:** Tactile uncoated cream paper (`#FAF1E0`), deep warm charcoal (`#141312`), golden mustard (`#E9AD23`), and burnt vermilion-terracotta (`#DD411F`) paired with hand-drawn brush/ink doodles and circular studio seals.
- **Soft Tactile Geometry:** `rounded-xl` / `rounded-2xl` image & form containers, `rounded-full` pill CTA buttons with directional arrows (`→`), and `1px` subtle warm borders (`border-ink/10`).

---

## 2. Color Palette & Section Alternation

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-paper` | `#FAF1E0` | Primary warm cream canvas across Hero, About, Projects, Experience, Education, Contact. |
| `--color-paper-bright` | `#FCF5E4` | Soft lifted paper for subtle card/input contrast. |
| `--color-sand` | `#E8DDC9` | Warm muted parchment for pills, image placeholders, and subtle tags. |
| `--color-ink` | `#141312` | Deep warm charcoal for primary ink, dark Capabilities band, and Footer. |
| `--color-ink-soft` | `#201F1B` | Secondary dark surface & soft body copy. |
| `--color-terracotta` | `#DD411F` | Micro-kickers, active nav underlines, hand-drawn doodles/squiggles, and Highlights band. |
| `--color-mustard` | `#E9AD23` | Primary pill CTAs, organic paint swatches, studio stamps, and closing CTA banner. |
| `--color-butter` | `#F2CE85` | Soft gold highlight on dark/terracotta bands. |
| `--color-stone` | `#8E8B87` | Muted captions and secondary dark-surface copy. |

### Full-Bleed Band Sequence
1. **Cream Paper (`#FAF1E0`)**: Transparent/clean Navbar + Asymmetric 2-Col Split Hero + Editorial About Split
2. **Deep Charcoal (`#141312`)**: Capabilities & Toolkit (4 hairline-separated columns with search/matrix controls)
3. **Cream Paper (`#FAF1E0`)**: Selected Work / Projects (Asymmetric Left Rail + Right Project Cards)
4. **Vermilion Terracotta (`#DD411F`)**: Proven Execution Highlights (Left Anchor + 3 hairline-separated impact columns + Circular Stamp)
5. **Cream Paper (`#FAF1E0`)**: Work Experience Rows + Education & 3-Col Certifications Cards
6. **Golden Mustard (`#E9AD23`)**: Closing CTA Banner (*"Have a project or role in mind?"*)
7. **Cream Paper (`#FAF1E0`)**: Direct Contact & Inquiry Form Split
8. **Deep Charcoal (`#141312`)**: Multi-Column Studio Footer

---

## 3. Typography & Analog Flourishes

- **Condensed Impact Display (`Anton`):** Bold stacked hero name lockup (`YOUSEF` / `ABDALLAH`) & bold brand signature.
- **Editorial Serif (`Playfair Display`):** Section headings pairing upright serif with **italicized focal keywords** underscored by hand-drawn squiggle SVGs.
- **Clean UI Sans (`Plus Jakarta Sans`) + Mono Kickers (`JetBrains Mono`):** Uppercase tracked micro-kickers (`letter-spacing: 0.14em`) in `#DD411F` above headings and clean body copy.
- **Studio Doodles:** Hand-drawn squiggle underlines, eye doodle, crown doodle, dry-brush stroke, `4×4` dot matrix, organic mustard paint block, and rotating circular studio stamp.
