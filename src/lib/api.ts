const API_BASE = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "")

export type Track = {
  id: string
  title: string
  artist: string
  album: string
  duration: string
  durationSeconds: number
  image: string
  alt: string
  liked: boolean
  storageKey?: string
  audioUrl?: string
  source?: "demo" | "live"
}

export type Playlist = {
  id: string
  title: string
  description: string
  image: string
  alt: string
  match?: string
  ownerId: string
  trackIds: string[]
  createdAt: string
  updatedAt: string
}

export type PlaylistWithTracks = Playlist & {
  tracks: Track[]
}

export type Mix = {
  id: string
  title: string
  artists: string
  image: string
  number: number
  trackIds: string[]
}

export type Genre = {
  id: string
  name: string
  image: string
  alt: string
}

export type Album = {
  id: string
  title: string
  artist: string
  image: string
  alt: string
}

export type Catalog = {
  tracks: Track[]
  playlists: Playlist[]
  mixes: Mix[]
  genres: Genre[]
  albums: Album[]
  likedIds: string[]
  recentIds: string[]
}

export type SearchResults = {
  tracks: Track[]
  playlists: Playlist[]
  mixes: Mix[]
  genres: Genre[]
}

type Envelope<T> = {
  data: T
  meta?: Record<string, unknown>
}

type ErrorEnvelope = {
  error?: {
    message?: string
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers)

  if (init?.body != null && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers,
  })

  const payload = (await response.json().catch(() => null)) as
    | (Envelope<T> & ErrorEnvelope)
    | null

  if (!response.ok) {
    throw new Error(
      payload?.error?.message ?? `Request failed with status ${response.status}`,
    )
  }

  if (!payload || !("data" in payload)) {
    throw new Error("Unexpected API response")
  }

  return payload.data
}

export const api = {
  async getCatalog(): Promise<Catalog> {
    const [tracks, playlists, mixes, genres, albums, liked, recent] =
      await Promise.all([
        request<Track[]>("/catalog/tracks?page=1&limit=100"),
        request<Playlist[]>("/playlists"),
        request<Mix[]>("/catalog/mixes"),
        request<Genre[]>("/catalog/genres"),
        request<Album[]>("/catalog/albums"),
        request<Track[]>("/library/liked"),
        request<Track[]>("/library/recent"),
      ])

    return {
      tracks,
      playlists,
      mixes,
      genres,
      albums,
      likedIds: liked.map((track) => track.id),
      recentIds: recent.map((track) => track.id),
    }
  },

  getLiveTracks(): Promise<Track[]> {
    return request<Track[]>("/live/tracks")
  },

  getPlaylist(id: string): Promise<PlaylistWithTracks> {
    return request<PlaylistWithTracks>(`/playlists/${encodeURIComponent(id)}`)
  },

  createPlaylist(input: {
    title: string
    description?: string
    trackIds?: string[]
  }): Promise<Playlist> {
    return request<Playlist>("/playlists", {
      method: "POST",
      body: JSON.stringify(input),
    })
  },

  addTracks(
    playlistId: string,
    trackIds: string[],
  ): Promise<PlaylistWithTracks> {
    return request<PlaylistWithTracks>(
      `/playlists/${encodeURIComponent(playlistId)}/tracks`,
      {
        method: "POST",
        body: JSON.stringify({ trackIds }),
      },
    )
  },

  removeTrack(
    playlistId: string,
    trackId: string,
  ): Promise<PlaylistWithTracks> {
    return request<PlaylistWithTracks>(
      `/playlists/${encodeURIComponent(playlistId)}/tracks/${encodeURIComponent(trackId)}`,
      { method: "DELETE" },
    )
  },

  likeTrack(id: string): Promise<{ id: string; liked: boolean }> {
    return request(`/library/liked/${encodeURIComponent(id)}`, {
      method: "PUT",
    })
  },

  unlikeTrack(id: string): Promise<{ id: string; liked: boolean }> {
    return request(`/library/liked/${encodeURIComponent(id)}`, {
      method: "DELETE",
    })
  },

  recordPlay(id: string): Promise<{ id: string; recorded: boolean }> {
    return request(`/library/recent/${encodeURIComponent(id)}`, {
      method: "POST",
    })
  },

  search(query: string): Promise<SearchResults> {
    return request<SearchResults>(`/search?q=${encodeURIComponent(query)}`)
  },
}
