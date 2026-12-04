export type Track = {
  title: string

  artist: string

  image: string

  alt: string
}

export type Discovery = {
  title: string

  description: string

  image: string

  alt: string

  match: string
}

export type NightlyMix = {
  number: string

  title: string

  artists: string

  image: string
}

export type PageId = "home" | "search" | "library" | "liked" | "recently-played" | "discover" | "nightly-mixes" | "albums" | "mood" | "playlist"

export type AppPage = {
  id: PageId

  title: string

  playlistId?: string
}

export const destinations = {
  home: { id: "home", title: "Home" },

  search: { id: "search", title: "Search" },

  library: { id: "library", title: "Your Library" },

  liked: { id: "liked", title: "Liked Songs" },

  recentlyPlayed: { id: "recently-played", title: "Recently played" },

  discover: { id: "discover", title: "Discover for you" },

  nightlyMixes: { id: "nightly-mixes", title: "Your nightly mixes" },

  albums: { id: "albums", title: "Albums" },

  moonlitMelodies: {
    id: "playlist",
    title: "Moonlit Melodies",
    playlistId: "moonlit-melodies",
  },
} as const satisfies Record<string, AppPage>

export function moodPage(title: string): AppPage {
  return { id: "mood", title }
}

export const moods = [
  "Midnight Chill",

  "Deep Focus",

  "Late Night Lo-Fi",

  "Sleep Soundscapes",
]

export const featuredPlaylist = {
  label: "Made for your night",

  description:
    "Slow down with dreamy textures, mellow rhythms, and songs that glow after dark.",

  meta: "32 tracks · 2 hr 18 min",
}

export const currentTrack = {
  title: "Midnight Reverie",

  artist: "Aria Sol",

  image:
    "https://images.unsplash.com/photo-1619045119136-349759036541?auto=format&fit=crop&w=160&q=88",

  alt: "Midnight Reverie cover",
}

export const recentlyPlayed: Track[] = [
  {
    title: "Midnight Reverie",

    artist: "Aria Sol",

    image:
      "https://images.unsplash.com/photo-1619045119136-349759036541?auto=format&fit=crop&w=600&q=88",

    alt: "Street light silhouetted against a purple evening sky",
  },

  {
    title: "Soft Horizons",

    artist: "Luna Coast",

    image:
      "https://images.unsplash.com/photo-1588864771943-0f8a0c0c04dd?auto=format&fit=crop&w=600&q=88",

    alt: "Warm sunset light above a soft layer of clouds",
  },

  {
    title: "Quiet Hours",

    artist: "Noah Vale",

    image:
      "https://images.unsplash.com/photo-1614989799749-6c1e704dca56?auto=format&fit=crop&w=600&q=88",

    alt: "Bright full moon floating in a deep night sky",
  },

  {
    title: "Drift",

    artist: "Mira Lane",

    image:
      "https://images.unsplash.com/photo-1651249098113-6b6c64c14a24?auto=format&fit=crop&w=600&q=88",

    alt: "A solitary figure standing by the sea at dusk",
  },
]

export const discoveries: Discovery[] = [
  {
    title: "Velvet Skies",

    description: "Dream pop and soft electronic",

    image:
      "https://images.unsplash.com/photo-1663970206537-2d24183b59c6?auto=format&fit=crop&w=600&q=88",

    alt: "Layered purple hills beneath a glowing gradient sky",

    match: "94% match",
  },

  {
    title: "Afterglow",

    description: "Warm synths for the late hours",

    image:
      "https://images.unsplash.com/photo-1663076128090-ca2a82da1a5c?auto=format&fit=crop&w=600&q=88",

    alt: "A smooth purple and orange shape on a dark background",

    match: "Made for you",
  },

  {
    title: "Astral Drift",

    description: "Ambient worlds without edges",

    image:
      "https://images.unsplash.com/photo-1682100615199-1bf3453dc910?auto=format&fit=crop&w=600&q=88",

    alt: "Purple mountains and stars in a blue night landscape",

    match: "New mix",
  },

  {
    title: "Slow Motion",

    description: "Downtempo beats and deep calm",

    image:
      "https://images.unsplash.com/photo-1754403754631-75ccec6ca1ed?auto=format&fit=crop&w=600&q=88",

    alt: "Flowing violet lines against a black background",

    match: "88% match",
  },
]

