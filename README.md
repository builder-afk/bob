# Builder's Central

Property marketing infrastructure and construction-cost intelligence for builders, architects and real-estate developers in India.

One Next.js app holds several product modules: a marketing site, a builder directory, virtual staging, a 3D house viewer and a construction **procurement marketplace**.

> Product scope, users and requirements are in [PRD.md](PRD.md).

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack, `proxy.ts` request middleware) |
| UI | **React 19**, **TypeScript 5** (strict) |
| Styling | **Tailwind CSS 4** (via `@tailwindcss/postcss`), `next/font` (Inter, Instrument Serif, JetBrains Mono) |
| Animation / scroll | Framer Motion 12, Lenis smooth scroll |
| 3D | three.js, `@react-three/fiber`, `@react-three/drei` |
| Icons | lucide-react |
| Client state | Zustand 5 |
| Validation | Zod 4 |
| Auth | Custom JWT (`jose`) in httpOnly cookies, `bcryptjs` password hashing, Google OAuth, guest sessions, role checks |
| Database | **PostgreSQL** via **Prisma 5** (optional: auth falls back to an in-memory store without `DATABASE_URL`) |
| AI | Vercel AI SDK (`ai`, `@ai-sdk/react`, `@ai-sdk/openai`) for the multi-agent Architecture Builder |
| Room visualizer | **Python / FastAPI** service in `visualizer-api/`, calling FLUX, SAM 2 and Depth Anything on fal.ai (optional) |
| Markdown | react-markdown and remark-gfm |
| Lint | ESLint 9 with `eslint-config-next` (core-web-vitals and TypeScript) |
| Deploy | `next start` under **PM2** cluster mode, behind an **Nginx** load balancer; Vercel also works |
| CI | GitHub Actions: `npm audit` and the Claude Code security review on PRs |

---

## Getting started

**Requirements:** Node.js 20.9 or newer, npm. PostgreSQL is optional.

```bash
npm install
```

```bash
cp .env.example .env.local   # then fill in the values (see below)
```

```bash
npm run dev
```

Open http://localhost:3000.

### Room visualizer API (optional)

`/virtual-staging/room-visualizer` works without it, using six pre-generated sample rooms. To generate from visitors' own photos, run the Python server too: see [visualizer-api/README.md](visualizer-api/README.md).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | `prisma generate`, then a production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run optimize:images` | Make `.webp` copies and compress large images in `public/` (needs `sharp`) |

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `JWT_SECRET_KEY` | Yes, in production | Signs access and refresh tokens |
| `SESSION_SECRET` | No | Used only when `JWT_SECRET_KEY` is not set |
| `DATABASE_URL` | No | PostgreSQL connection string for Prisma. Without it, auth uses an in-memory fallback and the enquiry forms show an error instead of saving |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL for metadata, sitemap and robots (default `https://builderscentral.ai`) |
| `NEXT_PUBLIC_API_URL` | No | Base URL for the auth client (default `/api/v1`) |
| `GOOGLE_CLIENT_ID` / `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | For Google sign-in | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | For Google sign-in | Google OAuth client secret |
| `OPENAI_API_KEY` | For `/architecture-builder` | Read by `@ai-sdk/openai` |
| `VISUALIZER_API_URL` | No | Where the Next.js server finds the room visualizer API (default `http://localhost:8000`). Its own settings, including `FAL_KEY`, are in `visualizer-api/.env.example` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION`, `NEXT_PUBLIC_YANDEX_VERIFICATION` | No | Search-console verification tags |

---

## Project structure

