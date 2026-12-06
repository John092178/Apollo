import { playlists, tracks } from "../../data/store"
import type { Playlist, Track } from "../../shared/types"

export function listPlaylists(): Playlist[] {
  return playlists
}

export function getPlaylist(id: string): Playlist | undefined {
  return playlists.find((playlist) => playlist.id === id)
}

export function getPlaylistWithTracks(
  id: string,
): (Playlist & { tracks: Track[] }) | undefined {
  const playlist = getPlaylist(id)
  if (!playlist) return undefined

  const playlistTracks = playlist.trackIds
    .map((trackId) => tracks.find((track) => track.id === trackId))
    .filter((track): track is Track => Boolean(track))

  return { ...playlist, tracks: playlistTracks }
}

export function createPlaylist(input: {
  title: string
  description?: string
  ownerId?: string
}): Playlist {
  const now = new Date().toISOString()
  const playlist: Playlist = {
    id: `${input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
    title: input.title,
    description: input.description ?? "",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=88",
    alt: `${input.title} playlist cover`,
    ownerId: input.ownerId ?? "demo-user",
    trackIds: [],
    createdAt: now,
    updatedAt: now,
  }

  playlists.push(playlist)
  return playlist
}
