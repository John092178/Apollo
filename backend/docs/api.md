# Apollo API

Base URL in development: `http://localhost:4000/api`

Health check: `GET http://localhost:4000/health`

## Response shape

Successful responses use an envelope:

```json
{
  "data": {},
  "meta": {}
}
```

Errors use:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Track not found"
  }
}
```

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/auth/me` | Returns the demo user when a Bearer token is supplied |
| POST | `/auth/register` | Scaffold only, returns `501` |
| POST | `/auth/login` | Scaffold only, returns `501` |
| GET | `/catalog/tracks` | Paginated track list (`?page=1&limit=20`) |
| GET | `/catalog/tracks/:id` | Single track |
| GET | `/catalog/genres` | Mood and genre tiles |
| GET | `/catalog/mixes` | Nightly mixes |
| GET | `/catalog/albums` | Albums in the demo library |
| GET | `/live/tracks` | Fetches 30-second preview tracks from Deezer into the store |
| GET | `/library/liked` | Liked tracks |
| PUT | `/library/liked/:id` | Like a track |
| DELETE | `/library/liked/:id` | Unlike a track |
| GET | `/library/recent` | Recently played tracks |
| POST | `/library/recent/:id` | Record a play |
| GET | `/playlists` | List playlists |
| GET | `/playlists/:id` | Playlist with its tracks |
| POST | `/playlists` | Create an in-memory playlist |
| POST | `/playlists/:id/tracks` | Add tracks to a playlist |
| DELETE | `/playlists/:id/tracks/:trackId` | Remove a track from a playlist |
| PATCH | `/playlists/:id` | Scaffold only, returns `501` |
| GET | `/search?q=moon` | Search tracks, playlists, mixes, and genres |
| GET | `/stream/:id` | Returns an object-storage URL when `S3_BUCKET` is set |

## Current implementation status

- Routes currently read/write an in-memory store in `src/data/store.ts`.
- `GET /live/tracks` calls the Deezer search API, caches previews for 10 minutes, and upserts the tracks plus a `live-previews` playlist into the store.
- PostgreSQL schema and seed SQL are provided in `db/`.
- `src/db/client.ts` is ready for the first database-backed route.
- Auth is scaffolded; replace `src/modules/auth/auth.service.ts` before production.
- Streaming returns a URL only when object-storage env vars are configured.
