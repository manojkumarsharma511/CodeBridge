# CodeBridge Solutions — Official Website

**Bridge Ideas • Build Tomorrow.**  
_We Build Software That Moves Businesses Forward._

Production-ready, statically prerendered React 19 + TypeScript + Vite 8 + React Router 7 + Tailwind CSS 4 web application for **CodeBridge Solutions**.

---

## Technology Stack

- **Core**: React 19, TypeScript (`strict: true`), Vite 8, React Router 7 (`@react-router/dev` with static prerendering)
- **Styling & Motion**: Tailwind CSS 4 (`@tailwindcss/vite`), CSS custom properties, Motion (`motion/react` with `reducedMotion="user"`), Lucide icons (`lucide-react`)
- **Forms & Validation**: React Hook Form, Zod, `@hookform/resolvers`
- **Testing & Quality**: Vitest, React Testing Library, Playwright, `@axe-core/playwright`, ESLint, Prettier

---

## Project Structure

```text
src/
  app/
    root.tsx                  # HTML document shell, fonts, MotionConfig, ToastProvider
    routes.ts                 # Route table for all static & dynamic routes
    providers/ToastProvider.tsx
    routes/                   # Thin React Router route adapters with per-route SEO meta()
  components/
    common/                   # Button, Badge, Container, Accordion, Breadcrumbs, BrandLogo, CTASection
    layout/                   # Navbar, MobileMenu, Footer, PageContainer, ScrollToTop
    home/                     # Hero, HeroBridgeArtwork, Introduction, ServicesOverview, etc.
    services/                 # ServiceIllustration diagrams
    projects/                 # ProjectPreviewGraphic mockups
    forms/                    # ContactForm, CareerApplicationForm
  config/
    site.ts                   # Central configurable company info, socials, endpoints, legal & team placeholders
  data/                       # Strongly typed content modules (services, projects, blog, tech, process, careers, faqs)
  hooks/
  lib/                        # SEO helpers, Zod validation schemas, form submission service, utils
  pages/                      # Page components for every route
  styles/                     # Design tokens, globals, and reduced-motion-safe animations
  types/                      # Shared TypeScript interfaces
public/
  brand/                      # Supplied CodeBridge Solutions logo, cropped mark, SVG, favicons
  og/                         # Open Graph social card image
scripts/
  generate-seo.mjs            # Generates sitemap.xml, robots.txt, and 404.html on build
e2e/
  site.spec.ts                # Playwright E2E, responsive overflow, and axe-core WCAG 2.2 AA tests
```

---

## Getting Started

### Prerequisites

- **Node.js**: `^20.19.0 || >=22.12.0` (verified on Node `v20.20.2`)
- **npm**: `10.x` or later

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Starts the React Router + Vite development server with hot module replacement.

### Build & Static Prerendering

```bash
npm run build
```

This runs:

1. `react-router build` with `ssr: false` and build-time `prerender` across all 28 public routes (`/`, `/about`, `/services`, all 8 `/services/:slug` routes, `/projects`, all 6 `/projects/:slug` routes, `/process`, `/technologies`, `/careers`, `/blog`, all 6 `/blog/:slug` routes, `/contact`, `/privacy-policy`, `/terms`, `/404`).
2. `node scripts/generate-seo.mjs` to emit `build/client/sitemap.xml`, `build/client/robots.txt`, and `build/client/404.html`.

### Preview Production Build Locally

```bash
npm run preview
```

---

## Quality Assurance & Testing Scripts

```bash
npm run typecheck     # React Router typegen + TypeScript strict check
npm run lint          # ESLint across all TypeScript/TSX files
npm run format:check  # Prettier formatting check
npm test              # Vitest + React Testing Library unit & component tests
npm run test:e2e      # Playwright browser, responsive viewport & axe-core WCAG 2.2 AA tests
```

> First-time Playwright setup may require downloading Chromium:
>
> ```bash
> npx playwright install chromium
> ```

---

## Configuration & Environment Variables

Copy `.env.example` to `.env` (never commit `.env` with private keys):

```bash
cp .env.example .env
```

| Variable                | Purpose                                                                        | Default / Behavior if Unset                                               |
| ----------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `VITE_SITE_URL`         | Canonical base URL used for SEO tags, JSON-LD, `sitemap.xml`, and `robots.txt` | `https://codebridgesolutions.example.com`                                 |
| `VITE_CONTACT_EMAIL`    | Public business email shown in Contact & Footer                                | Placeholder email (`hello@codebridgesolutions.example.com`)               |
| `VITE_CONTACT_PHONE`    | Public phone number (`tel:` link)                                              | Hidden/documented as unconfigured                                         |
| `VITE_WHATSAPP_NUMBER`  | Digits with country code for `wa.me` link                                      | Hidden/documented as unconfigured                                         |
| `VITE_LINKEDIN_URL`     | Official LinkedIn company URL                                                  | Omitted until configured                                                  |
| `VITE_GITHUB_URL`       | Official GitHub organization URL                                               | Omitted until configured                                                  |
| `VITE_INSTAGRAM_URL`    | Optional Instagram profile URL                                                 | Omitted until configured                                                  |
| `VITE_COMPANY_LOCATION` | Displayed city/delivery model                                                  | `Remote-First • Configurable Office Location`                             |
| `VITE_CONTACT_ENDPOINT` | POST JSON endpoint for Contact form enquiries                                  | **Preview Mode** (validates locally without pretending an email was sent) |
| `VITE_CAREER_ENDPOINT`  | POST `multipart/form-data` endpoint for Career applications                    | **Preview Mode** (validates fields & resume locally)                      |

Additional company settings—such as team member profiles (`siteConfig.teamConfig.members`), legal registration/jurisdiction placeholders, and role listings (`src/data/careers.ts`)—are cleanly isolated in `src/config/site.ts` and `src/data/`.

---

## Deployment

Because every public route is statically prerendered into `build/client/`, the site can be deployed to any modern static or edge host:

- **Vercel**: Connect the repository, set Build Command to `npm run build` and Output Directory to `build/client`. `vercel.json` is preconfigured for clean URLs and fallback routing.
- **Cloudflare Pages / Netlify**: Set Build Command to `npm run build` and Publish Directory to `build/client`. `public/_redirects` is copied into `build/client/` automatically.
- **Any Static / Nginx / S3 Host**: Serve `build/client/` with fallback to `index.html` for unknown paths (and `404.html` where supported).

---

## Incomplete / Pending External Integrations

By design, no credentials or fake third-party claims were invented:

1. **Live Form Delivery**: `VITE_CONTACT_ENDPOINT` and `VITE_CAREER_ENDPOINT` are unset by default; forms operate transparently in Preview Mode until connected to your backend (e.g., Spring Boot API, serverless function, or email relay).
2. **Official Social & Direct Contact Details**: Phone, WhatsApp, LinkedIn, GitHub, Instagram, and final production domain should be populated in `.env` before launch.
3. **Team Profiles**: Placeholder leadership entries in `src/config/site.ts` await confirmed names and bios.
4. **Legal Review**: `PrivacyPolicyPage` and `TermsPage` include explicit notices marking them as templates requiring review against applicable law and company registration details prior to launch.