export const nightlyMixes: NightlyMix[] = [
  {
    number: "01",

    title: "Indigo Mix",

    artists: "Ólafur Arnalds, Hania Rani, Nils Frahm",

    image:
      "https://images.unsplash.com/photo-1758391407785-4e0ef1831f87?auto=format&fit=crop&w=320&q=88",
  },

  {
    number: "02",

    title: "Violet Mix",

    artists: "Men I Trust, The Marías, Rhye",

    image:
      "https://images.unsplash.com/photo-1518162899679-9c6f9c4b037c?auto=format&fit=crop&w=320&q=88",
  },

  {
    number: "03",

    title: "Blue Hour Mix",

    artists: "Tycho, Bonobo, Kiasmos",

    image:
      "https://images.unsplash.com/photo-1663720409030-db1596ba30a0?auto=format&fit=crop&w=320&q=88",
  },
]

export type PlaylistTrack = {
  title: string

  artist: string

  album: string

  duration: string

  image: string

  alt: string

  liked?: boolean
}

export const likedSongs: PlaylistTrack[] = [
  {
    title: "Midnight Reverie",

    artist: "Aria Sol",

    album: "Nightfall EP",

    duration: "4:12",

    image:
      "https://images.unsplash.com/photo-1619045119136-349759036541?auto=format&fit=crop&w=160&q=88",

    alt: "Street light silhouetted against a purple evening sky",

    liked: true,
  },

  {
    title: "Soft Horizons",

    artist: "Luna Coast",

    album: "Tide Lines",

    duration: "3:48",

    image:
      "https://images.unsplash.com/photo-1588864771943-0f8a0c0c04dd?auto=format&fit=crop&w=160&q=88",

    alt: "Warm sunset light above a soft layer of clouds",

    liked: true,
  },

  {
    title: "Quiet Hours",

    artist: "Noah Vale",

    album: "Aftercurfew",

    duration: "5:02",

    image:
      "https://images.unsplash.com/photo-1614989799749-6c1e704dca56?auto=format&fit=crop&w=160&q=88",

    alt: "Bright full moon floating in a deep night sky",

    liked: true,
  },

  {
    title: "Drift",

    artist: "Mira Lane",

    album: "Undertow",

    duration: "3:57",

    image:
      "https://images.unsplash.com/photo-1651249098113-6b6c64c14a24?auto=format&fit=crop&w=160&q=88",

    alt: "A solitary figure standing by the sea at dusk",

    liked: true,
  },

  {
    title: "Paper Moons",

    artist: "Ivy Shaw",

    album: "Semaphore",

    duration: "4:21",

    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=160&q=88",

    alt: "A vintage microphone in soft light",

    liked: true,
  },

  {
    title: "Glasshouse",

    artist: "Elowen",

    album: "Vessel",

    duration: "3:33",

    image:
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=160&q=88",

    alt: "Sheet music open on a piano",

    liked: true,
  },

  {
    title: "Neon Tide",

    artist: "Kite & Ash",

    album: "Harbor Lights",

    duration: "4:44",

    image:
      "https://images.unsplash.com/photo-1458560871784-56d23406c091?auto=format&fit=crop&w=160&q=88",

    alt: "A pink neon sign glowing in the dark",

    liked: true,
  },

  {
    title: "Slow Aurora",

    artist: "Junia",

    album: "First Light",

    duration: "5:18",

    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=160&q=88",

    alt: "Stage lights cutting through concert haze",

    liked: true,
  },

  {
    title: "Static Bloom",

    artist: "Aster Grove",

    album: "Nocturnes",

    duration: "3:26",

    image:
      "https://images.unsplash.com/photo-1754403754631-75ccec6ca1ed?auto=format&fit=crop&w=160&q=88",

    alt: "Flowing violet lines against a black background",

    liked: true,
  },

  {
    title: "Hollow City",

    artist: "Ren Mora",

    album: "Ultraviolet",

    duration: "4:03",

    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=160&q=88",

    alt: "Hands adjusting knobs on a DJ mixer",

    liked: true,
  },

  {
    title: "Lavender Dust",

    artist: "Sable Fields",

    album: "Evening Falls",

    duration: "3:52",

    image:
      "https://images.unsplash.com/photo-1663076128090-ca2a82da1a5c?auto=format&fit=crop&w=160&q=88",

    alt: "A smooth purple and orange shape on a dark background",

    liked: true,
  },

  {
    title: "Weightless",

    artist: "Odessa Ray",

    album: "Low Orbit",

    duration: "6:09",

    image:
      "https://images.unsplash.com/photo-1663720409030-db1596ba30a0?auto=format&fit=crop&w=160&q=88",

    alt: "Blue hour gradient over calm water",

    liked: true,
  },
]

