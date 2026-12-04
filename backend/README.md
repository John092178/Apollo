# Apollo backend

This is the backend scaffold for the Apollo music app. It is intentionally separate from the Vite frontend so the existing React app is untouched.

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
│   │   └── store.ts           # Temporary in-memory data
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

When you are ready to wire Apollo's frontend to this API:

1. Add `VITE_API_URL=http://localhost:4000/api` to the frontend `.env`.
2. Create a small `src/lib/api.ts` in the frontend.
3. Replace static imports from `src/data/tracks.ts` with fetched data.
4. Keep the existing pages and components; only swap their data source.

No frontend files were changed by this scaffold.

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
