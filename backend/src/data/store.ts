import type { Genre, Mix, Playlist, Track } from "../shared/types"

export const tracks: Track[] = [
  {
    id: "midnight-reverie",
    title: "Midnight Reverie",
    artist: "Luna Vale",
    album: "Moonlit Melodies",
    duration: "3:58",
    durationSeconds: 238,
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&q=88",
    alt: "Street light silhouetted against a purple evening sky",
    liked: true,
    storageKey: "tracks/midnight-reverie.m4a",
  },
  {
    id: "soft-horizons",
    title: "Soft Horizons",
    artist: "Elian Roads",
    album: "Afterglow",
    duration: "4:12",
    durationSeconds: 252,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=88",
    alt: "Warm sunset light above a soft layer of clouds",
    liked: true,
    storageKey: "tracks/soft-horizons.m4a",
  },
  {
    id: "quiet-hours",
    title: "Quiet Hours",
    artist: "Nocturne",
    album: "Low Light",
    duration: "3:31",
    durationSeconds: 211,
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=88",
    alt: "Bright full moon floating in a deep night sky",
    liked: true,
    storageKey: "tracks/quiet-hours.m4a",
  },
  {
    id: "drift",
    title: "Drift",
    artist: "Sable Coast",
    album: "Blue Hour",
    duration: "4:45",
    durationSeconds: 285,
    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=600&q=88",
    alt: "A solitary figure standing by the sea at dusk",
    liked: true,
    storageKey: "tracks/drift.m4a",
  },
  {
    id: "velvet-skies",
    title: "Velvet Skies",
    artist: "Aster Bloom",
    album: "Dream Pop",
    duration: "3:47",
    durationSeconds: 227,
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=88",
    alt: "Layered purple hills beneath a glowing gradient sky",
    liked: false,
    storageKey: "tracks/velvet-skies.m4a",
  },
  {
    id: "afterglow",
    title: "Afterglow",
    artist: "Mira Sol",
    album: "Warm Synths",
    duration: "4:03",
    durationSeconds: 243,
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=600&q=88",
    alt: "A smooth purple and orange shape on a dark background",
    liked: false,
    storageKey: "tracks/afterglow.m4a",
  },
]

export const playlists: Playlist[] = [
  {
    id: "moonlit-melodies",
    title: "Moonlit Melodies",
    description: "Soft, cinematic sounds for the hours after dark.",
    image:
      "https://images.unsplash.com/photo-1611361513918-eee28c9d96a4?auto=format&fit=crop&w=600&q=88",
    alt: "Moonlit Melodies playlist cover",
    ownerId: "demo-user",
    trackIds: [
      "midnight-reverie",
      "soft-horizons",
      "quiet-hours",
      "drift",
      "velvet-skies",
      "afterglow",
    ],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "velvet-skies-playlist",
    title: "Velvet Skies",
    description: "Dream pop and soft electronic textures.",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=88",
    alt: "Layered purple hills beneath a glowing gradient sky",
    ownerId: "demo-user",
    trackIds: ["velvet-skies", "soft-horizons"],
    createdAt: "2026-01-02T00:00:00.000Z",
    updatedAt: "2026-01-02T00:00:00.000Z",
  },
]

export const mixes: Mix[] = [
  {
    id: "indigo-mix",
    title: "Indigo Mix",
    artists: "Luna Vale, Nocturne, Sable Coast",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=600&q=88",
    number: 1,
  },
  {
    id: "violet-mix",
    title: "Violet Mix",
    artists: "Aster Bloom, Mira Sol",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=88",
    number: 2,
  },
]

export const genres: Genre[] = [
  {
    id: "midnight-chill",
    name: "Midnight Chill",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=88",
    alt: "Soft moonlight over a dreamy landscape",
  },
  {
    id: "deep-focus",
    name: "Deep Focus",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=88",
    alt: "Sheet music open on a piano",
  },
  {
    id: "ambient",
    name: "Ambient",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=88",
    alt: "Purple mountains and stars in a blue night landscape",
  },
]

export const likedTrackIds = new Set<string>([
  "midnight-reverie",
  "soft-horizons",
  "quiet-hours",
  "drift",
])

export const recentlyPlayedIds: string[] = [
  "midnight-reverie",
  "soft-horizons",
  "quiet-hours",
  "drift",
]
