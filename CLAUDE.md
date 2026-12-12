# CLAUDE.md — FM Traffic Codebase Guide

This file documents the codebase structure, conventions, and development workflows for AI assistants working in this repository.

## Project Overview

FM Traffic (`fmtraffic.com`) is a **multilingual B2B landing page** for a road-safety equipment supplier targeting European markets. It is a static site built with Next.js 14 (App Router) and deployed to GitHub Pages.

- **Framework**: Next.js 14.2.10 (App Router, static export)
- **React**: 18.3.1
- **Deployment**: GitHub Pages via GitHub Actions
- **Styling**: Vanilla CSS with CSS custom properties (no Tailwind, no CSS-in-JS)
- **i18n**: JSON translation files for 4 languages (en, de, nl, fr). Turkish was removed on purpose: fmtraffic.com is international-only; the language switcher's `TR` pill links out to the Turkish corporate site `fmtrafik.com`. Do not re-add a Turkish locale.
- **No database, no backend, no tests, no Docker**

---

## Repository Structure

```
fmtraffic/
├── app/
│   ├── layout.jsx              # Root HTML layout (metadata, favicon)
│   ├── page.jsx                # Root redirect page (detects browser language)
│   ├── globals.css             # Global CSS with CSS variables and utilities
│   └── [lang]/
│       ├── layout.jsx          # Per-language layout (hreflang, OG tags, canonical)
│       └── page.jsx            # Main page component (all sections rendered here)
├── locales/
│   ├── en.json                 # English translations
│   ├── de.json                 # German translations
│   ├── nl.json                 # Dutch translations
│   └── fr.json                 # French translations
├── public/
│   └── favicon.svg             # Traffic cone SVG logo (navy cone on traffic yellow #f7b500)
├── out/                        # Static build output (git-tracked, auto-generated)
├── .github/
│   └── workflows/
│       ├── deploy.yml          # Primary GitHub Pages deployment pipeline
│       └── nextjs.yml          # Alternate Next.js deployment workflow
├── _index                      # Fallback static HTML (pre-Next.js version)
├── CNAME                       # fmtraffic.com, www.fmtraffic.com
├── next.config.js              # Next.js config (static export, trailing slash)
├── package.json                # Dependencies and scripts
└── README.MD                   # Project readme
```

---

## Multi-page structure

Besides the home page, these pages exist in **all four languages** (`PAGE_LANGS` in `lib/site.js`;
Germany is the priority market). Every text has en/de/nl/fr versions — keep them in sync.

| Route | File |
|-------|------|
| `/{lang}/products/` | `app/[lang]/products/page.jsx` — overview of all 11 product lines |
| `/{lang}/products/{slug}/` | `app/[lang]/products/[slug]/page.jsx` — 11 categories from `lib/catalog.js` |
| `/{lang}/applications/` | `app/[lang]/applications/page.jsx` — segments from `lib/applications.js` |
| `/{lang}/how-we-work/` | `app/[lang]/how-we-work/page.jsx` — texts in `lib/howWeWork.js` (steps also shown on the home page) |
| `/{lang}/about/` | `app/[lang]/about/page.jsx` — company story, values, company details |
| `/{lang}/contact/` | `app/[lang]/contact/page.jsx` — quote form (`components/QuoteForm.jsx`), direct contact |
| `/{lang}/legal-notice/` | `app/[lang]/legal-notice/page.jsx` — Impressum, filled from `COMPANY` |
| `/{lang}/privacy/` | `app/[lang]/privacy/page.jsx` — privacy notice (GDPR) |

- Sub-pages restrict languages with `generateStaticParams` + `dynamicParams = false`, and set their own
  `alternates` (canonical + hreflang for all languages + x-default) via `pageAlternates()` in `lib/site.js`.
- Shared header/footer: `components/SiteHeader.jsx` (utility bar, main nav with `active` prop, quote button),
  `components/SiteFooter.jsx` (four columns plus legal links). The language switcher keeps the user on the
  same page via the `paths` prop (`pathsFor(path)` in `lib/site.js`). `components/CtaBand.jsx` is the closing
  navy call-to-action band.
