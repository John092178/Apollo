import { useMemo, useState } from "react"
import Icon from "../components/Icon"
import SectionHeader from "../components/SectionHeader"
import TrackCard from "../components/TrackCard"
import {
  destinations,
  discoveries,
  featuredPlaylist,
  likedSongs,
  moonlitTracks,
  moodPage,
  nightlyMixes,
  recentlyPlayed,
  searchGenres,
  type AppPage,
  type Discovery,
  type NightlyMix,
} from "../data/tracks"

type TrackResult = {
  title: string
  artist: string
  image: string
  alt: string
}

type SearchResults = {
  tracks: TrackResult[]
  playlists: Discovery[]
  mixes: NightlyMix[]
}

const moonlitPlaylist: Discovery = {
  title: destinations.moonlitMelodies.title,
  description: featuredPlaylist.description,
  image:
    "https://images.unsplash.com/photo-1611361513918-eee28c9d96a4?auto=format&fit=crop&w=600&q=88",
  alt: "Moonlit Melodies playlist cover",
  match: "Made for you",
}

function searchEverything(query: string): SearchResults {
  const needle = query.toLowerCase()
  const seen = new Set<string>()

  const tracks = [...recentlyPlayed, ...moonlitTracks, ...likedSongs].filter(
    (track) => {
      const key = `${track.title}::${track.artist}`
      if (seen.has(key)) {
        return false
      }

      const matches =
        track.title.toLowerCase().includes(needle) ||
        track.artist.toLowerCase().includes(needle)
      if (matches) {
        seen.add(key)
      }

      return matches
    },
  )

  const playlists = [moonlitPlaylist, ...discoveries].filter(
    (playlist) =>
      playlist.title.toLowerCase().includes(needle) ||
      playlist.description.toLowerCase().includes(needle),
  )

  const mixes = nightlyMixes.filter(
    (mix) =>
      mix.title.toLowerCase().includes(needle) ||
      mix.artists.toLowerCase().includes(needle),
  )

  return { tracks, playlists, mixes }
}

export default function SearchPage({
  onOpenPage,
  onPlay,
}: {
  onOpenPage: (page: AppPage) => void
  onPlay: () => void
}) {
  const [query, setQuery] = useState("")
  const trimmed = query.trim()
  const results = useMemo(
    () => (trimmed ? searchEverything(trimmed) : null),
    [trimmed],
  )
  const resultCount = results
    ? results.tracks.length + results.playlists.length + results.mixes.length
    : 0

  return (
    <>
      <section className="welcome">
        <div>
          <p className="eyebrow">Find your sound</p>
          <h1>Search</h1>
          <p className="intro">
            Songs, artists, playlists, and mixes from across your night library.
          </p>
        </div>
        <div className="search-field">
          <Icon name="search" />
          <input
            aria-label="Search your library"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="What do you want to listen to?"
            type="text"
            value={query}
          />
          {query ? (
            <button
              aria-label="Clear search"
              className="clear-button"
              onClick={() => setQuery("")}
              type="button"
            >
              <Icon name="close" />
            </button>
          ) : null}
        </div>
      </section>

      {results ? (
        resultCount > 0 ? (
          <>
            {results.tracks.length > 0 ? (
              <section className="page-section">
                <SectionHeader
                  subtitle={`Songs and artists matching “${trimmed}”`}
                  title="Tracks"
                />
                <div className="card-grid">
                  {results.tracks.map((track) => (
                    <TrackCard
                      alt={track.alt}
                      artist={track.artist}
                      image={track.image}
                      key={track.title}
                      onPlay={onPlay}
                      title={track.title}
                      variant="recent"
                    />
                  ))}
                </div>
              </section>
            ) : null}

            {results.playlists.length > 0 ? (
              <section className="page-section">
                <SectionHeader
                  subtitle={`Collections matching “${trimmed}”`}
                  title="Playlists"
                />
                <div className="discover-grid">
                  {results.playlists.map((playlist) => (
                    <TrackCard
                      alt={playlist.alt}
                      description={playlist.description}
                      image={playlist.image}
                      key={playlist.title}
                      match={playlist.match}
                      onOpen={() =>
                        onOpenPage(
                          playlist.title === destinations.moonlitMelodies.title
                            ? destinations.moonlitMelodies
                            : moodPage(playlist.title),
                        )
                      }
                      onPlay={onPlay}
                      title={playlist.title}
                      variant="discover"
                    />
                  ))}
                </div>
              </section>
            ) : null}

            {results.mixes.length > 0 ? (
              <section className="page-section">
                <SectionHeader
                  subtitle={`Mixes matching “${trimmed}”`}
                  title="Nightly mixes"
                />
                <div className="mix-grid">
                  {results.mixes.map((mix) => (
                    <TrackCard
                      artists={mix.artists}
                      image={mix.image}
                      key={mix.title}
                      onOpen={() => onOpenPage(destinations.nightlyMixes)}
                      onPlay={onPlay}
                      number={mix.number}
                      title={mix.title}
                      variant="mix"
                    />
                  ))}
                </div>
              </section>
            ) : null}
          </>
        ) : (
          <div className="empty-state">
            <h3>No results for “{trimmed}”</h3>
            <p>
              Check the spelling, or try another song, artist, playlist, or mix.
            </p>
          </div>
        )
      ) : (
        <section className="page-section">
          <SectionHeader
            kicker="Browse all"
            subtitle="Pick a lane and let the night unfold"
            title="Moods and genres"
          />
          <div className="genre-grid">
            {searchGenres.map((genre) => (
              <button
                className="genre-tile"
                key={genre.name}
                onClick={() => onOpenPage(moodPage(genre.name))}
                type="button"
              >
                <img alt={genre.alt} src={genre.image} />
                <span aria-hidden="true" className="genre-scrim" />
                <span className="genre-name">{genre.name}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
