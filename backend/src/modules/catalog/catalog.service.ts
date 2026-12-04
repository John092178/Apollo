import { albums, genres, mixes, tracks } from "../../data/store"
import type { Album, Genre, Mix, Track } from "../../shared/types"

export function listTracks(): Track[] {
  return tracks
}

export function getTrack(id: string): Track | undefined {
  return tracks.find((track) => track.id === id)
}

export function listGenres(): Genre[] {
  return genres
}

export function listMixes(): Mix[] {
  return mixes
}

export function listAlbums(): Album[] {
  return albums
}
