import type { Album, Catalog, Genre, Mix, Playlist, Track } from "../lib/api"
import {
  discoveries,
  libraryAlbums,
  likedSongs,
  moonlitTracks,
  nightlyMixes,
  recentlyPlayed,
  searchGenres,
} from "./tracks"

type SourceTrack = {
  title: string
  artist: string
  image: string
  alt: string
  album?: string
  duration?: string
  liked?: boolean
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function toSeconds(duration: string) {
  const [minutes, seconds] = duration.split(":").map(Number)
  return minutes * 60 + seconds
}

const sources: SourceTrack[] = [
  ...recentlyPlayed,
  ...likedSongs,
  ...moonlitTracks,
]

const details = new Map<string, SourceTrack>()
for (const track of [...likedSongs, ...moonlitTracks] as SourceTrack[]) {
  if (!details.has(track.title)) details.set(track.title, track)
}

const likedTitles = new Set(likedSongs.map((track) => track.title))
const seen = new Set<string>()

const tracks: Track[] = []
for (const source of sources) {
  const id = slugify(source.title)
  if (seen.has(id)) continue
  seen.add(id)

  const detail = details.get(source.title)
  const duration = source.duration || detail?.duration || "4:00"

  tracks.push({
    id,
    title: source.title,
    artist: source.artist,
    album: source.album || detail?.album || "Single",
    duration,
    durationSeconds: toSeconds(duration),
    image: source.image,
    alt: source.alt,
    liked: likedTitles.has(source.title),
    storageKey: `tracks/${id}.m4a`,
  })
}

const trackByTitle = new Map(tracks.map((track) => [track.title, track]))
const idsFor = (titles: string[]) =>
  titles
    .map((title) => trackByTitle.get(title)?.id)
    .filter((id): id is string => Boolean(id))
const rotating = (offset: number, count = 5) =>
  tracks.slice(offset, offset + count).map((track) => track.id)

const createdAt = "2026-01-01T00:00:00.000Z"

const playlists: Playlist[] = [
  {
    id: "moonlit-melodies",
    title: "Moonlit Melodies",
    description:
      "Slow down with dreamy textures, mellow rhythms, and songs that glow after dark.",
    image:
      "https://images.unsplash.com/photo-1611361513918-eee28c9d96a4?auto=format&fit=crop&w=600&q=88",
    alt: "Moonlit Melodies playlist cover",
    match: "Made for you",
    ownerId: "demo-user",
    trackIds: idsFor(moonlitTracks.map((track) => track.title)),
    createdAt,
    updatedAt: createdAt,
  },
  ...discoveries.map((playlist, index) => ({
    id: slugify(playlist.title),
    title: playlist.title,
    description: playlist.description,
    image: playlist.image,
    alt: playlist.alt,
    match: playlist.match,
    ownerId: "demo-user",
    trackIds: rotating(index * 3),
    createdAt,
    updatedAt: createdAt,
  })),
]

const mixes: Mix[] = nightlyMixes.map((mix, index) => ({
  id: slugify(mix.title),
  title: mix.title,
  artists: mix.artists,
  image: mix.image,
  number: Number(mix.number),
  trackIds: rotating(index * 2),
}))

const genres: Genre[] = searchGenres.map((genre) => ({
  id: slugify(genre.name),
  name: genre.name,
  image: genre.image,
  alt: genre.alt,
}))

const albums: Album[] = libraryAlbums.map((album) => ({
  id: slugify(album.title),
  title: album.title,
  artist: album.artist,
  image: album.image,
  alt: album.alt,
}))

export const staticCatalog: Catalog = {
  tracks,
  playlists,
  mixes,
  genres,
  albums,
  likedIds: likedSongs
    .map((track) => trackByTitle.get(track.title)?.id)
    .filter((id): id is string => Boolean(id)),
  recentIds: recentlyPlayed
    .map((track) => trackByTitle.get(track.title)?.id)
    .filter((id): id is string => Boolean(id)),
}
