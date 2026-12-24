# Product Requirements Document: Builder's Central

| | |
| --- | --- |
| **Product** | Builder's Central (package name `houseverse`) |
| **Version** | 0.1.0 (MVP / pre-production) |
| **Status** | In development |
| **Last updated** | 2026-12-23 |

---

## 1. Summary

Builder's Central is a web platform for builders, architects and real-estate developers in India. It covers two jobs:

1. **Selling property before it is built.** 3D walkthroughs, AI virtual staging, interactive floor plans, microsites and lead capture.
2. **Planning and costing construction.** Estimate requests handled by the team, and a materials procurement marketplace.

Today a builder buys these from separate vendors: a 3D agency, a staging service, a quantity surveyor, a procurement broker. Builder's Central puts them in one product, behind one login.

## 2. Problem

- Buyers struggle to picture a home that is still a floor plan or a bare shell, so sales cycles are long.
- 3D tours, staging and marketing content are costly and slow to get, and each comes from a different vendor.
- Early cost estimates are often wrong. Material, labour and approval costs vary a lot from city to city.
- Buying materials is fragmented, and prices are hard to see.

## 3. Goals and non-goals

**Goals**

- G1: A builder can publish an immersive, shareable property showcase (3D viewer, staged rooms, floor plans) without hiring an agency.
- G2: Every showcase captures leads, through the inquiry form or WhatsApp.
- G3: Pages rank well in search: server-rendered, structured data, sitemap, Core Web Vitals.

**Non-goals (for now)**

- Native mobile apps.
- Full ERP or site-execution management after ground-breaking.
- Real-time multi-user editing.

## 4. Target users

| Persona | Needs |
| --- | --- |
| **Builder / developer** (primary) | Market projects, capture leads, estimate and control costs, procure materials |
| **Architect / designer** | Showcase a portfolio, produce floor plans and renders, give clients quotes |
| **Realtor / agency** | Staged listings, tours and microsites for many properties |
| **Homeowner / buyer** | Explore properties, compare builders, estimate the cost of building a home |
| **Supplier / vendor** | List products, respond to RFQs, take orders (supplier portal) |
| **Admin** | Manage users, roles and platform data |

Roles in code, highest first: `Admin` > `Developer` > `Builder` > `Architect` > `User` > `Guest`.

## 5. Product modules and functional requirements

### 5.1 Marketing site and discovery
Routes: `/`, `/about`, `/services`, `/how-it-works`, `/explore`, `/category/[slug]`, `/niche/[slug]`, `/property/[id]`, `/contact`, legal pages.

- FR-1: The landing page shows features, services, the virtual-staging showcase, pricing, FAQ, customer stories and a video bento grid.
- FR-2: Category, niche and property pages are statically generated with JSON-LD and breadcrumbs.
- FR-3: Full-site search modal, cookie consent and a floating contact hub (WhatsApp, phone, email).
- FR-4: The contact form, Scope Explorer and pricing scope form save leads to `contact_inquiries` and return a reference number. If a lead cannot be saved, the visitor sees an error with a WhatsApp link holding their details.

### 5.2 Builder directory
Routes: `/builders`, `/builders/[id]`, `/builders/[id]/quote`, `/builders/dashboard`.

- FR-5: Browse, search and filter builders and professionals by category, city, starting price and experience, and compare up to three side by side, with verified badges, portfolio grids, reviews and project carousels.
- FR-6: Each profile shows services, project walkthroughs and reviews. Builders, architects and engineers also show one house from its drawings to the finished building.
- FR-7: Request a quote from a builder, saved to `contact_inquiries`. If it cannot be saved, the visitor sees an error with a WhatsApp link holding their details. Profiles also have a WhatsApp link to the business that names the builder.

### 5.3 Virtual staging
Routes: `/virtual-staging`, `/virtual-staging/room-visualizer`, `/virtual-staging/category/[slug]`, `/virtual-staging/furniture/[id]`.