- Company details: `COMPANY` in `lib/site.js`. Null fields are not rendered (legal notice, about, footer,
  privacy). Legal name, address, phone, MERSIS and tax details were taken, at the owner's request, from the
  About page of trafikgerecleri.com (same company). `registry` (trade registry no.) and `manager` are still
  null until the business confirms them. Do not fill fields from any other website.
- Quote form: `components/QuoteForm.jsx` has no backend. It builds a `mailto:` with the request filled in;
  nothing is sent or stored by the site. Keep the privacy page in line if this ever changes.
- Product photos: `public/products/*.webp` (max 640 px), taken from trafikgerecleri.com with permission.
  Do not use photos that show another brand's name.
- `app/sitemap.js` builds `/sitemap.xml` from the catalogue (there is no `public/sitemap.xml`).
- To add a category: add an entry to `CATEGORIES` in `lib/catalog.js` (en/de/nl/fr texts) and its image.
- Category covers: `public/categories/<slug>.webp` (960×720, no text, so one file serves all languages).
- After adding or changing product photos or categories, run `python3 scripts/make-images.py`
  (Pillow + numpy). It puts every product photo on the same 640 px white square and rebuilds
  the covers; pick a category's three cover products in `COVER_PICKS` in that script.

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build static export to ./out
npm start            # Serve the ./out directory locally
npm run lint         # Lint (optional, not enforced in CI)
```

### Local Preview of Built Site

After `npm run build`, the `out/` directory is served. The site redirects `/` to `/{lang}/` based on browser language.

---

## Architecture Decisions

### Static Export (`output: 'export'`)

`next.config.js` sets `output: 'export'`, which means:
- All pages are pre-rendered to HTML at build time
- No server-side rendering or API routes
- The `out/` directory is what gets deployed
- `images: { unoptimized: true }` is required for static export

### Language Routing

- The root `app/page.jsx` detects `navigator.language` and redirects to `/{lang}/`
- Supported language codes: `en`, `de`, `nl`, `fr`
- `app/[lang]/layout.jsx` uses `generateStaticParams()` to pre-render all 4 language routes
- Language switching is done via link navigation to `/{lang}/`

### Translation Files

Each `locales/{lang}.json` holds the home page texts (also the CTA band texts `ctaTitle` / `ctaText`):
`eyebrow`, `heroTitle`, `heroDesc`, `quote`, `browse`, `trust` (5 × `[value, label]`), `productsTitle`,
`productsDesc`, `viewRange`, `allProducts`, `appsTitle`, `appsDesc`, `appsLink`, `stepsLink`, `aboutEyebrow`,
`aboutTitle`, `aboutText`, `aboutPoints`, `aboutLink`, `ctaTitle`, `ctaText`, `whatsapp`.
Sub-page texts live in a `T` object in each page file; navigation labels in `NAV` in `lib/site.js`.

---

## Styling Conventions

All styles are in `app/globals.css`. No component-scoped styles.

Light corporate theme for European B2B buyers: white and light-gray sections, navy text, traffic yellow only as
the accent (buttons, rules, hazard stripe). System font stack only: no Google Fonts or other CDNs (GDPR).

### CSS Variables (defined on `:root`)

| Variable | Value | Usage |
|----------|-------|-------|
| `--bg` / `--bg-alt` | `#ffffff` / `#f3f5f8` | Page background / alternate sections (`.band-alt`) |
| `--navy` | `#0f2a44` | Headings, utility bar, footer, `.band-navy` |
| `--text` / `--muted` | `#14243a` / `#52627a` | Body text / secondary text |
| `--line` | `#dbe2ea` | Borders |
| `--brand` / `--brand-dark` / `--brand-light` | `#f7b500` / `#8a6400` / `#fff6d6` | Traffic yellow (RAL 1023) accent / dark amber when yellow-family text is needed on white (5.4:1) / pale yellow note background |
| `--max` | `1200px` | Max container width |

