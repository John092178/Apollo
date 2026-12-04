import Icon from "../components/Icon"
import TrackList from "../components/TrackList"
import type { Track } from "../lib/api"
import { formatDuration, formatSongCount } from "../lib/format"

export default function LikedSongsPage({
  tracks,
  currentId,
  isPlaying,
  likedIds,
  onPlayTrack,
  onTogglePlay,
  onToggleLike,
  onMoreTrack,
}: {
  tracks: Track[]
  currentId: string | null
  isPlaying: boolean
  likedIds: string[]
  onPlayTrack: (track: Track, queue?: Track[]) => void
  onTogglePlay: () => void
  onToggleLike: (track: Track) => void
  onMoreTrack: (track: Track) => void
}) {
  const totalSeconds = tracks.reduce(
    (sum, track) => sum + track.durationSeconds,
    0,
  )
  const isCurrentInList = tracks.some((track) => track.id === currentId)

  function handlePlay() {
    if (isCurrentInList) onTogglePlay()
    else if (tracks[0]) onPlayTrack(tracks[0], tracks)
  }

  function handleShuffle() {
    if (tracks.length === 0) return
    const shuffled = [...tracks].sort(() => Math.random() - 0.5)
    onPlayTrack(shuffled[0], shuffled)
  }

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
            <span>{formatSongCount(tracks.length)}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDuration(totalSeconds)}</span>
          </p>
        </div>
      </section>

      <div className="playlist-controls">
        <button
          aria-label={isPlaying && isCurrentInList ? "Pause Liked Songs" : "Play Liked Songs"}
          className="big-play"
          disabled={tracks.length === 0}
          onClick={handlePlay}
          type="button"
        >
          <Icon name={isPlaying && isCurrentInList ? "pause" : "play"} />
        </button>
        <button
          aria-label="Shuffle Liked Songs"
          className="icon-button"
          disabled={tracks.length === 0}
          onClick={handleShuffle}
          type="button"
        >
          <Icon name="shuffle" />
        </button>
        <span className="controls-meta">Sorted by recently added</span>
      </div>

      <TrackList
        currentId={currentId}
        isPlaying={isPlaying}
        likedIds={likedIds}
        onPlayTrack={onPlayTrack}
        onToggleLike={onToggleLike}
        onTogglePlay={onTogglePlay}
        onMore={onMoreTrack}
        tracks={tracks}
      />
    </>
  )
}
