import { useState } from "react"
import Icon from "../components/Icon"
import SectionHeader from "../components/SectionHeader"
import TrackCard from "../components/TrackCard"
import type { Album, Mix, Playlist } from "../lib/api"
import { formatSongCount } from "../lib/format"
import { destinations, type AppPage } from "../data/tracks"

const libraryFilters = ["All", "Playlists", "Mixes", "Albums"] as const

type LibraryFilter = typeof libraryFilters[number]

export default function LibraryPage({
  playlists,
  mixes,
  albums,
  likedCount,
  onOpenPage,
  onOpenPlaylist,
  onPlayPlaylist,
  onPlayMix,
  onPlayAlbum,
}: {
  playlists: Playlist[]
  mixes: Mix[]
  albums: Album[]
  likedCount: number
  onOpenPage: (page: AppPage) => void
  onOpenPlaylist: (playlist: Playlist) => void
  onPlayPlaylist: (playlist: Playlist) => void
  onPlayMix: (mix: Mix) => void
  onPlayAlbum: (album: Album) => void
}) {
  const [filter, setFilter] = useState<LibraryFilter>("All")

  return (
    <>
      <section className="welcome">
        <div>
          <p className="eyebrow">Your collection</p>
          <h1>Your Library</h1>
          <p className="intro">
            Everything you’ve saved, ready when the night calls for it.
          </p>
        </div>
        <div aria-label="Filter your library" className="chip-row">
          {libraryFilters.map((item) => (
            <button
              className={item === filter ? "selected" : ""}
              key={item}
              onClick={() => setFilter(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {filter === "All" || filter === "Playlists" ? (
        <section className="page-section">
          <SectionHeader
            actionLabel="Liked songs"
            onAction={() => onOpenPage(destinations.liked)}
            subtitle="Playlists you’ve built and followed"
            title="Playlists"
          />
          <div className="card-grid">
            <button
              className="music-card music-card-button"
              onClick={() => onOpenPage(destinations.liked)}
              type="button"
            >
              <div className="cover-wrap liked-cover">
                <Icon name="heart" />
              </div>
              <div className="card-copy">
                <div>
                  <h3>Liked Songs</h3>
                  <p>Playlist · {formatSongCount(likedCount)}</p>
                </div>
              </div>
            </button>
            {playlists.map((playlist) => (
              <TrackCard
                alt={playlist.alt}
                artist={`${formatSongCount(playlist.trackIds.length)} · ${playlist.match ?? "Playlist"}`}
                image={playlist.image}
                key={playlist.id}
                onOpen={() => onOpenPlaylist(playlist)}
                onPlay={() => onPlayPlaylist(playlist)}
                title={playlist.title}
                variant="recent"
              />
            ))}
          </div>
        </section>
      ) : null}

      {filter === "All" || filter === "Mixes" ? (
        <section className="page-section">
          <SectionHeader
            actionLabel="Show all"
            kicker="Updated every evening"
            onAction={() => onOpenPage(destinations.nightlyMixes)}
            subtitle="Familiar favorites, reshuffled for tonight"
            title="Nightly mixes"
          />
          <div className="mix-grid">
            {mixes.map((mix) => (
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

      {filter === "All" || filter === "Albums" ? (
        <section className="page-section">
          <SectionHeader
            actionLabel="Show all"
            onAction={() => onOpenPage(destinations.albums)}
            subtitle="Full records from the artists you keep close"
            title="Albums"
          />
          <div className="card-grid">
            {albums.map((album) => (
              <TrackCard
                alt={album.alt}
                artist={album.artist}
                image={album.image}
                key={album.id}
                onOpen={() => onPlayAlbum(album)}
                onPlay={() => onPlayAlbum(album)}
                title={album.title}
                variant="recent"
              />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
