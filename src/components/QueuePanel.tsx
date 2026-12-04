import type { Track } from "../lib/api"
import Icon from "./Icon"

export default function QueuePanel({
  queue,
  currentId,
  isPlaying,
  onPlay,
  onClose,
}: {
  queue: Track[]
  currentId: string | null
  isPlaying: boolean
  onPlay: (track: Track) => void
  onClose: () => void
}) {
  return (
    <aside aria-label="Play queue" className="queue-panel">
      <div className="queue-header">
        <div>
          <p className="eyebrow">Up next</p>
          <h2>Play queue</h2>
        </div>
        <button
          aria-label="Close queue"
          className="icon-button subtle"
          onClick={onClose}
          type="button"
        >
          <Icon name="close" />
        </button>
      </div>

      {queue.length === 0 ? (
        <div className="queue-empty">
          <p>Nothing queued yet.</p>
          <span>Play a playlist, mix, or album to fill the queue.</span>
        </div>
      ) : (
        <ol className="queue-list">
          {queue.map((track, index) => {
            const isCurrent = track.id === currentId

            return (
              <li key={track.id}>
                <button
                  className={isCurrent ? "queue-item active" : "queue-item"}
                  onClick={() => onPlay(track)}
                  type="button"
                >
                  <span className="queue-index">
                    {isCurrent && isPlaying ? (
                      <span aria-hidden="true" className="playing-bars">
                        <span />
                        <span />
                        <span />
                      </span>
                    ) : (
                      index + 1
                    )}
                  </span>
                  <img alt="" src={track.image} />
                  <span className="queue-copy">
                    <strong>{track.title}</strong>
                    <small>{track.artist}</small>
                  </span>
                  <span className="queue-duration">{track.duration}</span>
                </button>
              </li>
            )
          })}
        </ol>
      )}
    </aside>
  )
}
