export type Id = string

export type Track = {
  id: Id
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
  id: Id
  title: string
  description: string
  image: string
  alt: string
  match?: string
  ownerId: Id
  trackIds: Id[]
  createdAt: string
  updatedAt: string
}

export type Mix = {
  id: Id
  title: string
  artists: string
  image: string
  number: number
  trackIds: Id[]
}

export type Genre = {
  id: Id
  name: string
  image: string
  alt: string
}

export type Album = {
  id: Id
  title: string
  artist: string
  image: string
  alt: string
}

export type User = {
  id: Id
  name: string
  email: string
}

export type ApiEnvelope<T> = {
  data: T
  meta?: Record<string, unknown>
}
