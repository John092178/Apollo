import type { CSSProperties } from "react";
import { currentTrack } from "../data/tracks";
import Icon from "./Icon";

export default function PlayerBar({
  isPlaying,
  isLiked,
  isMuted,
  progress,
  onTogglePlay,
  onToggleLiked,
  onToggleMuted,
  onProgress,
}: {
  isPlaying: boolean;
  isLiked: boolean;
  isMuted: boolean;
  progress: number;
  onTogglePlay: () => void;
  onToggleLiked: () => void;
  onToggleMuted: () => void;
  onProgress: (value: number) => void;
}) {
  return (
    <footer className="player">
      <div className="track-summary">
        <img alt={currentTrack.alt} src={currentTrack.image} />
        <div>
          <strong>{currentTrack.title}</strong>
          <span>{currentTrack.artist}</span>
        </div>
        <button
          aria-label={isLiked ? "Remove from liked songs" : "Add to liked songs"}
          className={isLiked ? "like-button liked" : "like-button"}
          onClick={onToggleLiked}
          type="button"
        >
          <Icon name="heart" />
        </button>
      </div>

      <div className="playback">
        <div className="playback-controls">
          <button aria-label="Shuffle" type="button">
            <Icon name="shuffle" />
          </button>
          <button aria-label="Previous track" type="button">
            <Icon name="skipBack" />
          </button>
          <button
            aria-label={isPlaying ? "Pause" : "Play"}
            className="main-play"
            onClick={onTogglePlay}
            type="button"
          >
            <Icon name={isPlaying ? "pause" : "play"} />
          </button>
          <button aria-label="Next track" type="button">
            <Icon name="skipForward" />
          </button>
          <button aria-label="Repeat" type="button">
            <Icon name="repeat" />
          </button>
        </div>
        <div className="progress-row">
          <span>1:47</span>
          <input
            aria-label="Song progress"
            max="100"
            min="0"
            onChange={(event) => onProgress(Number(event.target.value))}
            style={{ "--value": `${progress}%` } as CSSProperties}
            type="range"
            value={progress}
          />
          <span>4:12</span>
        </div>
      </div>

      <div className="player-options">
        <button aria-label="Queue" type="button">
          <Icon name="queue" />
        </button>
        <button aria-label={isMuted ? "Unmute" : "Mute"} onClick={onToggleMuted} type="button">
          <Icon name={isMuted ? "muted" : "volume"} />
        </button>
        <div className="volume-line">
          <span className={isMuted ? "muted" : ""} />
        </div>
        <button aria-label="Full screen" type="button">
          <Icon name="expand" />
        </button>
      </div>
    </footer>
  );
}