export const moonlitTracks: PlaylistTrack[] = [
  {
    title: "Midnight Reverie",

    artist: "Aria Sol",

    album: "Nightfall EP",

    duration: "4:12",

    image:
      "https://images.unsplash.com/photo-1619045119136-349759036541?auto=format&fit=crop&w=160&q=88",

    alt: "Street light silhouetted against a purple evening sky",

    liked: true,
  },

  {
    title: "Ember Light",

    artist: "Iris Vale",

    album: "North Sky",

    duration: "4:15",

    image:
      "https://images.unsplash.com/photo-1758391407785-4e0ef1831f87?auto=format&fit=crop&w=160&q=88",

    alt: "Deep indigo abstract texture",
  },

  {
    title: "Silver Lining",

    artist: "Halo Mere",

    album: "Daybreak",

    duration: "3:59",

    image:
      "https://images.unsplash.com/photo-1518162899679-9c6f9c4b037c?auto=format&fit=crop&w=160&q=88",

    alt: "Soft violet gradient light",
  },

  {
    title: "Ultramarine",

    artist: "Kaia Bloom",

    album: "Deep Field",

    duration: "5:26",

    image:
      "https://images.unsplash.com/photo-1663720409030-db1596ba30a0?auto=format&fit=crop&w=160&q=88",

    alt: "Blue hour gradient over calm water",
  },

  {
    title: "Night Swim",

    artist: "Echo Vale",

    album: "Tidewater",

    duration: "3:47",

    image:
      "https://images.unsplash.com/photo-1663076128090-ca2a82da1a5c?auto=format&fit=crop&w=160&q=88",

    alt: "A smooth purple and orange shape on a dark background",
  },

  {
    title: "Candle Smoke",

    artist: "Marnie Fox",

    album: "Wick",

    duration: "4:31",

    image:
      "https://images.unsplash.com/photo-1458560871784-56d23406c091?auto=format&fit=crop&w=160&q=88",

    alt: "A pink neon sign glowing in the dark",
  },

  {
    title: "Far Signal",

    artist: "Orion Crest",

    album: "Beacon",

    duration: "3:22",

    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=160&q=88",

    alt: "Hands adjusting knobs on a DJ mixer",
  },

  {
    title: "Slow Aurora",

    artist: "Junia",

    album: "First Light",

    duration: "5:18",

    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=160&q=88",

    alt: "Stage lights cutting through concert haze",

    liked: true,
  },

  {
    title: "Velvet Hour",

    artist: "Simone Ward",

    album: "Dusk EP",

    duration: "4:07",

    image:
      "https://images.unsplash.com/photo-1663970206537-2d24183b59c6?auto=format&fit=crop&w=160&q=88",

    alt: "Layered purple hills beneath a glowing gradient sky",
  },

  {
    title: "Half Moon",

    artist: "The Nightcaps",

    album: "Phases",

    duration: "3:38",

    image:
      "https://images.unsplash.com/photo-1614989799749-6c1e704dca56?auto=format&fit=crop&w=160&q=88",

    alt: "Bright full moon floating in a deep night sky",
  },

  {
    title: "Low Tide",

    artist: "Mira Lane",

    album: "Undertow",

    duration: "3:57",

    image:
      "https://images.unsplash.com/photo-1588864771943-0f8a0c0c04dd?auto=format&fit=crop&w=160&q=88",

    alt: "Warm sunset light above a soft layer of clouds",

    liked: true,
  },

  {
    title: "After the Rain",

    artist: "Cleo Moon",

    album: "Petrichor",

    duration: "5:44",

    image:
      "https://images.unsplash.com/photo-1682100615199-1bf3453dc910?auto=format&fit=crop&w=160&q=88",

    alt: "Purple mountains and stars in a blue night landscape",
  },
]

