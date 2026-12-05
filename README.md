# Apollo

A dark, night-themed music player UI designed in Figma Make and built with React 19, Vite and Tailwind CSS v4.

## Features
- Home with hero playlist, recently played and recommendations
- Sidebar navigation, top bar and persistent player bar
- Working playback controls (play/pause, previous/next, shuffle, repeat, seek, volume, queue)
- Search, library, liked songs, playlists, mixes, albums and mood pages backed by the dummy API
- Like/unlike, create playlists, add/remove tracks and add-to-playlist actions
- Real audio playback from Deezer's API in the **Live API Previews** playlist
- Planned: desktop app with Tauri, local music library, ML recommendations

## Getting started
    pnpm install
    pnpm dev:all

Then open http://localhost:8443. `dev:all` starts both the Vite frontend and the Fastify API and stops both when you press Ctrl+C.

If you prefer separate terminals, run `pnpm dev` here for the frontend and follow the backend steps below.

## Dummy backend API

The repo includes an in-memory Fastify API in `backend/` for tracks, playlists, mixes, genres, albums, liked songs, recently played and search. The UI calls it through `src/lib/api.ts` and falls back to bundled sample data from `src/data/catalog.ts` when the API is offline.

Run it in a second terminal:

    cd backend
    pnpm install
    pnpm dev

The API listens on http://localhost:4000. Health check: http://localhost:4000/health. Resources live under `/api` (see `backend/docs/api.md`).

The Vite dev server proxies `/api` to `http://localhost:4000`, so frontend code can call relative URLs such as `/api/catalog/tracks` without CORS or an env file. Override the target with `API_PROXY_TARGET` if needed.

No database is required for this dummy API; data is held in memory and resets when the server restarts. If `pnpm` is not on your PATH, use `corepack pnpm install` and `corepack pnpm dev` instead.

`GET /api/live/tracks` fetches 30-second preview MP3s from the Deezer API and adds them to the in-memory store as a **Live API Previews** playlist. This needs an internet connection, and the UI's player uses a real `<audio>` element for those tracks. The bundled demo tracks keep the rest of the app usable when the API is offline.

## Tech stack
React 19 · TypeScript · Vite · Tailwind CSS v4

## License
MIT