- FR-8: Before/after comparison slider for rooms (living, kitchen, bedroom, dining, office, outdoor) in several styles: modern, Scandinavian, coastal, farmhouse, mid-century, luxury and industrial.
- FR-9: Furniture catalogue with search, sorting and 22 kinds of furniture and interior items, loading more pieces as the visitor scrolls. Each kind of furniture has its own category page, and each piece a page with its finishes, size, price and similar pieces.
- FR-10: `/virtual-staging` shows six rooms before and after staging, in up to five styles, with catalogue pieces that suit each room. Each room also has its own category page.
- FR-10a: One furniture cart shared by the virtual staging page, category pages and product pages (`store/useStagingCartStore.ts`, saved in the browser). Checkout saves an order request to `contact_inquiries` and takes no payment; the team confirms stock, delivery and payment afterwards.
- FR-10b: Room & Flooring Visualizer (`components/virtual-staging/RoomVisualizer.tsx`). The visitor picks a living room, bedroom, kitchen, dining room, home office or covered patio, then switches its floor (herringbone oak, matte terracotta or Calacatta marble indoors; teak decking, travertine or terracotta on the patio) and furniture style, with a crossfade, a Before/After toggle and a draggable comparison. A full view shows the picture across the whole screen, with shop icons on the furniture that offer the nearest catalogue piece (`lib/data/visualizerShop.ts`). Walls, ceiling and windows stay identical to the original, pixel for pixel. The sample rooms are pre-generated. An uploaded photo is generated live, using the chosen room type, by `visualizer-api/` and needs a fal.ai key. Design: [docs/room-visualizer.md](docs/room-visualizer.md).

### 5.4 3D viewer and tours
Routes: `/viewer/[id]`, `/tour/[id]`.

- FR-11: A three.js house scene with orbit, first-person, fly and guided navigation modes.
- FR-12: A material editor and toolbar for live finish changes.

### 5.5 Architecture Builder (AI)
Route: `/architecture-builder`. API: `POST /api/architect`.

- FR-13: Takes a product brief and runs six parallel AI "workers" (backend, database, AI infrastructure, DevOps, security, cost). A synthesis step then streams one Markdown blueprint.
- FR-14: Prompt templates live in `docs/prompts/`.

### 5.6 Procurement marketplace
Routes: `/procurement-marketplace` plus `discover`, `categories`, `products/[id]`, `suppliers`, `suppliers/[id]`, `nearby`, `rfq`, `cart`, `checkout`, `projects`, `price-intelligence`, `analytics`, `copilot`, `homerun`, `supplier-portal`.

- FR-15: Browse building materials and suppliers, including nearby shops. The landing page prices one material and quantity at every supplier that stocks it, with bulk rates, delivery charges and minimum orders applied (`components/procurement/PriceComparison.tsx`).
- FR-16: Cart and checkout. Checkout saves an order request to `contact_inquiries` and takes no payment. There is no order or delivery tracking yet.
- FR-17: Quote requests, saved to `contact_inquiries`; price intelligence and analytics on sample data.
- FR-18: A supplier application form, saved to `contact_inquiries`. All three forms, the contact form and the builder quote form share `components/ui/RequestForm.tsx` and show an error with a WhatsApp link if saving fails.

### 5.7 Accounts, dashboard and billing
Routes: `/auth/login`, `/auth/signup`, `/dashboard/*`, `/user/dashboard`, `/checkout`.

- FR-19: Email/password signup and sign-in, Google sign-in, and a guest session.
- FR-20: `/dashboard/*` requires a session. Billing, team, settings and new-project pages need a full (non-guest) account. Admin-only routes check the user's role.
- FR-21: The dashboard has projects, AI designer, analytics, team, billing and settings.
- FR-22: Plans are monthly or annual. `/checkout` takes a plan request (plan, extras, contact details), saves it to `contact_inquiries` and takes no payment. No payment provider is connected yet. `/dashboard/billing` says there is no active plan and links to that form, because no billing records are stored.

## 6. Pricing (current)

| Plan | Monthly (INR) | Notes |
| --- | --- | --- |
| Starter | 5,890 | Builder profile, 20 projects, 1 microsite, 3D viewer, lead inbox |
| Growth | 14,999 | More properties, staging and analytics |
| Pro Agency | 59,999 | Multi-property and agency features |

Annual billing gives about two months free. Add-on services include a premium 3D showcase, 360° HDR tour, interactive floor plan, an AI staging pack (5 rooms), a 4K drone shoot, exterior CGI and an SEO/GEO suite. Source: `lib/data/pricing-data.ts`.

## 7. Non-functional requirements

