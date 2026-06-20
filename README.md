# ☀️ SOLARA — "The Riviera Trilby" Landing Page
> **Bespoke Resort Identity & Handmade Summer Craftsmanship**

This repository contains the source code for the high-converting, premium-luxury landing page designed for the **Solara Pearl & Chain Straw Hat** (signature name: **The Riviera Trilby** / SKU: `SCH1-450`).

### 🔗 Production Live Demo: [https://ahmedissamramadan.github.io/solara-pearl-chain-straw-hat/](https://ahmedissamramadan.github.io/solara-pearl-chain-straw-hat/)

---

## 🎨 Visual Identity & Brand Concept

Inspired by the sun, sea, and warm sands of Gouna and Sahel (North Coast Egypt), this landing page is built around Solara's core strategic pivot: **"مش مجرد قبعة صيف... دي هويتك بالاسم" / "Summer Has Your Name."**

### Key Design Assets & Spacing:
- **Terracotta** (`#B85A3A`): Reflects natural Egyptian clay and golden sunshine.
- **Deep Navy** (`#15222E`): Represents premium resort contrast and crisp typography.
- **Champagne Gold** (`#C9A96E`): Mirroring the polished curb chain and gold foil packaging.
- **Sand & Linen** (`#FAF7F2`): Neutral warm backgrounds reflecting linen texture and resort beaches.

---

## 🚀 Key Conversion Rate Optimization (CRO) Features

1. **Interactive Monogram Customizer**: A live preview panel where customers type their name and instantly visualize it rendered in gold/terracotta/navy silk embroidery over the hat’s linen band.
2. **Pulsing Hotspot Details**: Visual hotspots placed over the anatomical breakdown of the hat, letting customers click/hover to learn about the hand-twisted jute, freshwater glass pearls, and gold curb chains.
3. **Trust & Sizing Guarantees**: Highlights the *Sahel Fit Guarantee* (free size replacement/adjustment) and trust badges (100% natural organic straw, cash on delivery) directly adjacent to checkout.
4. **Frictionless Cash on Delivery Checkout**: A simplified order booking card with integrated upsells (+EGP 800 for the matching Personalized Beach Tote) and simulated secure validation loaders.

---

## 🛠️ Technical & Performance Engineering

### ⚡ 98.8% Image Payload Compression
The raw editorial product JPEGs average 4MB each (totaling **52.28 MB**), which is prohibitive for mobile users on weak coastal resort data networks.
- We built an optimization pipeline (`optimize_assets.py`) using `Pillow` to scale and convert the assets to WebP.
- The total image weight was compressed down to **0.63 MB** (a 98.8% space savings) with zero visible compression artifacts.

### 📦 Isolated Build Distribution (`dist/`)
To prevent pushing raw binary files to hosting servers:
- Running `build_dist.py` automatically compiles only production-ready deliverables (`index.html`, `style.css`, `app.js`, `tracking.js`, the loops video, and optimized `assets/`) into a clean `dist/` directory.
- The deployed production size is just **8.1 MB** (including the loop video).

### 📊 Integrated Analytics & Event Tracking (`tracking.js`)
Equipped with event listeners ready to map parameters directly to Google Analytics 4 (GA4) and Facebook Pixel:
- `page_view_solara`: Tracks entry landing parameters.
- `customize_name_change`: Triggers on configurator name input (debounced).
- `select_ribbon` & `select_thread`: Records selected style swatches.
- `upsell_toggle`: Logs beach tote cross-sells.
- `lead_form_start`: Measures form-field entry rates.
- `purchase_completed`: Captures successful cash-on-delivery order validations.

---

## 💻 Local Setup & Execution

1. Clone this repository:
   ```bash
   git clone https://github.com/ahmedissamramadan/solara-pearl-chain-straw-hat.git
   cd solara-pearl-chain-straw-hat
   ```
2. Start a local server:
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

---

## 📂 Project Architecture

```
solara-pearl-chain-straw-hat/
├── assets/                    # Optimized WebP assets (<650KB total)
│   ├── hero_desktop.webp
│   ├── hero_mobile.webp
│   ├── features_breakdown.webp
│   ├── config_base.webp
│   └── [social_grids]...
├── index.html                 # Production structure and SEO headers
├── style.css                  # Custom styling tokens and animations
├── app.js                     # Configurator and checkout behavior
├── tracking.js                # GA4 & Meta Pixel event mapper
├── optimize_assets.py         # Pillow image conversion script
├── build_dist.py              # Distribution bundler script
└── README.md                  # Project documentation
```
