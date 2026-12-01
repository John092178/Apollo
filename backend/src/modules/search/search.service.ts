import { genres, mixes, playlists, tracks } from "../../data/store"
import type { Genre, Mix, Playlist, Track } from "../../shared/types"

export type SearchResults = {
  tracks: Track[]
  playlists: Playlist[]
  mixes: Mix[]
  genres: Genre[]
}

export function searchEverything(rawQuery: string): SearchResults {
  const query = rawQuery.trim().toLowerCase()

  if (!query) {
    return { tracks: [], playlists: [], mixes: [], genres: [] }
  }

  return {
    tracks: tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query) ||
        track.album.toLowerCase().includes(query),
    ),
    playlists: playlists.filter(
      (playlist) =>
        playlist.title.toLowerCase().includes(query) ||
        playlist.description.toLowerCase().includes(query),
    ),
    mixes: mixes.filter(
      (mix) =>
        mix.title.toLowerCase().includes(query) ||
        mix.artists.toLowerCase().includes(query),
    ),
    genres: genres.filter((genre) => genre.name.toLowerCase().includes(query)),
  }
}
