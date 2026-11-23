<div align="center">

  <img src="./public/og-image.png" alt="Firas Ben Yacoub Developer Portfolio Preview" width="100%" style="border-radius: 12px; margin-bottom: 24px;" />

  # Firas Ben Yacoub · Developer Portfolio
  
  **Applied AI & Automation Developer · PFE Candidate at ISET Sidi Bouzid**
  
  *High-performance web architecture, agentic prompt engineering pipelines, and algorithmic trading risk engines.*

  <br />

  [![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
  [![Vite 6](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Audit Clean](https://img.shields.io/badge/Vulnerabilities-0%20CVE-10b981?style=flat-square&logo=shield)](https://github.com/Firas-by/firas-portfolio)
  [![Build Time](https://img.shields.io/badge/Build%20Time-4.58s-emerald?style=flat-square&logo=speedtest)](https://github.com/Firas-by/firas-portfolio)
  [![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

  <br />

  [**Live Website**](https://firas-portfolio.firasby2002.workers.dev) &nbsp;&bull;&nbsp;
  [**Custom Domain (Pending is-a-dev Merge)**](https://firas.is-a.dev) &nbsp;&bull;&nbsp;
  [**Interactive Terminal Shell (⌘K)**](https://firas-portfolio.firasby2002.workers.dev) &nbsp;&bull;&nbsp;
  [**Curriculum Vitae (PDF)**](https://firas-portfolio.firasby2002.workers.dev/Firas_Ben_Yacoub_Resume.pdf)

</div>

---

## ⚡ Architectural Highlights

This repository contains the production source code for my personal engineering portfolio. Designed from first principles to break away from generic AI-generated templates, the site blends brutalist typography with deterministic web engineering, real-time WebGL shaders, client-side semantic retrieval, and physics-driven micro-interactions.

### 1. Client-Side RAG Copilot (`src/components/AskAI.jsx`)
* **Engine:** Built with an embedded, zero-latency vector keyword retrieval engine (TF-IDF tokenization & cosine scoring) operating 100% in the client browser.
* **Corpus:** 8 verified knowledge chunks documenting real internship deliverables (Olumya Technologie), contractor benchmarks (Centific / OneForma), quant risk controls (TrAIdify), national compliance engines (TuniBill), and hackathon-winning architectures (Project Atlal).
* **Live Inspection:** Features a technical interviewer drawer allowing real-time inspection of query tokens, chunk IDs, and similarity scores.

### 2. GPU-Accelerated WebGL Glyph Shaders (`src/components/ui/backgrounds-glyph.tsx`)
* **Rendering:** Custom GLSL fragment and vertex shaders rendering an interactive alphanumeric glyph atlas across viewport bounds.
* **Physics:** Real-time ripple wave propagation, cursor drift dynamics, and ambient turbulence mapped via Perlin-style smooth noise.
* **Efficiency:** Fully throttled to `requestAnimationFrame` with automatic context loss recovery and reduced-motion fallbacks.

### 3. Gravitational Physics Navigation (`src/components/Navbar.jsx`)
* **Animation:** Built with GSAP timelines to simulate gravity-accelerated letter collapses upon menu dismissal.
* **Dynamics:** Individual letter pieces tumble with randomized horizontal drift (`(31 * i) % 89 - 44`), rotational momentums, and non-linear power2 easing before the backing card smoothly retracts to the navigation pill.

### 4. 3D Skeuomorphic Folder Anatomy (`src/components/ProjectFolders.jsx`)
* **Interaction:** 3D perspective-transformed project dossiers with multi-layer paper depth.
* **Optimization:** Frame-clamped pointer tracking (`requestAnimationFrame`) eliminates unthrottled React state diffing on mouse moves, sustaining a locked 60–120 FPS on high-refresh displays.

---

## 📐 System Topology & Chunking Architecture

```
[ HTTP/2 & HTTP/3 Client Connection ]
                  │
     ┌────────────┴────────────┐
     ▼                         ▼
[ index.html ]        [ Cloudflare Edge / Public ]
(Schema.org JSON-LD)   (Strict HSTS, CSP, nosniff, DENY)
     │
     ├─► vendor-framework.js  ──  React 19 & React-DOM (4.2 kB)
     ├─► vendor-motion.js     ──  Framer Motion & Motion v14 (181.0 kB)
     ├─► vendor-gsap.js       ──  GSAP Core Engine (70.9 kB)
     ├─► vendor-icons.js      ──  Lucide Vector Icons (20.0 kB)
     └─► index.js             ──  Application Logic & Components (337.4 kB)
```

---

## 📊 Verification & Engineering Metrics

| Metric Category | Standard / Target | Verified Result | Notes |
|:---|:---|:---|:---|
| **Build Velocity** | Sub-10s Vite Build | **4.58s** | Vite 6 + Rollup manual chunking |
| **Security Audit** | Clean Dependencies | **0 CVEs** | Passed `npm audit` with 0 warnings |
| **Edge Security** | A+ Grade Headers | **Enforced** | HSTS, CSP, X-Frame-Options: DENY, nosniff |
| **Heading Outline** | W3C / Lighthouse | **100% Strict** | Single `<h1>`, structured `<h2>` & `<h3>` levels |
| **SEO Infrastructure** | Automated Indexing | **Complete** | XML Sitemap, Robots.txt, OpenGraph 1200x630 |
| **Core Web Vitals** | 0 CLS, High LCP | **Optimized** | WebP picture fallbacks, explicit aspect ratios |

---

## 🗂️ Project Anatomy

```
firas-portfolio/
├── public/
│   ├── _headers                  # Cloudflare Pages / Edge HTTP security directives
│   ├── avatar.webp               # Optimized WebP author avatar (11.1 KB)
│   ├── firas.webp                # Preloaded LCP hero portrait (106.8 KB)
│   ├── manifest.webmanifest      # PWA application link strategy & standalone config
│   ├── og-image.png              # 1200x630 branded social graph card
│   ├── robots.txt                # Search engine crawler permissions
│   ├── sitemap.xml               # Sitemaps.org 0.9 index
│   └── Firas_Ben_Yacoub_Resume.pdf # Downloadable curriculum vitae
├── src/
│   ├── components/
│   │   ├── AskAI.jsx             # Client-side RAG assistant with live inspector
│   │   ├── Bio.jsx               # Interactive 3D tilt card & verified credentials
│   │   ├── CommandPalette.jsx    # Developer terminal shell (⌘K shortcut)
│   │   ├── Contact.jsx           # Sanitized direct mailto dispatch with CRLF protection
│   │   ├── DecryptedText.jsx     # Memory-safe hacker text scrambler
│   │   ├── Footer.jsx            # Semantic contact matrix & back-to-top trigger
│   │   ├── Hero.jsx              # Single <h1> brutalist typography headline
│   │   ├── Navbar.jsx            # Floating island pill with falling-letters physics
│   │   ├── PortraitJourney.jsx   # Multi-axis 3D flight trajectory from Hero to Bio
│   │   ├── ProjectFolders.jsx    # Skeuomorphic 3D dossiers & spec modals
│   │   ├── TechStack.jsx         # Hoisted skill clusters with interactive filter tabs
│   │   ├── Timeline.jsx          # Continuous SVG ink road and milestone stations
│   │   └── ui/
│   │       └── backgrounds-glyph.tsx # WebGL fragment/vertex shader canvas
│   ├── App.jsx                   # Dark mode provider & master layout
│   ├── index.css                 # Custom utility styles, paper colors & ink animations
│   └── main.jsx                  # React 19 bootstrap entry
├── index.html                    # JSON-LD schema graph, preconnects, and meta titles
├── netlify.toml                  # Netlify deployment rewrites and headers
├── vercel.json                   # Vercel deployment rewrites and headers
├── vite.config.js                # Vite 6 config with vendor chunk code-splitting
└── package.json                  # Locked dependency manifests
```

---

## 🚀 Quick Start & Local Development

### Prerequisites
* **Node.js**: `v18.0.0` or higher
* **npm**: `v9.0.0` or higher

### Installation

```bash
# 1. Clone repository
git clone https://github.com/Firas-by/firas-portfolio.git
cd firas-portfolio

# 2. Install vetted dependencies
npm install

# 3. Launch local development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Production Build

```bash
# Compile and optimize assets into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 👤 Author & Candidate Positioning

**Firas Ben Yacoub**  
*Computer Science Capstone Student (Licence Appliquée en Technologies de l'Informatique)*  
**Institut Supérieur des Études Technologiques de Sidi Bouzid (ISET Sidi Bouzid)**  
*Expected Graduation: 2027 · Open to PFE Internships, Applied AI Engineering & Full-Stack Roles*

* **Email:** [firasbenyacoub@gmail.com](mailto:firasbenyacoub@gmail.com) &bull; [firasby2002@gmail.com](mailto:firasby2002@gmail.com)
* **LinkedIn:** [linkedin.com/in/firas-ben-yacoub](https://linkedin.com/in/firas-ben-yacoub)
* **GitHub:** [github.com/Firas-by](https://github.com/Firas-by)

---

## 📄 License

This project is open-source under the [MIT License](./LICENSE). All project logos and client assets remain intellectual property of their respective owners.
