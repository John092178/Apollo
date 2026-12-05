import { playlists, tracks } from "../../data/store"
import { ApiError } from "../../shared/errors"
import type { Track } from "../../shared/types"

type DeezerArtist = { name: string }
type DeezerAlbum = { title: string; cover_medium: string; cover_big?: string }
type DeezerResult = {
  id: number
  title: string
  artist: DeezerArtist
  album: DeezerAlbum
  preview?: string
}

const queries = [
  "Tycho Awake",
  "Nils Frahm Says",
  "Nujabes Feather",
  "Jinsang Affection",
  "Idealism Controlla",
  "Saib Sakura",
]
const cacheDurationMs = 10 * 60 * 1000

let cache: { fetchedAt: number; tracks: Track[] } | null = null

async function searchDeezer(query: string): Promise<DeezerResult[]> {
  const url = `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=2`

  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    headers: { Accept: "application/json" },
  })

  if (!response.ok) {
    throw new Error(`Deezer returned ${response.status}`)
  }

  const payload = (await response.json()) as { data?: DeezerResult[] }
  return payload.data ?? []
}

function upsertLiveTracks(liveTracks: Track[]) {
  for (const track of liveTracks) {
    const index = tracks.findIndex((existing) => existing.id === track.id)
    if (index >= 0) tracks[index] = { ...tracks[index], ...track }
    else tracks.push(track)
  }

  const playlistId = "live-previews"
  const trackIds = liveTracks.map((track) => track.id)
  const existing = playlists.find((playlist) => playlist.id === playlistId)
  const now = new Date().toISOString()

  if (existing) {
    existing.trackIds = trackIds
    existing.updatedAt = now
    return
  }

  playlists.unshift({
    id: playlistId,
    title: "Live API Previews",
    description:
      "Real 30-second previews fetched live from the Deezer API to prove audio playback works.",
    image:
      liveTracks[0]?.image ??
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=88",
    alt: "Live API previews cover",
    match: "Live from Deezer",
    ownerId: "demo-user",
    trackIds,
    createdAt: now,
    updatedAt: now,
  })
}

export async function getLiveTracks(): Promise<Track[]> {
  if (cache && Date.now() - cache.fetchedAt < cacheDurationMs) {
    upsertLiveTracks(cache.tracks)
    return cache.tracks
  }

  const results = await Promise.allSettled(queries.map(searchDeezer))
  const liveTracks: Track[] = []

  for (const result of results) {
    if (result.status !== "fulfilled") continue

    for (const item of result.value) {
      if (!item.preview) continue
      if (liveTracks.some((track) => track.id === `live-${item.id}`)) continue

      liveTracks.push({
        id: `live-${item.id}`,
        title: item.title,
        artist: item.artist.name,
        album: item.album.title,
        duration: "0:30",
        durationSeconds: 30,
        image: item.album.cover_big ?? item.album.cover_medium,
        alt: `${item.title} cover`,
        liked: false,
        audioUrl: item.preview,
        source: "live",
      })
      break
    }
  }

  if (liveTracks.length === 0) {
    throw new ApiError(
      503,
      "UPSTREAM_UNAVAILABLE",
      "Could not fetch preview tracks from Deezer",
    )
  }

  cache = { fetchedAt: Date.now(), tracks: liveTracks }
  upsertLiveTracks(liveTracks)
  return liveTracks
}
