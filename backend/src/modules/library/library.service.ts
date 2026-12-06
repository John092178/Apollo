import { likedTrackIds, recentlyPlayedIds, tracks } from "../../data/store"
import type { Track } from "../../shared/types"

export function getLikedTracks(): Track[] {
  return tracks
    .filter((track) => likedTrackIds.has(track.id))
    .map((track) => ({ ...track, liked: true }))
}

export function likeTrack(id: string): boolean {
  if (!tracks.some((track) => track.id === id)) return false
  likedTrackIds.add(id)
  return true
}

export function unlikeTrack(id: string): boolean {
  return likedTrackIds.delete(id)
}

export function getRecentlyPlayed(): Track[] {
  return recentlyPlayedIds
    .map((id) => tracks.find((track) => track.id === id))
    .filter((track): track is Track => Boolean(track))
}

export function recordPlay(id: string): boolean {
  if (!tracks.some((track) => track.id === id)) return false

  const next = [id, ...recentlyPlayedIds.filter((item) => item !== id)]
  recentlyPlayedIds.splice(0, recentlyPlayedIds.length, ...next.slice(0, 20))

  return true
}
