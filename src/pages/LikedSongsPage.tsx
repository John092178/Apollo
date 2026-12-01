import Icon from "../components/Icon"
import TrackList from "../components/TrackList"
import { likedSongs } from "../data/tracks"

export default function LikedSongsPage({
  isPlaying,
  onPlay,
  onTogglePlay,
}: {
  isPlaying: boolean
  onPlay: () => void
  onTogglePlay: () => void
}) {
  return (
    <>
      <section aria-label="Liked Songs" className="page-hero">
        <div className="page-cover liked">
          <Icon name="heart" />
        </div>
        <div className="page-hero-copy">
          <p className="eyebrow">Playlist</p>
          <h1>Liked Songs</h1>
          <p className="page-description">
            Every track you’ve loved in one place — late-night finds sitting
            next to long-time favorites.
          </p>
          <p className="page-meta">
            <span>128 songs</span>
            <span aria-hidden="true">·</span>
            <span>About 9 hr 30 min</span>
          </p>
        </div>
      </section>

      <div className="playlist-controls">
        <button
          aria-label={isPlaying ? "Pause Liked Songs" : "Play Liked Songs"}
          className="big-play"
          onClick={onTogglePlay}
          type="button"
        >
          <Icon name={isPlaying ? "pause" : "play"} />
        </button>
        <button
          aria-label="Shuffle Liked Songs"
          className="icon-button"
          type="button"
        >
          <Icon name="shuffle" />
        </button>
        <span className="controls-meta">Sorted by recently added</span>
      </div>

      <TrackList
        isPlaying={isPlaying}
        onPlay={onPlay}
        onTogglePlay={onTogglePlay}
        tracks={likedSongs}
      />
    </>
  )
}
