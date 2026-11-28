export type Track = {
  title: string;
  artist: string;
  image: string;
  alt: string;
};

export type Discovery = {
  title: string;
  description: string;
  image: string;
  alt: string;
  match: string;
};

export type NightlyMix = {
  number: string;
  title: string;
  artists: string;
  image: string;
};

export type PageId =
  | "home"
  | "search"
  | "library"
  | "liked"
  | "recently-played"
  | "discover"
  | "nightly-mixes"
  | "mood"
  | "playlist";

export type AppPage = {
  id: PageId;
  title: string;
};

export const destinations = {
  home: { id: "home", title: "Home" },
  search: { id: "search", title: "Search" },
  library: { id: "library", title: "Your Library" },
  liked: { id: "liked", title: "Liked Songs" },
  recentlyPlayed: { id: "recently-played", title: "Recently played" },
  discover: { id: "discover", title: "Discover for you" },
  nightlyMixes: { id: "nightly-mixes", title: "Your nightly mixes" },
  moonlitMelodies: { id: "playlist", title: "Moonlit Melodies" },
} as const satisfies Record<string, AppPage>;

export function moodPage(title: string): AppPage {
  return { id: "mood", title };
}

export const moods = [
  "Midnight Chill",
  "Deep Focus",
  "Late Night Lo-Fi",
  "Sleep Soundscapes",
];

export const featuredPlaylist = {
  label: "Made for your night",
  description:
    "Slow down with dreamy textures, mellow rhythms, and songs that glow after dark.",
  meta: "32 tracks · 2 hr 18 min",
};

export const currentTrack = {
  title: "Midnight Reverie",
  artist: "Aria Sol",
  image:
    "https://images.unsplash.com/photo-1619045119136-349759036541?auto=format&fit=crop&w=160&q=88",
  alt: "Midnight Reverie cover",
};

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
];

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
];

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
];
