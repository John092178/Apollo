import type { CSSProperties } from "react"
import type { Track } from "../lib/api"
import Icon from "./Icon"

export type RepeatMode = "off" | "all" | "one"

function formatTime(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds))
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`
}

export default function PlayerBar({
  track,
  isPlaying,
  isLiked,
  isMuted,
  isShuffle,
  isQueueOpen,
  repeat,
  progress,
  volume,
  onTogglePlay,
  onToggleLiked,
  onToggleMuted,
  onToggleShuffle,
  onCycleRepeat,
  onNext,
  onPrevious,
  onProgress,
  onVolume,
  onToggleQueue,
  onToggleFullscreen,
}: {
  track: Track | null
  isPlaying: boolean
  isLiked: boolean
  isMuted: boolean
  isShuffle: boolean
  isQueueOpen: boolean
  repeat: RepeatMode
  progress: number
  volume: number
  onTogglePlay: () => void
  onToggleLiked: () => void
  onToggleMuted: () => void
  onToggleShuffle: () => void
  onCycleRepeat: () => void
  onNext: () => void
  onPrevious: () => void
  onProgress: (value: number) => void
  onVolume: (value: number) => void
  onToggleQueue: () => void
  onToggleFullscreen: () => void
}) {
  const duration = track?.durationSeconds ?? 0
  const elapsed = (progress / 100) * duration
  const effectiveVolume = isMuted ? 0 : volume
  const repeatLabel =
    repeat === "one"
      ? "Repeat one track"
      : repeat === "all"
        ? "Repeat queue"
        : "Repeat off"

  return (
    <footer className="player">
      <div className="track-summary">
        {track ? (
          <>
            <img alt={track.alt} src={track.image} />
            <div>
              <strong>{track.title}</strong>
              <span>
                {track.artist}
                {track.source === "live" ? (
                  <em className="live-tag">Deezer preview</em>
                ) : null}
              </span>
            </div>
            <button
              aria-label={isLiked ? "Remove from liked songs" : "Add to liked songs"}
              className={isLiked ? "like-button liked" : "like-button"}
              onClick={onToggleLiked}
              type="button"
            >
              <Icon name="heart" />
            </button>
          </>
        ) : (
          <div className="track-summary-empty">
            <strong>Nothing playing</strong>
            <span>Choose a track to start</span>
          </div>
        )}
      </div>

      <div className="playback">
        <div className="playback-controls">
          <button
            aria-label={isShuffle ? "Turn shuffle off" : "Turn shuffle on"}
            aria-pressed={isShuffle}
            className={isShuffle ? "control-active" : ""}
            onClick={onToggleShuffle}
            type="button"
          >
            <Icon name="shuffle" />
          </button>
          <button
            aria-label="Previous track"
            disabled={!track}
            onClick={onPrevious}
            type="button"
          >
            <Icon name="skipBack" />
          </button>
          <button
            aria-label={isPlaying ? "Pause" : "Play"}
            className="main-play"
            disabled={!track}
            onClick={onTogglePlay}
            type="button"
          >
            <Icon name={isPlaying ? "pause" : "play"} />
          </button>
          <button
            aria-label="Next track"
            disabled={!track}
            onClick={onNext}
            type="button"
          >
            <Icon name="skipForward" />
          </button>
          <button
            aria-label={`${repeatLabel}. Click to change.`}
            aria-pressed={repeat !== "off"}
            className={repeat === "off" ? "" : "control-active repeat-active"}
            onClick={onCycleRepeat}
            type="button"
          >
            <Icon name="repeat" />
            {repeat === "one" ? <span className="repeat-one">1</span> : null}
          </button>
        </div>
        <div className="progress-row">
          <span>{formatTime(elapsed)}</span>
          <input
            aria-label="Song progress"
            disabled={!track}
            max="100"
            min="0"
            onChange={(event) => onProgress(Number(event.target.value))}
            style={{ "--value": `${progress}%` } as CSSProperties}
            type="range"
            value={progress}
          />
          <span>{track?.duration ?? "0:00"}</span>
        </div>
      </div>

      <div className="player-options">
        <button
          aria-label="Queue"
          aria-pressed={isQueueOpen}
          className={isQueueOpen ? "control-active" : ""}
          onClick={onToggleQueue}
          type="button"
        >
          <Icon name="queue" />
        </button>
        <button
          aria-label={isMuted ? "Unmute" : "Mute"}
          onClick={onToggleMuted}
          type="button"
        >
          <Icon name={isMuted ? "muted" : "volume"} />
        </button>
        <input
          aria-label="Volume"
          className="volume-slider"
          max="100"
          min="0"
          onChange={(event) => onVolume(Number(event.target.value))}
          style={{ "--value": `${effectiveVolume}%` } as CSSProperties}
          type="range"
          value={effectiveVolume}
        />
        <button aria-label="Full screen" onClick={onToggleFullscreen} type="button">
          <Icon name="expand" />
        </button>
      </div>
    </footer>
  )
}
