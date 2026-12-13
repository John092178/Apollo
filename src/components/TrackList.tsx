import type { Track } from "../lib/api"
import Icon from "./Icon"

export default function TrackList({
  tracks,
  currentId,
  isPlaying,
  likedIds,
  onPlayTrack,
  onTogglePlay,
  onToggleLike,
  onRemove,
  onMore,
}: {
  tracks: Track[]
  currentId: string | null
  isPlaying: boolean
  likedIds: string[]
  onPlayTrack: (track: Track, queue?: Track[]) => void
  onTogglePlay: () => void
  onToggleLike: (track: Track) => void
  onRemove?: (track: Track) => void
  onMore?: (track: Track) => void
}) {
  if (tracks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tracks yet</h3>
        <p>Add a few tracks and they will show up here.</p>
      </div>
    )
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
          const isCurrent = track.id === currentId
          const isLiked = likedIds.includes(track.id)
          const rowClass = isCurrent
            ? isPlaying
              ? "track-row"
              : "track-row paused"
            : "track-row"

          return (
            <li className={rowClass} key={track.id}>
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
                  onClick={() =>
                    isCurrent ? onTogglePlay() : onPlayTrack(track, tracks)
                  }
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
                <span>
                  {track.artist}
                  {track.source === "live" ? (
                    <em className="live-tag">Live</em>
                  ) : null}
                </span>
              </div>
              <span className="track-album">{track.album}</span>
              <button
                aria-label={
                  isLiked
                    ? `Remove ${track.title} from liked songs`
                    : `Add ${track.title} to liked songs`
                }
                className={isLiked ? "track-heart liked" : "track-heart"}
                onClick={() => onToggleLike(track)}
                type="button"
              >
                <Icon name="heart" />
              </button>
              <span className="track-duration">{track.duration}</span>
              {onRemove ? (
                <button
                  aria-label={`Remove ${track.title} from this playlist`}
                  className="more-button remove-button"
                  onClick={() => onRemove(track)}
                  type="button"
                >
                  <Icon name="close" />
                </button>
              ) : (
                <button
                  aria-label={`More options for ${track.title}`}
                  className="more-button"
                  onClick={(event) => {
                    event.stopPropagation()
                    onMore?.(track)
                  }}
                  type="button"
                >
                  <span />
                  <span />
                  <span />
                </button>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