export const libraryAlbums: {
  title: string
  artist: string
  image: string
  alt: string
}[] = [
  {
    title: "Nightfall EP",

    artist: "Aria Sol",

    image:
      "https://images.unsplash.com/photo-1758391407785-4e0ef1831f87?auto=format&fit=crop&w=600&q=88",

    alt: "Deep indigo abstract texture",
  },

  {
    title: "Tide Lines",

    artist: "Luna Coast",

    image:
      "https://images.unsplash.com/photo-1588864771943-0f8a0c0c04dd?auto=format&fit=crop&w=600&q=88",

    alt: "Warm sunset light above a soft layer of clouds",
  },

  {
    title: "Aftercurfew",

    artist: "Noah Vale",

    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=88",

    alt: "Stage lights cutting through concert haze",
  },

  {
    title: "Undertow",

    artist: "Mira Lane",

    image:
      "https://images.unsplash.com/photo-1651249098113-6b6c64c14a24?auto=format&fit=crop&w=600&q=88",

    alt: "A solitary figure standing by the sea at dusk",
  },
]

export const searchGenres: { name: string; image: string; alt: string }[] = [
  {
    name: "Midnight Chill",

    image:
      "https://images.unsplash.com/photo-1611361513918-eee28c9d96a4?auto=format&fit=crop&w=600&q=88",

    alt: "Soft moonlight over a dreamy landscape",
  },

  {
    name: "Deep Focus",

    image:
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=600&q=88",

    alt: "Sheet music open on a piano",
  },

  {
    name: "Late Night Lo-Fi",

    image:
      "https://images.unsplash.com/photo-1499415479124-43c32433a620?auto=format&fit=crop&w=600&q=88",

    alt: "Headphones resting on a desk in warm light",
  },

  {
    name: "Sleep Soundscapes",

    image:
      "https://images.unsplash.com/photo-1614989799749-6c1e704dca56?auto=format&fit=crop&w=600&q=88",

    alt: "Bright full moon floating in a deep night sky",
  },

  {
    name: "Dream Pop",

    image:
      "https://images.unsplash.com/photo-1663970206537-2d24183b59c6?auto=format&fit=crop&w=600&q=88",

    alt: "Layered purple hills beneath a glowing gradient sky",
  },

  {
    name: "Ambient",

    image:
      "https://images.unsplash.com/photo-1682100615199-1bf3453dc910?auto=format&fit=crop&w=600&q=88",

    alt: "Purple mountains and stars in a blue night landscape",
  },

  {
    name: "Electronic",

    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=88",

    alt: "Hands adjusting knobs on a DJ mixer",
  },

  {
    name: "Acoustic",

    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=88",

    alt: "A vintage microphone in soft light",
  },
]
