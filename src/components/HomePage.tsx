import type { Genre, Mix, Playlist, Track } from "../lib/api"
import {
  destinations,
  featuredPlaylist,
  moodPage,
  type AppPage,
} from "../data/tracks"
import Icon from "./Icon"
import SectionHeader from "./SectionHeader"
import TrackCard from "./TrackCard"

export default function HomePage({
  featured,
  featuredMeta,
  recentTracks,
  discoverPlaylists,
  mixes,
  genres,
  currentId,
  isPlaying,
  onPlayTrack,
  onPlayPlaylist,
  onPlayMix,
  onTogglePlay,
  onOpenPage,
  onOpenPlaylist,
  onMoreTrack,
}: {
  featured: Playlist
  featuredMeta: string
  recentTracks: Track[]
  discoverPlaylists: Playlist[]
  mixes: Mix[]
  genres: Genre[]
  currentId: string | null
  isPlaying: boolean
  onPlayTrack: (track: Track, queue?: Track[]) => void
  onPlayPlaylist: (playlist: Playlist) => void
  onPlayMix: (mix: Mix) => void
  onTogglePlay: () => void
  onOpenPage: (page: AppPage) => void
  onOpenPlaylist: (playlist: Playlist) => void
  onMoreTrack: (track: Track) => void
}) {
  const featuredPlaying =
    isPlaying && Boolean(currentId && featured.trackIds.includes(currentId))

  return (
    <>
      <section className="welcome">
        <div>
          <h1>Good evening, Alex</h1>
          <p className="intro">Let the day fade out. Here’s a soundtrack for your night.</p>
        </div>
        <div className="mood-filters" aria-label="Choose a mood">
          {genres.slice(0, 4).map((genre, index) => (
            <button
              className={index === 0 ? "selected" : ""}
              key={genre.id}
              onClick={() => onOpenPage(moodPage(genre.name))}
              type="button"
            >
              {genre.name}
            </button>
          ))}
        </div>
      </section>

      <section
        aria-label="Featured playlist"
        className="hero"
        onClick={() => onOpenPlaylist(featured)}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            onOpenPlaylist(featured)
          }
        }}
        role="link"
        tabIndex={0}
      >
        <div
          className="hero-image"
          style={{ backgroundImage: `url("${featured.image}")` }}
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="featured-label">
            <span />
            {featuredPlaylist.label}
          </p>
          <h2>{featured.title}</h2>
          <p>{featured.description}</p>
          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={(event) => {
                event.stopPropagation()
                if (featuredPlaying) onTogglePlay()
                else onPlayPlaylist(featured)
              }}
              type="button"
            >
              <span className="play-disc">
                <Icon name={featuredPlaying ? "pause" : "play"} />
              </span>
              {featuredPlaying ? "Pause playlist" : "Play playlist"}
            </button>
            <span>{featuredMeta}</span>
          </div>
        </div>
        <div className="moon-orbit">
          <span className="moon" />
          <span className="star star-one" />
          <span className="star star-two" />
        </div>
      </section>

      <section className="recent-section">
        <SectionHeader
          actionLabel="Show all"
          onAction={() => onOpenPage(destinations.recentlyPlayed)}
          subtitle="Pick up where you left off"
          title="Recently played"
        />
        <div className="card-grid">
          {recentTracks.slice(0, 4).map((track) => (
            <TrackCard
              alt={track.alt}
              artist={track.artist}
              image={track.image}
              key={track.id}
              onPlay={() => onPlayTrack(track, recentTracks)}
              onMore={() => onMoreTrack(track)}
              playing={currentId === track.id && isPlaying}
              title={track.title}
              variant="recent"
            />
          ))}
        </div>
      </section>

      <section className="discover-section">
        <SectionHeader
          actionLabel="Explore more"
          kicker="Curated from your listening"
          onAction={() => onOpenPage(destinations.discover)}
          subtitle="Fresh sounds selected for your after-dark rotation"
          title="Discover for you"
        />
        <div className="discover-grid">
          {discoverPlaylists.slice(0, 4).map((playlist) => (
            <TrackCard
              alt={playlist.alt}
              description={playlist.description}
              image={playlist.image}
              key={playlist.id}
              match={playlist.match ?? "Made for you"}
              onOpen={() => onOpenPlaylist(playlist)}
              onPlay={() => onPlayPlaylist(playlist)}
              title={playlist.title}
              variant="discover"
            />
          ))}
        </div>
      </section>

      <section className="mixes-section">
        <SectionHeader
          actionLabel="Show all"
          kicker="Updated every evening"
          onAction={() => onOpenPage(destinations.nightlyMixes)}
          subtitle="Familiar favorites, reshuffled for tonight"
          title="Your nightly mixes"
        />
        <div className="mix-grid">
          {mixes.map((mix) => (
            <TrackCard
              artists={mix.artists}
              image={mix.image}
              key={mix.id}
              number={mix.number}
              onOpen={() => onOpenPage(destinations.nightlyMixes)}
              onPlay={() => onPlayMix(mix)}
              title={mix.title}
              variant="mix"
            />
          ))}
        </div>
      </section>
    </>
  )
}
