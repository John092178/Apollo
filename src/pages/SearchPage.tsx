import { useEffect, useState } from "react"
import Icon from "../components/Icon"
import SectionHeader from "../components/SectionHeader"
import TrackCard from "../components/TrackCard"
import { api, type Genre, type Mix, type Playlist, type SearchResults, type Track } from "../lib/api"
import { destinations, moodPage, type AppPage } from "../data/tracks"

export default function SearchPage({
  genres,
  onOpenPage,
  onPlayTrack,
  onOpenPlaylist,
  onPlayPlaylist,
  onPlayMix,
  onMoreTrack,
}: {
  genres: Genre[]
  onOpenPage: (page: AppPage) => void
  onPlayTrack: (track: Track, queue?: Track[]) => void
  onOpenPlaylist: (playlist: Playlist) => void
  onPlayPlaylist: (playlist: Playlist) => void
  onPlayMix: (mix: Mix) => void
  onMoreTrack: (track: Track) => void
}) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResults | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState("")
  const [retryKey, setRetryKey] = useState(0)
  const trimmed = query.trim()

  useEffect(() => {
    if (!trimmed) {
      setResults(null)
      setError("")
      setIsSearching(false)
      return
    }

    let cancelled = false
    setIsSearching(true)

    const timer = window.setTimeout(() => {
      api
        .search(trimmed)
        .then((data) => {
          if (cancelled) return
          setResults(data)
          setError("")
        })
        .catch((reason) => {
          if (cancelled) return
          setResults(null)
          setError(
            reason instanceof Error ? reason.message : "Search is unavailable",
          )
        })
        .finally(() => {
          if (!cancelled) setIsSearching(false)
        })
    }, 250)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [trimmed, retryKey])

  const resultCount = results
    ? results.tracks.length +
      results.playlists.length +
      results.mixes.length +
      results.genres.length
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

      {trimmed ? (
        isSearching && !results ? (
          <div className="empty-state">
            <h3>Searching…</h3>
            <p>Looking through the dummy API.</p>
          </div>
        ) : error ? (
          <div className="empty-state">
            <h3>Search failed</h3>
            <p>{error}</p>
            <button
              className="text-button"
              onClick={() => setRetryKey((value) => value + 1)}
              type="button"
            >
              Try again
            </button>
          </div>
        ) : results && resultCount > 0 ? (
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
                      key={track.id}
                      onPlay={() => onPlayTrack(track, results.tracks)}
                      onMore={() => onMoreTrack(track)}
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
                      key={playlist.id}
                      match={playlist.match ?? "Playlist"}
                      onOpen={() => onOpenPlaylist(playlist)}
                      onPlay={() => onPlayPlaylist(playlist)}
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
                      key={mix.id}
                      number={mix.number}
                      onOpen={() => onOpenPage(destinations.nightlyMixes)}
                      onPlay={() => onPlayMix(mix)}
                      title={mix.title}
                      variant="mix"
                    />
                  ))}
                </div>
              </section>
            ) : null}

            {results.genres.length > 0 ? (
              <section className="page-section">
                <SectionHeader
                  subtitle={`Moods matching “${trimmed}”`}
                  title="Moods and genres"
                />
                <div className="genre-grid">
                  {results.genres.map((genre) => (
                    <button
                      className="genre-tile"
                      key={genre.id}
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
            {genres.map((genre) => (
              <button
                className="genre-tile"
                key={genre.id}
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
