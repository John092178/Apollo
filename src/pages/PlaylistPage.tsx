import Icon from "../components/Icon"
import SectionHeader from "../components/SectionHeader"
import TrackCard from "../components/TrackCard"
import TrackList from "../components/TrackList"
import {
  destinations,
  discoveries,
  featuredPlaylist,
  moonlitTracks,
  moodPage,
  type AppPage,
} from "../data/tracks"

export default function PlaylistPage({
  isPlaying,
  onOpenPage,
  onPlay,
  onTogglePlay,
}: {
  isPlaying: boolean
  onOpenPage: (page: AppPage) => void
  onPlay: () => void
  onTogglePlay: () => void
}) {
  return (
    <>
      <section
        aria-label={destinations.moonlitMelodies.title}
        className="page-hero"
      >
        <div className="page-cover">
          <img
            alt="Moonlit Melodies playlist cover"
            src="https://images.unsplash.com/photo-1611361513918-eee28c9d96a4?auto=format&fit=crop&w=600&q=88"
          />
        </div>
        <div className="page-hero-copy">
          <p className="eyebrow">Playlist</p>
          <h1>{destinations.moonlitMelodies.title}</h1>
          <p className="page-description">{featuredPlaylist.description}</p>
          <p className="page-meta">
            <span>Made for Alex</span>
            <span aria-hidden="true">·</span>
            <span>{featuredPlaylist.meta}</span>
          </p>
        </div>
      </section>

      <div className="playlist-controls">
        <button
          aria-label={
            isPlaying
              ? `Pause ${destinations.moonlitMelodies.title}`
              : `Play ${destinations.moonlitMelodies.title}`
          }
          className="big-play"
          onClick={onTogglePlay}
          type="button"
        >
          <Icon name={isPlaying ? "pause" : "play"} />
        </button>
        <button
          aria-label="Shuffle playlist"
          className="icon-button"
          type="button"
        >
          <Icon name="shuffle" />
        </button>
        <span className="controls-meta">Dreamy textures for after dark</span>
      </div>

      <TrackList
        isPlaying={isPlaying}
        onPlay={onPlay}
        onTogglePlay={onTogglePlay}
        tracks={moonlitTracks}
      />

      <section className="discover-section">
        <SectionHeader
          actionLabel="Explore more"
          kicker="More like this"
          onAction={() => onOpenPage(destinations.discover)}
          subtitle="Playlists that share this quiet glow"
          title="You might also like"
        />
        <div className="discover-grid">
          {discoveries.map((item) => (
            <TrackCard
              alt={item.alt}
              description={item.description}
              image={item.image}
              key={item.title}
              match={item.match}
              onOpen={() => onOpenPage(moodPage(item.title))}
              onPlay={onPlay}
              title={item.title}
              variant="discover"
            />
          ))}
        </div>
      </section>
    </>
  )
}
