# 📱 AETHER (1) — Tech Product Landing Page

A product website for a transparent smartphone inspired by **Apple + Nothing**, built with **HTML5**, **Bootstrap 5**, and minimal, efficient **vanilla CSS**.

---

## 💡 Concept & Inspiration

- **Aesthetic**: Minimalist high-tech luxury inspired by **Apple**'s typography and clean whitespace, blended with **Nothing**'s transparent hardware and glowing Glyph LED interface.
- **Color Scheme**: Deep obsidian black (`#070709`), frosted glass panels, pure white typography, and electric cyan accent glows (`#22d3ee`).
- **Typography**: `Space Grotesk` (clean tech headings) & `JetBrains Mono` (precision specs & data).
- **Less CSS Principle**: Leverages Bootstrap 5 containers, responsive grids (`col-lg-*`), flexbox utilities, tables, and accordions, keeping `style.css` concise (< 190 lines).

---

## 📑 8 Sections Included

1. **Minimalist Navbar**: Frosted glassmorphism (`backdrop-filter: blur(20px)`), responsive toggle, and quick pre-order button.
2. **Full-Screen Product Hero**: High-contrast headline (`Raw Power. Pure Glass.`), floating transparent device render with glowing glyph lights, and dual CTAs.
3. **Product Highlights Strip**: 4 big metric cards (`3nm Silicon`, `120Hz LTPO`, `50MP Dual Optics`, `5400 mAh Cell`).
4. **Alternating Feature Sections**:
   - **Feature 1 (Image Left, Text Right)**: The Glyph Matrix (900+ micro-LED light language).
   - **Feature 2 (Text Left, Image Right)**: AETHER NPU-X Silicon (3nm on-device neural processing).
   - **Feature 3 (Image Left, Text Right)**: Photon Dual 50MP Optics (Sapphire crystal and sensor-shift OIS).
5. **Product Comparison Cards**: 3 tiers (`Lite` $499, `Pro` $799 Flagship, `Ultra` $1,099).
6. **Technical Specifications Table**: Clean, detailed data sheet covering Display, Processor, Cameras, Battery, and IP68 Materials.
7. **FAQ Section**: Interactive dark Bootstrap accordion answering common customer queries.
8. **Minimalist Multi-Column Footer**: Apple/Nothing style navigation, sustainability statement, and legal links.

---

## 📁 File Structure

```text
TechWeb/
├── index.html        # Complete product landing page with all 8 sections
├── style.css         # Minimalist frosted glass and responsive stylesheet (< 190 lines)
├── README.md         # Documentation & brief
└── images/
    ├── hero_phone.jpg    # Generated transparent smartphone hero render
    ├── neural_chip.jpg   # Generated 3nm AETHER NPU-X processor macro
    └── camera_lens.jpg   # Generated dual sapphire camera module macro
```

---

## 🚀 How to Run

1. Open `TechWeb/index.html` directly in any web browser.
2. Or right-click `index.html` in VS Code and select **Open with Live Server**.
