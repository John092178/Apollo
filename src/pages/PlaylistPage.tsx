import Icon from "../components/Icon"
import SectionHeader from "../components/SectionHeader"
import TrackCard from "../components/TrackCard"
import TrackList from "../components/TrackList"
import type { Playlist, Track } from "../lib/api"
import { formatDuration, formatSongCount } from "../lib/format"

export default function PlaylistPage({
  playlist,
  tracks,
  relatedPlaylists,
  status,
  error,
  currentId,
  isPlaying,
  likedIds,
  onPlayTrack,
  onTogglePlay,
  onToggleLike,
  onOpenPlaylist,
  onPlayPlaylist,
  onAddTracks,
  onRemoveTrack,
  onRetry,
  onMoreTrack,
}: {
  playlist: Playlist | null
  tracks: Track[]
  relatedPlaylists: Playlist[]
  status: "idle" | "loading" | "error"
  error: string
  currentId: string | null
  isPlaying: boolean
  likedIds: string[]
  onPlayTrack: (track: Track, queue?: Track[]) => void
  onTogglePlay: () => void
  onToggleLike: (track: Track) => void
  onOpenPlaylist: (playlist: Playlist) => void
  onPlayPlaylist: (playlist: Playlist) => void
  onAddTracks: (playlist: Playlist) => void
  onRemoveTrack: (playlist: Playlist, track: Track) => void
  onRetry: () => void
  onMoreTrack: (track: Track) => void
}) {
  if (!playlist) {
    if (status === "error") {
      return (
        <div className="empty-state">
          <h3>Could not load this playlist</h3>
          <p>{error}</p>
          <button className="text-button" onClick={onRetry} type="button">
            Try again
          </button>
        </div>
      )
    }

    return (
      <div className="empty-state">
        <h3>Loading playlist…</h3>
        <p>Fetching tracks from the dummy API.</p>
      </div>
    )
  }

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
      <section aria-label={playlist.title} className="page-hero">
        <div className="page-cover">
          <img alt={playlist.alt} src={playlist.image} />
        </div>
        <div className="page-hero-copy">
          <p className="eyebrow">Playlist</p>
          <h1>{playlist.title}</h1>
          <p className="page-description">{playlist.description}</p>
          <p className="page-meta">
            <span>Made for Alex</span>
            <span aria-hidden="true">·</span>
            <span>{formatSongCount(tracks.length)}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDuration(totalSeconds)}</span>
          </p>
        </div>
      </section>

      <div className="playlist-controls">
        <button
          aria-label={
            isPlaying && isCurrentInList
              ? `Pause ${playlist.title}`
              : `Play ${playlist.title}`
          }
          className="big-play"
          disabled={tracks.length === 0}
          onClick={handlePlay}
          type="button"
        >
          <Icon name={isPlaying && isCurrentInList ? "pause" : "play"} />
        </button>
        <button
          aria-label="Shuffle playlist"
          className="icon-button"
          disabled={tracks.length === 0}
          onClick={handleShuffle}
          type="button"
        >
          <Icon name="shuffle" />
        </button>
        <button
          className="secondary-button"
          onClick={() => onAddTracks(playlist)}
          type="button"
        >
          <Icon name="plus" />
          Add tracks
        </button>
        <span className="controls-meta">
          {tracks.length === 0
            ? "This playlist is empty — add a few tracks"
            : "Click a row to play"}
        </span>
      </div>

      <TrackList
        currentId={currentId}
        isPlaying={isPlaying}
        likedIds={likedIds}
        onPlayTrack={onPlayTrack}
        onRemove={(track) => onRemoveTrack(playlist, track)}
        onToggleLike={onToggleLike}
        onTogglePlay={onTogglePlay}
        onMore={onMoreTrack}
        tracks={tracks}
      />

      {relatedPlaylists.length > 0 ? (
        <section className="discover-section">
          <SectionHeader
            actionLabel="Explore more"
            kicker="More like this"
            subtitle="Playlists that share this quiet glow"
            title="You might also like"
          />
          <div className="discover-grid">
            {relatedPlaylists.slice(0, 4).map((related) => (
              <TrackCard
                alt={related.alt}
                description={related.description}
                image={related.image}
                key={related.id}
                match={related.match ?? "Made for you"}
                onOpen={() => onOpenPlaylist(related)}
                onPlay={() => onPlayPlaylist(related)}
                title={related.title}
                variant="discover"
              />
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
