# Travel Insights

Smart travel discovery and budgeting — find holiday destinations, compare flights and hotels via Amadeus, and build personalised savings plans.

## Stack

- **Next.js 16** (App Router) + React 19 + Tailwind CSS 4
- **PostgreSQL** + Prisma ORM
- **Clerk** authentication
- **Amadeus** Self-Service APIs (flights & hotels)

## Prerequisites

- Node.js 20+
- pnpm
- PostgreSQL database ([Neon](https://neon.tech) free tier works well)
- [Clerk](https://clerk.com) application
- [Amadeus for Developers](https://developers.amadeus.com) test API keys

## Local setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `CLERK_WEBHOOK_SECRET` | Clerk webhook signing secret |
| `AMADEUS_API_KEY` | Amadeus API key (test environment) |
| `AMADEUS_API_SECRET` | Amadeus API secret |
| `AMADEUS_HOST` | `https://test.api.amadeus.com` for local dev |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` |

### 3. Database

```bash
pnpm db:push
pnpm db:seed
```

Or with migrations:

```bash
pnpm db:migrate
pnpm db:seed
```

### 4. Clerk webhook (optional but recommended)

Use [ngrok](https://ngrok.com) or similar to expose localhost, then add a webhook in Clerk pointing to:

```
POST https://your-tunnel.ngrok.io/api/auth/webhook
```

Events: `user.created`, `user.updated`, `user.deleted`

### 5. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## MVP features

- **Destinations** — browse and favourite countries/cities
- **Travel quiz** — budget, style, pace → personality type
- **Discover** — weighted recommendation engine
- **Best time to visit** — climate, crowd, and price index per month
- **Trip builder** — Amadeus flight & hotel search, add to trip
- **Budget** — itemised breakdown with buffer
- **Savings tracker** — monthly plan, milestones, contributions

## API routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/destinations` | GET | List/search destinations |
| `/api/favorites` | GET/POST | Favourites |
| `/api/recommendations` | GET | Personalised picks |
| `/api/best-time` | GET | Best time analysis |
| `/api/flights/search` | GET | Amadeus flights |
| `/api/hotels/search` | GET | Amadeus hotels |
| `/api/trips` | GET/POST | Trips CRUD |
| `/api/trips/[id]` | GET/POST/DELETE | Trip items |
| `/api/budget` | GET/POST | Budget calculation |
| `/api/savings` | GET/POST | Savings plan |

## Deploy to Vercel

1. Push to GitHub and import in [Vercel](https://vercel.com).
2. Add all environment variables from `.env.example`.
3. Use production Amadeus host: `https://api.amadeus.com`.
4. Attach [Neon](https://neon.tech) for `DATABASE_URL`.
5. Set Clerk production URLs and webhook to `https://your-app.vercel.app/api/auth/webhook`.
6. Run migrations against production DB: `pnpm db:push` or `pnpm db:migrate`.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Generate Prisma client & build |
| `pnpm db:seed` | Seed countries & destinations |
| `pnpm db:studio` | Open Prisma Studio |

## Mobile & App Store readiness

This app is built **mobile-first** for wrapping with Capacitor, PWA Builder, or similar:

| Requirement | Implementation |
|-------------|----------------|
| Mobile UI | Bottom tab bar, safe-area insets, 44px touch targets, app-style cards |
| Offline | Service worker (`public/sw.js`), localStorage cache, offline banner |
| Native navigation | Bottom tabs, back button in header, edge swipe-back on trip screens |
| Icons & splash | `public/icons/*`, `apple-touch-icon.png`, in-app splash — run `pnpm icons` after changing `icon.svg` |
| Privacy | Public [`/privacy`](/privacy) — link from profile & sign-up |
| Push notifications | **Not used** — disclosed on profile screen and in privacy policy |

### Add to home screen / wrap as native app

1. Deploy to HTTPS (required for service worker).
2. Use `manifest.json` + generated PNG icons for store submission.
3. For iOS: configure `apple-mobile-web-app-capable` (set in root layout metadata).
4. Replace `privacy@travelinsights.app` in the privacy page before App Store review.

## Phase 2+ (planned)

Dream Trip Calculator, Price Drop Radar, Free-First Explorer, Season Switcher, Group Sync, Travel Moodboard, AI itineraries.
