import { useState } from "react"
import { currentTrack, type PlaylistTrack } from "../data/tracks"
import Icon from "./Icon"

export default function TrackList({
  isPlaying,
  onPlay,
  onTogglePlay,
  tracks,
}: {
  isPlaying: boolean
  onPlay: () => void
  onTogglePlay: () => void
  tracks: PlaylistTrack[]
}) {
  const [likedTitles, setLikedTitles] = useState<Set<string>>(
    () =>
      new Set(
        tracks.filter((track) => track.liked).map((track) => track.title),
      ),
  )

  function toggleLiked(title: string) {
    setLikedTitles((previous) => {
      const next = new Set(previous)
      if (next.has(title)) {
        next.delete(title)
      } else {
        next.add(title)
      }
      return next
    })
  }

  return (
    <section aria-label="Tracks">
      <div className="track-list-header">
        <span>#</span>
        <span className="header-title">Title</span>
        <span>Album</span>
        <span aria-hidden="true" />
        <span className="header-duration">
          <Icon name="clock" />
        </span>
        <span aria-hidden="true" />
      </div>
      <ol className="track-list">
        {tracks.map((track, index) => {
          const isCurrent = track.title === currentTrack.title
          const rowClass = isCurrent
            ? isPlaying
              ? "track-row"
              : "track-row paused"
            : "track-row"

          return (
            <li className={rowClass} key={track.title}>
              <span className="track-index">
                {isCurrent ? (
                  <span aria-hidden="true" className="playing-bars">
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  <span aria-hidden="true" className="index-number">
                    {index + 1}
                  </span>
                )}
                <button
                  aria-label={
                    isCurrent && isPlaying
                      ? `Pause ${track.title}`
                      : `Play ${track.title}`
                  }
                  className="row-play"
                  onClick={() => (isCurrent ? onTogglePlay() : onPlay())}
                  type="button"
                >
                  <Icon name={isCurrent && isPlaying ? "pause" : "play"} />
                </button>
              </span>
              <img alt={track.alt} className="track-thumb" src={track.image} />
              <div className="track-title-cell">
                <strong className={isCurrent ? "current" : undefined}>
                  {track.title}
                </strong>
                <span>{track.artist}</span>
              </div>
              <span className="track-album">{track.album}</span>
              <button
                aria-label={
                  likedTitles.has(track.title)
                    ? `Remove ${track.title} from liked songs`
                    : `Add ${track.title} to liked songs`
                }
                className={
                  likedTitles.has(track.title)
                    ? "track-heart liked"
                    : "track-heart"
                }
                onClick={() => toggleLiked(track.title)}
                type="button"
              >
                <Icon name="heart" />
              </button>
              <span className="track-duration">{track.duration}</span>
              <button
                aria-label={`More options for ${track.title}`}
                className="more-button"
                onClick={(event) => event.stopPropagation()}
                type="button"
              >
                <span />
                <span />
                <span />
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