```
.
├── app/                      Next.js App Router: pages, layouts and API routes
│   ├── api/
│   │   ├── architect/        AI multi-agent architecture report (streams)
│   │   ├── inquiry/          Contact and lead capture (saved to contact_inquiries)
│   │   ├── visualizer/       Same-origin proxy to the room visualizer API
│   │   └── v1/               Versioned API: auth/*
│   ├── (marketing pages)     /, about, services, how-it-works, contact, legal pages…
│   ├── builders/             Builder directory, profile, quote, dashboard
│   ├── procurement-marketplace/  Materials marketplace, RFQ, suppliers, cart
│   ├── virtual-staging/      Staged rooms, furniture catalogue, room visualizer
│   ├── viewer/, tour/        3D house viewer and guided tours
│   ├── architecture-builder/ AI architecture blueprint generator
│   ├── dashboard/, user/     Signed-in workspace (protected by proxy.ts)
│   ├── auth/                 Login and signup
│   └── category/, niche/, property/, explore/   SEO and listing pages
├── components/               React components, grouped by feature
│   ├── auth/  builders/  checkout/  dashboard/
│   ├── landing/  procurement/  properties/  seo/  viewer/  virtual-staging/
│   └── ui/               Shared primitives (modals, sliders, providers…)
├── lib/                      Non-UI logic
│   ├── api/                  Browser clients (auth, room visualizer)
│   ├── auth/                 JWT, cookies, Google OAuth, guest, RBAC, user store
│   ├── data/                 Static and demo datasets (properties, pricing, FAQs…)
│   ├── hooks/                Shared React hooks
│   ├── procurement/          Marketplace data and types
│   ├── security/             Rate limiter
│   ├── validation/           Zod schemas
│   ├── constants.ts          Business info, contact and WhatsApp config
│   └── prisma.ts             Prisma client singleton
├── store/                    Zustand stores (auth, builders, projects, viewer,
│                             procurement)
├── prisma/schema.prisma      PostgreSQL schema
├── public/                   Static assets served at /
├── proxy.ts                  Auth, guest and role checks for /dashboard/*
├── assets/raw/               Source images and videos (NOT served; inputs for public/)
├── scripts/
│   ├── iso-room/             Generator for the room drawing behind the home page hero
│   ├── optimize-images.js    WebP generation and compression for public/
│   └── extract-foreground.swift  macOS Vision cut-outs of furniture photos
├── visualizer-api/           Room visualizer backend (Python, FastAPI)
├── deploy/nginx/             Nginx load-balancer config
├── ecosystem.config.cjs      PM2 cluster config
└── docs/
    ├── prompts/              Prompt templates used by the Architecture Builder
    └── room-visualizer.md    How the room visualizer works
```

### Conventions

- Import with the `@/` alias, which maps to the repo root (`@/lib/...`, `@/components/...`, `@/store/...`).
- Feature components live in `components/<feature>/`. Shared primitives live in `components/ui/`.
- Client state lives in `store/` (Zustand). Server-only logic lives in `lib/`.
- This Next.js version differs from older releases. Read `node_modules/next/dist/docs/` before changing framework APIs (see `AGENTS.md`).

---

## Database

The schema in `prisma/schema.prisma` is pulled from an existing database. It covers cities with regional cost indices, material, labour and builder rates, project history, builder quotes, users, enquiries and contact inquiries. The app currently reads and writes only `users` and `contact_inquiries`; the rate tables are kept for a future server-side cost API.

```bash
npx prisma generate      # also runs as part of `npm run build`
```

```bash
npx prisma db pull       # sync the schema from an existing database
```

---

## Deployment

**PM2 and Nginx (self-hosted)**

```bash
npm run build
```

```bash
pm2 start ecosystem.config.cjs
```

This starts two groups of workers, on ports 3000 and 3001, sharing the CPU cores. Then point Nginx at them with `deploy/nginx/load-balancer.conf`. It sends each request to the less busy group, tries the other if one is down, and caches static files and resized images in `/var/cache/nginx/web`.

- **Accounts need a database here.** Without `DATABASE_URL`, each worker keeps its own list of users, so sign-ins fail at random. API rate limits are also counted per worker.
- **Database connections:** each worker opens at most `DATABASE_POOL_SIZE` (default 5). Workers × that number must stay under PostgreSQL's limit, 100 by default.

**CDN (optional)**

- Simplest: put the whole domain behind a CDN such as Cloudflare. Pages, images and scripts already send the right caching headers. Keep the `_rsc` query parameter in the cache key, and never cache `/api/` or `/dashboard`. After each deploy, clear the CDN's cached pages.
- Or serve only the JavaScript, CSS and fonts from a CDN: set `CDN_URL` before `npm run build`, with the CDN pulling from this site.
- Files in `public/` are cached for a year, so give a changed picture a new file name.

**Vercel:** import the repo and set the environment variables above.

Security headers (CSP, HSTS, X-Frame-Options and others) and static-asset caching are set in `next.config.ts`.

---

## Utilities

- `npm run build:iso-room`: regenerates `public/hero/isometric-room.svg`, the isometric room drawing behind the home page hero, from `scripts/iso-room/build.mjs`. Run it after changing the room's geometry or line colours. `npm run audit:iso-room` does the same and also checks the geometry (no part passing through another, every part supported, correct draw order).
- `visualizer-api/scripts/build_demo.py`: rebuilds the room visualizer's sample pictures in `public/visualizer/`. See [visualizer-api/README.md](visualizer-api/README.md).
- `npm run optimize:images`: run this after adding images to `public/`. It writes `.webp` copies next to the originals and compresses files over 100 KB. It needs `sharp` (`npm i -D sharp` if it is missing).
- `swift scripts/extract-foreground.swift`: macOS only. Run it from the repo root. It cuts the foreground out of each photo in `assets/raw/wood/` and writes PNGs to `assets/raw/extracted_vision_raw/`.
