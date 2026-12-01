import { useState } from "react"
import Icon from "../components/Icon"
import SectionHeader from "../components/SectionHeader"
import TrackCard from "../components/TrackCard"
import {
  destinations,
  discoveries,
  libraryAlbums,
  moodPage,
  nightlyMixes,
  type AppPage,
} from "../data/tracks"

const libraryFilters = ["All", "Playlists", "Mixes", "Albums"] as const

type LibraryFilter = typeof libraryFilters[number]

export default function LibraryPage({
  onOpenPage,
  onPlay,
}: {
  onOpenPage: (page: AppPage) => void
  onPlay: () => void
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
            actionLabel="Show all"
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
                  <p>Playlist · 128 songs</p>
                </div>
              </div>
            </button>
            <TrackCard
              alt="Moonlit Melodies playlist cover"
              artist="Made for you"
              image="https://images.unsplash.com/photo-1611361513918-eee28c9d96a4?auto=format&fit=crop&w=600&q=88"
              onOpen={() => onOpenPage(destinations.moonlitMelodies)}
              onPlay={onPlay}
              title="Moonlit Melodies"
              variant="recent"
            />
            {discoveries.map((playlist) => (
              <TrackCard
                alt={playlist.alt}
                artist={playlist.description}
                image={playlist.image}
                key={playlist.title}
                onOpen={() => onOpenPage(moodPage(playlist.title))}
                onPlay={onPlay}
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
            {nightlyMixes.map((mix) => (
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

      {filter === "All" || filter === "Albums" ? (
        <section className="page-section">
          <SectionHeader
            actionLabel="Show all"
            onAction={() => onOpenPage(moodPage("Albums"))}
            subtitle="Full records from the artists you keep close"
            title="Albums"
          />
          <div className="card-grid">
            {libraryAlbums.map((album) => (
              <TrackCard
                alt={album.alt}
                artist={album.artist}
                image={album.image}
                key={album.title}
                onOpen={() => onOpenPage(moodPage(album.title))}
                onPlay={onPlay}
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
