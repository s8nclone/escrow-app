# SecureEscrow — Public Marketing Website

SecureEscrow is a modern, premium public marketing website for a high-value transaction escrow services platform. The application is built with a typography-led, flat design aesthetic matching top-tier fintech teams, prioritizing precision, legibility, and high trust.

## 🚀 Technology Stack

- **Framework:** Next.js (App Router, Turbopack enabled)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (fluid viewport staggered entrances, smooth accordion expands)
- **State Management:** Zustand (UI state)
- **Forms & Validation:** React Hook Form + Zod validation
- **Icons:** Lucide React + optimized custom inline social SVGs
- **Fonts:** Manrope Variable Font (via `next/font`)

---

## 📂 Project Architecture

```text
src/
├── app/
│   ├── (marketing)/          # Marketing routes (layout-grouped)
│   │   ├── page.tsx          # Homepage
│   │   ├── about/            # About Page
│   │   ├── blog/             # Blog list & SSG dynamic posts
│   │   ├── contact/          # Contact form page
│   │   ├── faq/              # Interactive FAQ accordion
│   │   ├── how-it-works/     # Flow diagrams & stepper guides
│   │   ├── pricing/          # Tiered fees calculator
│   │   ├── security/         # Compliance & protection details
│   │   └── services/         # Interactive solutions catalog
│   ├── api/contact/          # Contact handler endpoint
│   ├── layout.tsx            # Global layout (Manrope variable setup)
│   ├── sitemap.ts            # Dynamic SEO sitemap
│   └── robots.ts             # SEO crawl config
├── components/
│   ├── layout/               # Global Navbar & Footer
│   ├── sections/             # Modular landing blocks (Hero, Features, Badges)
│   └── ui/                   # Reusable atomic controls (Button, Card, Accordion)
├── lib/
│   ├── data/                 # Mock catalogs (services, posts, plans)
│   ├── api-client.ts         # Typed Axios client wrapper
│   ├── store.ts              # Global zustand store
│   └── validation.ts         # Contact schemas
└── providers/
    └── QueryProvider.tsx     # TanStack React Query context
```

---

## 🎨 Design System & Colors

We adhere to a strict, flat-design color palette (no gradients, sharp boundaries, precise spacing):

- **Primary Blue (`#0052FF`):** Actions, dynamic state highlights, and structural focus.
- **Dark Neutral (`#0A0A0A`):** Core header texts, dark sections, and footers.
- **Light Slate (`#FAFAFA` / `#F5F5F5`):** Alternating block backgrounds and borders.
- **Accent Green (`#00C853` / `#0D9488`):** Payouts, checkmarks, and positive confirmations.

---

## ✨ Features & Visual Design Polish

1. **Cinematic Typographical Banner:** An immersive `90vh` dark statement block on the homepage reading: *"You focus on closing key deals — we'll handle the **trust**, **security**, and **instant payouts** behind **every transaction**"* using our exact brand colors and rectangular button variants.
2. **Scroll-triggered Staggers:** Dynamic viewport entry staggers on the homepage hero, feature grids, and stepper progressions using Framer Motion spring mechanics.
3. **Adaptive Fixed Navigation:** Path-aware navigation links that render in light text over dark layouts (like homepage, contact, and blog heroes) and smoothly transition to a white frosted-glass style on scroll.
4. **Next.js dynamic routes:** All parameters are asynchronously handled (`await params`) for services and blog posts to match Next.js standards.
5. **SEO & Legal Footnotes:** An 11-point fine-print interactive `Disclaimers` catalog at the footer of the homepage for enterprise compliance realism.

---

## 🛠️ Getting Started

### Development
First, install the node dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

### Production Build
Generate the optimized static build:
```bash
npm run build
```
This generates 25 highly optimized dynamic and static routes (SSG pre-rendered).