Buttons use navy text on yellow. Never put yellow text or white text on yellow, or yellow text on white: all fail contrast. Text links and the active nav item are navy with a yellow underline; focus rings are navy, yellow on navy bands.

### Key CSS Classes

| Class | Purpose |
|-------|---------|
| `.container` | Centered max-width wrapper |
| `.band-alt`, `.band-navy`, `.page-head` | Full-width section backgrounds |
| `.btn`, `.btn.secondary`, `.btn-sm` | Yellow button, navy outline button, small header button |
| `.hero`, `.hero-grid`, `.hero-collage` | Home hero with product photo collage |
| `.trust` | Five-item fact strip under the hero |
| `.cards`, `.card`, `.linkcard`, `.product` | Card grids |
| `.apps`, `.app-card`, `.tag` | Application blocks and product-line tags |
| `.split`, `.page-hero`, `.why` | Two-column layouts |
| `.form` | Quote form grid |
| `.facts` | Definition list (company details, legal notice) |
| `.hazard` | Yellow/navy stripe above the footer |

### Responsive Breakpoints

`1060px` (nav moves to its own scrollable row), `900px` (two-column layouts stack), `600px` (phones).

---

## Contact / CTA Information

These are hardcoded in `app/[lang]/page.jsx` and should not change without business approval:

- **WhatsApp**: `https://wa.me/905454888381`
- **Email**: `info@fmtrafik.com`
- **Domain**: `fmtraffic.com`

---

## CI/CD — GitHub Actions

### Primary Pipeline: `deploy.yml`

Triggers on push to `main` or manual dispatch.

1. **build** job (ubuntu-latest, Node 20):
   - Checkout → `npm install` → `npm run build` → upload `./out` artifact
2. **deploy** job:
   - Deploys the artifact to GitHub Pages

### Secondary Pipeline: `nextjs.yml`

Alternate workflow with auto-detection of package manager (npm/yarn/pnpm). Same outcome — deploys to GitHub Pages.

### Deployment Target

- GitHub Pages at `fmtraffic.com` (configured via `CNAME` file)
- The `out/` directory is uploaded as the deployment artifact

---

## Adding a New Language

1. Create `locales/{code}.json` with all required keys (copy `en.json` as template)
2. In `app/[lang]/layout.jsx`, add the new code to `generateStaticParams()` and the `hrefLangs` object
3. In `app/page.jsx`, add the language code to the browser detection logic
4. Run `npm run build` to verify the new static route is generated

---

## Key Conventions

- **No TypeScript** — all files use `.jsx`
- **No CSS framework** — pure CSS with custom properties
- **No state management library** — React hooks only
- **No test framework** — no tests exist; manual testing only
- **Client components** (`"use client"`) for pages that use browser APIs (language detection, rendering)
- **Server components** for layouts (SEO metadata, static params)
- **Translations are loaded at render time** from JSON imports in `page.jsx`
- **The `out/` directory is committed** — it contains the pre-built static site used by GitHub Pages

---

## Content Accuracy (business-confirmed facts)

B2B buyers check these claims, so only use what the business has confirmed:

- **True:** 500+ SKUs, 99% on-time delivery, CE/EN compliant / CE-certified products,
  OEM / private label (color, logo and packaging customization).
- **Not true — never claim:** an EU-based warehouse or 48–72h EU dispatch (goods ship from Türkiye),
  "direct manufacturer pricing" (FM Traffic is a **supplier, not a manufacturer**), technical
  documentation / test reports (not available yet; "CE documentation on request" is OK).
- Keep all four locales saying the same facts. German/Dutch hero titles use soft hyphens
  (`\u00ad`) so long compounds break cleanly on phones.

## What NOT to Do

- Do not add a backend, database, or API routes — this is a static site
- Do not install CSS frameworks (Tailwind, etc.) without updating all existing styles
- Do not use TypeScript without migrating all `.jsx` files
- Do not modify `CNAME` without coordinating DNS changes
- Do not remove the `_index` fallback without ensuring the Next.js build is stable
- Do not push directly to `main` — changes trigger an automatic deployment
