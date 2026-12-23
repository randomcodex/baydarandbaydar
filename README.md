# Baydar & Baydar – Italia. Qualità. Vino.

Modern, performance-optimized React + Vite website for an Italian wine import
company. Features advanced build optimizations, real user performance monitoring
(RUM), PWA support, and Netlify edge deployment.

## Live Site

- **Production**: [https://baydarandbaydar.com](https://baydarandbaydar.com)
- **Staging**:
  [https://baydarandbaydar.netlify.app](https://baydarandbaydar.netlify.app)

## Technology Stack

| Layer       | Technology                                                                   |
| ----------- | ---------------------------------------------------------------------------- |
| Framework   | React 18 + TypeScript 5.9                                                    |
| Bundler     | Vite 5 (SWC compiler, ESBuild minification)                                  |
| Styling     | SCSS with `modern-compiler` API, CSS custom properties, code-split per route |
| Animations  | Framer Motion 10                                                             |
| Routing     | React Router 6 (lazy-loaded route chunks)                                    |
| Images      | `vite-imagetools` (responsive WebP/AVIF variants for the home hero)          |
| Compression | Brotli + Gzip precompression via `vite-plugin-compression`                   |
| PWA         | `vite-plugin-pwa` (production only, Workbox runtime caching)                 |
| RUM         | Inline beacon + Netlify Edge Function (`/api/rum`)                           |
| Deployment  | Netlify (Edge Functions, tiered caching, `npm ci` builds)                    |

## Project Structure

```
baydarandbaydar/
├── public/                    # Static assets served as-is
│   ├── _headers              # Netlify header overrides
│   ├── _redirects            # SPA fallback redirect
│   ├── manifest.json         # Static PWA manifest
│   ├── robots.txt            # Search engine directives
│   ├── sitemap.xml           # XML sitemap
│   ├── AppImages/            # PWA icons (iOS, Android, Windows)
│   └── assets/
│       ├── fonts/            # Abhaya Libre font files
│       └── images/           # Static images (header, portfolio, social, etc.)
├── src/
│   ├── assets/               # Imported, transformed source assets
│   ├── animations/           # Framer Motion animation configs
│   ├── components/           # Feature components and page sections
│   ├── constants/            # Shared constants
│   ├── config/               # Environment & app configuration
│   ├── hooks/                # Custom React hooks
│   ├── pages/                # Route page components (Home, Portfolio, Vision, IGM, 404)
│   ├── router/               # React Router routes
│   ├── styles/               # Global SCSS, variables, mixins, utilities, menu animations
│   ├── types/                # TypeScript type definitions
│   ├── ui/                   # Reusable UI components (Button, Container, Grid, etc.)
│   ├── utils/                # Utility functions (SEO, performance, formatting, etc.)
│   ├── main.tsx              # Active Vite application entry point
│   └── main-simple.tsx       # Standalone diagnostic entry point (not configured)
├── netlify/
│   └── edge-functions/       # Netlify Edge Functions (geolocation, rum)
├── scripts/                  # Build helpers (sitemap, image, Netlify)
├── .github/workflows/        # Bundle-size CI check
├── netlify.toml              # Netlify build & deploy configuration
├── netlify.contexts.toml     # Deploy context overrides (preview, branch, production)
├── NETLIFY.md                # Deployment guide
├── DEPLOY_VERIFICATION.md     # Post-deployment checklist
├── vite.config.ts            # Vite build configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## Portfolio Content

The portfolio layout and its starter content are in
`src/components/Portfolio/Portfolio.tsx` and
`src/components/Portfolio/portfolioContent.ts`.

- Edit `portfolioCopy` to change the portfolio introduction and trade enquiry
  text.
- Duplicate the sample entry in `portfolioProducers` to add a producer. Give
  each producer and story a unique `id`.
- Edit each producer's name, region, introduction, and `stories`. Each story is
  a full-width text panel with its own background image.
- Add images under `public/assets` and set `backgroundImage` to a path such as
  `/assets/images/portfolio/winery-name.webp`. Empty paths show labeled
  background placeholders.
- Use `backgroundPosition` to adjust the image crop and `imageCredit` when an
  image needs attribution.

## Development

### Prerequisites

- Node.js 20+
- npm 10+

### Setup

```bash
git clone https://github.com/randomcodex/baydarandbaydar.git
cd baydarandbaydar
npm install
npm run dev
```

The dev server starts at `http://localhost:3000` with HMR enabled. PWA/service
worker is disabled during development to prevent interference.

### Scripts

| Command                           | Description                                                     |
| --------------------------------- | --------------------------------------------------------------- |
| `npm run dev`                     | Start Vite dev server (port 3000)                               |
| `npm run dev:open`                | Dev server + auto-open browser                                  |
| `npm run dev:browser`             | Open localhost:3000 and start Vite                              |
| `npm run build`                   | TypeScript check + Vite build; runs the `postbuild` hook        |
| `npm run build:netlify`           | Vite build + sitemap generation + critical CSS; used by Netlify |
| `npm run build:production`        | Vite build + sitemap generation                                 |
| `npm run build:safe`              | Install with `npm ci` + Netlify build                           |
| `npm run deploy`                  | Build and deploy to Netlify production                          |
| `npm run preview`                 | Preview production build locally                                |
| `npm run type-check`              | TypeScript check without emitting files                         |
| `npm run lint`                    | ESLint check for `src/` TypeScript                              |
| `npm run lint:fix`                | ESLint auto-fix for `src/`                                      |
| `npm run format`                  | Prettier format supported project files                         |
| `npm run format:check`            | Check Prettier formatting                                       |
| `npm run format:src`              | Format source TypeScript and styles                             |
| `npm run build:analyze`           | Build and open bundle-size analysis                             |
| `npm run analyze`                 | Alias for build and bundle analysis                             |
| `npm run clean`                   | Remove `dist/` directory                                        |
| `npm run size-limit`              | Build and enforce configured bundle limits                      |
| `npm run generate:sitemap`        | Regenerate XML sitemap                                          |
| `npm run generate:critical`       | Inline critical CSS into the built HTML                         |
| `npm run optimize:images`         | Current placeholder; does not optimize images yet               |
| `npm run commit` / `npm run push` | Run the PowerShell Git helper                                   |

There is no automated test suite configured yet. `npm test` is a placeholder
that exits with an error.

## Build Pipeline

The build commands have different checks:

- `npm run build` runs `tsc && vite build`. npm then invokes the `postbuild`
  hook, which currently calls the image-optimization placeholder above.
- Netlify runs `npm ci && npm run build:netlify`. This runs Vite, sitemap
  generation, and critical CSS generation, but does **not** run the TypeScript
  checker or ESLint.
- `scripts/netlify-build.sh` is a separate helper; it is not the command
  configured in `netlify.toml`.

The Vite build uses SWC compilation and Rollup bundling with:

- Tree-shaking (`preset: 'smallest'`, `moduleSideEffects: 'no-external'`)
- Code splitting: lazy route chunks + manual `vendor` (React) and `motion`
  (Framer Motion) chunks
- ESBuild minification (`console` and `debugger` dropped in production)
- Dual precompression (Brotli `.br` + Gzip `.gz`)
- Modulepreload `<link>` injection for entry + top chunks
- CSS code-splitting per route

The Netlify build additionally runs `critical` and generates `dist/sitemap.xml`
from the route list in `scripts/generate-sitemap.js`; keep that list
synchronized with `src/router/routes.tsx`. Production builds generate the PWA
service worker via Workbox. Bundle-size thresholds run separately in GitHub
Actions.

The PWA plugin also generates `manifest.webmanifest`; `index.html` currently
links both that generated manifest and the static `public/manifest.json`. Keep
both until platform behavior and legacy URL compatibility are explicitly
verified.

### SCSS Architecture

- Global mixins are injected into every SCSS file via Vite `additionalData`
  (`@use` syntax)
- CSS custom properties defined in `_variables.scss` and applied via `:root`
- Component SCSS files are imported directly by their `.tsx` files (no
  centralized re-export)
- Sass `modern-compiler` API with `@import` deprecation silenced during
  migration

## Deployment

### Netlify Configuration

Defined in `netlify.toml`:

| Setting           | Value                               |
| ----------------- | ----------------------------------- |
| Build command     | `npm ci && npm run build:netlify`   |
| Publish directory | `dist`                              |
| Node version      | 20                                  |
| NPM version       | 10                                  |
| Build processing  | Skipped (Vite handles optimization) |

### Deploy Contexts

Configured in `netlify.contexts.toml`:

- **Production**: `VITE_SITE_URL=https://baydarandbaydar.com`
- **Deploy preview**: `VITE_SITE_URL=$DEPLOY_PRIME_URL`
- **Branch deploy**: `VITE_SITE_URL=$DEPLOY_PRIME_URL`

### Environment Variables

Set in `netlify.toml` and/or Netlify dashboard:

```
VITE_SITE_URL=https://baydarandbaydar.com
VITE_API_BASE_URL=https://api.baydarandbaydar.com
VITE_COMPANY_EMAIL=baydarandbaydar@gmail.com
VITE_COMPANY_PHONE=+90 533 869 2852
VITE_GOOGLE_ANALYTICS_ID=
VITE_FACEBOOK_APP_ID=
```

### Caching Strategy

| Resource            | Cache-Control                                     |
| ------------------- | ------------------------------------------------- |
| Root `/`            | `public, max-age=300, stale-while-revalidate=600` |
| HTML                | `public, max-age=0, must-revalidate`              |
| JS/CSS/fonts/images | `public, max-age=31536000, immutable`             |

### Edge Functions

| Endpoint        | Function      | Purpose                                     |
| --------------- | ------------- | ------------------------------------------- |
| `/api/location` | `geolocation` | Returns visitor geolocation data            |
| `/api/rum`      | `rum`         | Collects real user metrics (TTFB, LCP, DCL) |

### Security Headers

Applied globally via `netlify.toml`:

- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`

## Features

- **Responsive Design** — Mobile-first with CSS Grid/Flexbox
- **Performance** — Lazy-loaded routes, code splitting, precompressed assets,
  modulepreload hints
- **SEO** — Meta/OG/Twitter tags, structured data, XML sitemap, `robots.txt`
- **PWA** — Service worker + manifest for installable app experience (production
  only)
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation
- **Error Handling** — React Error Boundary with fallback UI

## Performance Monitoring

| Metric         | Approach                                       |
| -------------- | ---------------------------------------------- |
| JS Discovery   | Modulepreload injection for entry + key chunks |
| Tree-shaking   | Rollup `preset: 'smallest'`                    |
| Image Strategy | Responsive WebP/AVIF with DPR-aware selection  |
| Compression    | Prebuilt Brotli + Gzip with immutable caching  |
| CSS            | Critical inline + code-split per route         |
| RUM            | Beacon to `/api/rum` Edge Function             |
| Bundle Guard   | `size-limit` CI thresholds                     |

### RUM Data

Access Netlify Function logs to view `[RUM]` entries. Payload: `ttfb`,
`domInteractive`, `domContentLoaded`, `lcp`, timestamp.

### Quick Latency Check

```bash
curl -w '%{time_starttransfer}\n' -o /dev/null -s https://baydarandbaydar.com
```

Run twice — first hit shows edge cold start, second validates caching.

## Troubleshooting

**Build fails with type errors**: Run `npm run type-check` locally first. Ensure
TypeScript 5.9+ is installed.

**404 on page refresh**: SPA redirects are configured in both `netlify.toml` and
`public/_redirects`. Verify publish directory is `dist`.

**Dev server keeps refreshing**: Kill stale Node processes on port 3000, clear
browser service worker cache (DevTools > Application > Service Workers >
Unregister).

**SCSS deprecation warnings**: The project uses Sass `modern-compiler` API. Only
the `import` deprecation is silenced during the `@import` to `@use` migration.

## License

MIT

---

**Baydar & Baydar** — Italia. Qualità. Vino.
