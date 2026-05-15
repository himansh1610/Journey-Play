# JourneyPlay

India's first B2B travel-tech SaaS platform — turns every bus/train/airline journey into an entertainment + local advertising experience. Operators issue QR tickets, travelers scan to access free OTT content, and local businesses advertise directly to travelers on-route.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/journey-play run dev` — run the frontend (port 21274, proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + Tailwind CSS + shadcn/ui + Framer Motion + Recharts
- Routing: React Router v6 (BrowserRouter with `BASE_URL` basename)
- State: Zustand (`useAuthStore` with role-based access)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)
- Build: esbuild (CJS bundle for API server)

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for the API contract
- `lib/api-zod/src/generated/api.ts` — generated Zod schemas (do not edit)
- `lib/api-client-react/src/generated/api.ts` — generated React Query hooks (do not edit)
- `lib/db/src/schema/` — Drizzle ORM table definitions (operators, routes, journeys, tickets, content_packages, businesses, ads, journey_sessions, plans, profiles)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/journey-play/src/pages/` — React page components by portal
- `artifacts/journey-play/src/components/layout/` — Portal layouts (Operator, Business, Admin, Traveler)
- `artifacts/journey-play/src/lib/store.ts` — Zustand auth store

## Architecture decisions

- **QR-first activation**: Travelers scan a QR code on their ticket to get a `qr_token`. The `/api/tickets/verify-qr` endpoint validates it, creates a `journey_session`, and returns session metadata. No login required for traveler flow.
- **Multi-portal single SPA**: All 4 portals (Operator, Business, Admin, Traveler) are served from one React app with role-based route guards via `ProtectedRoute` + Zustand.
- **Contract-first API**: OpenAPI spec in `lib/api-spec` drives both server Zod validation and client React Query hooks via Orval codegen.
- **Rich seed data**: 5 operators, 8 routes, 8 journeys, 5 tickets (with QR tokens), 10 content packages, 8 businesses, 4 ads, 4 plans, 4 profiles seeded for demo use.
- **In-memory token store**: Auth tokens stored in-memory in `artifacts/api-server/src/routes/auth.ts`. For production, migrate to Redis or DB-backed sessions.

## Product

- **Operator Dashboard** (`/operator/*`): Fleet management — manage routes, journeys, tickets; issue QR codes; view traveler analytics and revenue stats.
- **Traveler Experience** (`/journey/*`): Mobile-first entertainment portal — scan QR to activate, watch free OTT content (30 min free), upgrade for more, discover nearby businesses and offers.
- **Business Dashboard** (`/business/*`): Local business ad platform — create geo-targeted ads aimed at travelers on specific routes, track impressions/clicks/CTR.
- **Super Admin Panel** (`/admin/*`): Platform management — onboard operators, manage content packages, configure subscription plans, view platform-wide analytics.
- **Public pages** (`/`, `/pricing`, `/demo`): Marketing landing page with product features, pricing tiers, and an interactive demo.

## Demo credentials / shortcuts

- Demo QR tokens: `JP-DEMO001ABCDEF12`, `JP-DEMO002BCDEF123`, `JP-DEMO003CDEF1234`
- Demo profiles seeded in DB: `admin@journeyplay.in` (super_admin), `admin@bharatbus.in` (operator), `manager@hwydhaba.in` (business), `traveler@example.com` (traveler)
- Role switcher: Bottom-left "Demo Mode" links in each sidebar let you jump between portals without logging in.

## User preferences

- India-first, mobile-optimized design
- Futuristic dark theme with cyan (`#00D4FF`) and purple (`#7C3AED`) accents
- Glassmorphism cards, grid dot background
- Google Fonts: Sora (headings), Inter (body), JetBrains Mono (code/numbers)

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after editing `openapi.yaml` before editing route handlers.
- The API server bundles everything with esbuild — restart the workflow after any route file change.
- `react-router-dom` and `zustand` are in `dependencies` (not `devDependencies`) in `journey-play/package.json`.
- Drizzle `db.$count()` helper may not accept a second `where` arg in some builds — use `count()` with `.where()` on a separate query instead.
- The `analytics/operator/:id` endpoint uses operationId `fetchOperatorAnalytics` (not `getOperatorAnalytics`) to avoid a TypeScript Params type name collision in Orval codegen.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See `lib/api-spec/openapi.yaml` for the full API surface (operators, routes, journeys, tickets, content, businesses, ads, sessions, analytics, plans, recommendations, auth)