| Area | Requirement |
| --- | --- |
| **Performance** | Good Core Web Vitals scores. AVIF/WebP images, lazily loaded sections, listing pages built ahead of time, 1-year immutable caching for static assets, optional CDN, gzip compression |
| **Security** | httpOnly JWT cookies with access and refresh tokens, bcrypt hashing, Zod input validation, API rate limiting, strict security headers (CSP, HSTS, X-Frame-Options DENY, nosniff, Permissions-Policy) |
| **SEO** | Server rendering, dynamic `sitemap.ts` and `robots.ts`, canonical URLs, Open Graph and Twitter cards, JSON-LD, search-console verification |
| **Resilience** | Runs without a database: auth falls back to an in-memory store |
| **Scalability** | Stateless app behind Nginx least-connections load balancing, with PM2 workers on every CPU core in two groups, and a capped database pool per worker |
| **Accessibility** | Keyboard-reachable modals, sufficient contrast, reduced-motion friendly animation |

## 8. Technology stack

### Frontend
| Concern | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) | SSR/SSG for SEO, file-based routing, route handlers for the API |
| UI runtime | React 19 | Server Components and modern hooks |
| Language | TypeScript 5 (strict) | Type safety across UI and API |
| Styling | Tailwind CSS 4 | Utility-first and fast to iterate |
| Motion | Framer Motion 12, Lenis | Smooth, polished interactions |
| 3D | three.js, React Three Fiber, Drei | House viewer in the browser |
| State | Zustand 5 | Small, hook-based stores |
| Icons | lucide-react | One consistent icon set |
| Content | react-markdown, remark-gfm | Renders AI-generated blueprints |
| Fonts | `next/font` (Inter, Instrument Serif, JetBrains Mono) | Self-hosted, with no layout shift |

### Backend
| Concern | Choice | Why |
| --- | --- | --- |
| API | Next.js route handlers (`app/api`) | One deployable unit |
| Request middleware | `proxy.ts` | Auth, guest and role checks before rendering |
| Database | PostgreSQL | Relational rate and cost data |
| ORM | Prisma 5 | Type-safe queries and schema introspection |
| Auth | `jose` (JWT), `bcryptjs`, Google OAuth | Edge-compatible tokens, no vendor lock-in |
| Validation | Zod 4 | Shared schemas |
| AI | Vercel AI SDK with OpenAI (`gpt-4o-mini`) | Streaming, parallel generation |
| Room visualizer | FastAPI (Python), Pillow, OpenCV, fal.ai models | Image compositing and segmentation tooling is strongest in Python |

### Infrastructure and tooling
| Concern | Choice |
| --- | --- |
| Process manager | PM2 cluster mode (`ecosystem.config.cjs`) |
| Reverse proxy / LB | Nginx (`deploy/nginx/load-balancer.conf`) |
| Alternative hosting | Vercel |
| CI | GitHub Actions: `npm audit` and the Claude Code security review |
| Lint / types | ESLint 9 (`eslint-config-next`), `tsc --noEmit` |
| Asset pipeline | `scripts/optimize-images.js` (sharp → WebP), `scripts/extract-foreground.swift` (macOS Vision cut-outs) |

## 9. Data model (PostgreSQL)

| Table | Purpose |
| --- | --- |
| `cities` | Regional cost indices and base rates for each quality tier |
| `material_rates`, `material_history` | Material prices by city and tier, with history |
| `labour_rates` | Daily labour rates by trade and city |
| `builder_rates`, `builder_quotes` | Builder rate cards and quotes |
| `project_history` | Estimated vs. final cost, for calibrating future estimates |
| `users`, `enquiries` | Accounts and user enquiries |
| `contact_inquiries` | Leads from the public site |

## 10. Success metrics

- Showcase → lead conversion rate (inquiry and WhatsApp clicks).
- Cost estimate accuracy: variance between estimated and final cost in `project_history`.
- Weekly active builders and number of published showcases.
- Free/guest → paid plan conversion.
- Lighthouse performance ≥ 90 on key landing pages.

## 11. Known gaps and next steps

- Several modules (procurement, builder directory) still run on demo data in `lib/data` and Zustand stores. They need persistent APIs.
- There is no self-serve cost estimator. The city, material and labour rate tables in the database are not used yet.
- The Architecture Builder depends on OpenAI. The prompt templates aim for a self-hosted (Ollama/vLLM) path.
- The room visualizer's live generation has only been tested with the image provider mocked. Segmentation prompts and ControlNet strength need tuning on real photos.
- There is no automated test suite for the Next.js app yet (`visualizer-api/` has one). Add unit tests for auth, and end-to-end tests for the main flows.
- The lint backlog includes `no-explicit-any`, `set-state-in-effect` and `<img>` → `next/image`.
