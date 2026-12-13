import catalog from "./catalog.json"
import type { Album, Genre, Mix, Playlist, Track } from "../shared/types"

// Dummy data lives in catalog.json so the API and the frontend sample data
// stay easy to compare. Replace these reads with SQL queries in a later phase.
export const tracks = catalog.tracks as Track[]

export const playlists = catalog.playlists as Playlist[]

export const mixes = catalog.mixes as Mix[]

export const genres = catalog.genres as Genre[]

export const albums = catalog.albums as Album[]

export const likedTrackIds = new Set<string>(catalog.likedTrackIds)

export const recentlyPlayedIds: string[] = [...catalog.recentlyPlayedIds]
