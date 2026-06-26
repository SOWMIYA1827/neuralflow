# NeuralFlow — AI Data Automation Landing Page
**FB Round 1 Submission**

---

## Project Structure

```
neuralflow/
├── index.html                        ← SEO, OG tags, canonical, fonts, LD+JSON
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                      ← ReactDOM entry
    ├── App.jsx                       ← Root layout composer
    ├── styles/
    │   └── global.css                ← Design tokens, reset, base styles
    └── components/
        ├── Icons.jsx                 ← All SVGs inline (no external resources)
        ├── Navbar.jsx / .css         ← Sticky nav with scroll detection
        ├── Hero.jsx / .css           ← Hero with pipeline dashboard preview
        ├── Features.jsx / .css       ← Feature 2: Bento ↔ Accordion (state-persistent)
        ├── Pricing.jsx / .css        ← Feature 1: Matrix pricing + isolated currency switcher
        ├── Testimonials.jsx / .css   ← Social proof + stats
        └── Footer.jsx / .css         ← CTA band + footer
```

---

## Key Technical Features Implemented

### Feature 1 — Matrix-Driven Pricing & Currency Switcher
- **Multi-dimensional config matrix**: `PRICING_MATRIX` object with `base_rate`, `billing_multipliers`, `regional_tariffs`
- **Formula**: `final_price = base_rate × billing_multiplier × regional_tariff`
- **Currencies**: INR (×83.5), USD (×1.0), EUR (×0.93)
- **Annual discount**: 20% flat multiplier (0.8)
- **Zero global re-renders**: Currency/billing changes use direct DOM text node mutations via `data-price-node` attributes — no React `setState` triggered on parent

### Feature 2 — Bento-to-Accordion with State Persistence
- **Desktop (>768px)**: 3-column bento grid with hover-activated card detail reveal
- **Mobile (≤768px)**: Touch-optimized accordion with `grid-template-rows: 0fr → 1fr` height animation
- **Context lock**: `activeIndex` shared ref — on window resize past breakpoint, the currently hovered bento card index is automatically transferred to the accordion open state
- **Zero banned libraries**: No Framer Motion, no Radix, no Headless UI — pure CSS transitions + native React

### Motion Spec Compliance
| Interaction | Duration | Easing |
|---|---|---|
| Hover / micro-interaction | 150–200ms | ease-out |
| Structural layout reflow | 300–400ms | ease-in-out |
| Entry animations | ≤400ms total | ease-out |

### SEO & Semantic HTML
- Proper `<header>`, `<main>`, `<section>`, `<article>`, `<blockquote>`, `<footer>`, `<nav>`, `<aside>` usage
- All `aria-*` attributes on interactive elements
- Open Graph + Twitter Card meta tags
- JSON-LD structured data (SoftwareApplication)
- Canonical URL
- `aria-live="polite"` on price nodes for screen reader announcements

---

## Setup & Run Locally

### Prerequisites
- **Node.js** v18+ — [Download](https://nodejs.org)
- **npm** v9+ (comes with Node)
- **Git** — [Download](https://git-scm.com)

### Step 1 — Clone / initialize git repo
```bash
cd neuralflow
git init
git add .
git commit -m "feat: initial NeuralFlow landing page"
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Run dev server
```bash
npm run dev
```
Opens at **http://localhost:5173**

### Step 4 — Build for production
```bash
npm run build
```
Output in `dist/` folder.

### Step 5 — Preview production build
```bash
npm run preview
```

---

## Deployment

### Option A — Vercel (Recommended, fastest)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel

# Follow prompts:
# Framework: Vite
# Build command: npm run build
# Output directory: dist
```
Or connect GitHub repo at [vercel.com](https://vercel.com) → New Project → Import repo → Deploy.

### Option B — Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```
Or drag-and-drop the `dist/` folder at [app.netlify.com](https://app.netlify.com/drop).

### Option C — GitHub Pages
1. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```
2. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Add to `vite.config.js`:
   ```js
   base: '/neuralflow/', // replace with your repo name
   ```
4. Run:
   ```bash
   npm run deploy
   ```

---

## GitHub Repository Setup

```bash
# 1. Create repo on github.com (name: neuralflow)

# 2. Push code
git remote add origin https://github.com/YOUR_USERNAME/neuralflow.git
git branch -M main
git push -u origin main
```

---

## Compliance Checklist

| Requirement | Status |
|---|---|
| React framework | ✅ |
| No Framer Motion / Radix / Shadcn | ✅ |
| No hardcoded pricing values | ✅ |
| Multi-dimensional pricing matrix | ✅ |
| 3 currencies (INR/USD/EUR) | ✅ |
| 20% annual discount | ✅ |
| No global re-renders on currency/billing change | ✅ |
| Bento grid (desktop) | ✅ |
| Accordion (mobile) | ✅ |
| Active index context transfer on resize | ✅ |
| Entry animations ≤500ms | ✅ |
| Semantic HTML | ✅ |
| SEO + OG meta tags | ✅ |
| Inline SVGs only (no external assets) | ✅ |
| Native CSS transitions only | ✅ |
| Responsive (mobile/tablet/desktop) | ✅ |
