# Apollo backend

This is the backend scaffold for the Apollo music app. It runs as a separate Fastify service; the React frontend calls it through Vite's `/api` dev proxy.

## Stack

- TypeScript
- Node.js
- Fastify
- Zod validation
- PostgreSQL via `pg`
- Object storage URLs for audio streaming

## Run locally

```bash
cd backend
cp env.example .env
pnpm install
pnpm dev
```

The API will be available at `http://localhost:4000`.

Health check:

```bash
curl http://localhost:4000/health
```

No database or `.env` file is required for the dummy API: routes read the in-memory store in `src/data/store.ts`, and `src/config/env.ts` provides development defaults. Data resets whenever the server restarts.

`pnpm` is pinned in `package.json` (`packageManager`), so Corepack will use the right version. If `pnpm` is not on your PATH, run the same commands with `corepack pnpm ...`.

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Runs the API with hot reload |
| `pnpm build` | Compiles TypeScript into `dist/` |
| `pnpm start` | Runs the compiled build |
| `pnpm typecheck` | Type-checks without emitting files |
| `pnpm seed` | Seeds PostgreSQL using `db/seed.sql` |

## Folder map

```txt
backend/
├── db/
│   ├── migrations/
│   │   └── 001_init.sql       # PostgreSQL schema
│   └── seed.sql               # Sample tracks and genres
├── docs/
│   └── api.md                 # Endpoint reference
├── src/
│   ├── app.ts                 # Fastify app setup
│   ├── server.ts              # Entry point + graceful shutdown
│   ├── config/
│   │   └── env.ts             # Validated environment variables
│   ├── data/
│   │   ├── catalog.json       # Dummy catalog shared with the UI
│   │   └── store.ts           # In-memory store + helpers
│   ├── db/
│   │   ├── client.ts          # PostgreSQL connection pool
│   │   └── seed.ts            # Seed runner
│   ├── middleware/
│   │   ├── auth.ts            # Private-route guard scaffold
│   │   ├── error-handler.ts   # Consistent error responses
│   │   └── not-found.ts       # 404 handler
│   ├── modules/
│   │   ├── auth/              # Login/register/me scaffold
│   │   ├── catalog/           # Tracks, genres, mixes
│   │   ├── library/           # Liked songs + recently played
│   │   ├── live/              # Deezer preview-track fetch + cache
│   │   ├── playlists/         # Playlist CRUD scaffold
│   │   ├── search/            # Search across all content
│   │   └── streaming/         # Audio URL generation
│   ├── routes/
│   │   └── index.ts           # Registers all module routes
│   └── shared/
│       ├── errors.ts          # ApiError + error helpers
│       ├── pagination.ts      # Page/limit parsing
│       └── types.ts           # Shared domain types
├── Dockerfile
├── docker-compose.yml
├── env.example
├── package.json
└── tsconfig.json
```

## Connecting the React app

The frontend is already wired to this API:

1. `vite.config.ts` proxies `/api` to `http://localhost:4000` (override with `API_PROXY_TARGET`).
2. `src/lib/api.ts` in the frontend wraps the endpoints and envelopes.
3. Pages fetch catalog, library, playlists, and search data; likes, plays, playlist creation, and track add/remove write back to this API.
4. `GET /api/live/tracks` fetches real Deezer preview audio and adds a **Live API Previews** playlist, which the frontend plays through an actual `<audio>` element.
5. If the API is offline, the UI keeps working from the bundled fallback in `src/data/catalog.ts`.

Set `VITE_API_URL` only if you want the frontend to call a different origin directly.

## Docker

```bash
docker compose up --build
```

This starts the API on port `4000` and PostgreSQL on port `5432`.

## Next implementation steps

1. Add real password hashing and JWT verification.
2. Move `src/data/store.ts` reads into SQL queries using `getPool()`.
3. Apply `db/migrations/001_init.sql`.
4. Add signed object-storage URLs with expiry.
5. Add recommendation endpoints once listening events exist.
