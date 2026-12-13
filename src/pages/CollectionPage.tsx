import SectionHeader from "../components/SectionHeader"
import TrackCard from "../components/TrackCard"
import type { Album, Mix, Playlist, Track } from "../lib/api"

export default function CollectionPage({
  title,
  kicker,
  subtitle,
  tracks = [],
  playlists = [],
  mixes = [],
  albums = [],
  currentId,
  isPlaying,
  onPlayTrack,
  onPlayPlaylist,
  onPlayMix,
  onPlayAlbum,
  onOpenPlaylist,
  onMoreTrack,
}: {
  title: string
  kicker: string
  subtitle: string
  tracks?: Track[]
  playlists?: Playlist[]
  mixes?: Mix[]
  albums?: Album[]
  currentId: string | null
  isPlaying: boolean
  onPlayTrack: (track: Track, queue?: Track[]) => void
  onPlayPlaylist: (playlist: Playlist) => void
  onPlayMix: (mix: Mix) => void
  onPlayAlbum: (album: Album) => void
  onOpenPlaylist: (playlist: Playlist) => void
  onMoreTrack: (track: Track) => void
}) {
  const isEmpty =
    tracks.length === 0 &&
    playlists.length === 0 &&
    mixes.length === 0 &&
    albums.length === 0

  return (
    <>
      <section className="welcome">
        <div>
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          <p className="intro">{subtitle}</p>
        </div>
      </section>

      {tracks.length > 0 ? (
        <section className="page-section">
          <SectionHeader
            subtitle="Tap any cover to start listening"
            title="Tracks"
          />
          <div className="card-grid">
            {tracks.map((track) => (
              <TrackCard
                alt={track.alt}
                artist={track.artist}
                image={track.image}
                key={track.id}
                onPlay={() => onPlayTrack(track, tracks)}
                onMore={() => onMoreTrack(track)}
                playing={currentId === track.id && isPlaying}
                title={track.title}
                variant="recent"
              />
            ))}
          </div>
        </section>
      ) : null}

      {playlists.length > 0 ? (
        <section className="page-section">
          <SectionHeader
            subtitle="Collections picked for the after-hours"
            title="Playlists"
          />
          <div className="discover-grid">
            {playlists.map((playlist) => (
              <TrackCard
                alt={playlist.alt}
                description={playlist.description}
                image={playlist.image}
                key={playlist.id}
                match={playlist.match ?? "Playlist"}
                onOpen={() => onOpenPlaylist(playlist)}
                onPlay={() => onPlayPlaylist(playlist)}
                title={playlist.title}
                variant="discover"
              />
            ))}
          </div>
        </section>
      ) : null}

      {mixes.length > 0 ? (
        <section className="page-section">
          <SectionHeader
            subtitle="Familiar favorites, reshuffled"
            title="Nightly mixes"
          />
          <div className="mix-grid">
            {mixes.map((mix) => (
              <TrackCard
                artists={mix.artists}
                image={mix.image}
                key={mix.id}
                number={mix.number}
                onPlay={() => onPlayMix(mix)}
                title={mix.title}
                variant="mix"
              />
            ))}
          </div>
        </section>
      ) : null}

      {albums.length > 0 ? (
        <section className="page-section">
          <SectionHeader subtitle="Full records to sink into" title="Albums" />
          <div className="card-grid">
            {albums.map((album) => (
              <TrackCard
                alt={album.alt}
                artist={album.artist}
                image={album.image}
                key={album.id}
                onOpen={() => onPlayAlbum(album)}
                onPlay={() => onPlayAlbum(album)}
                title={album.title}
                variant="recent"
              />
            ))}
          </div>
        </section>
      ) : null}

      {isEmpty ? (
        <div className="empty-state">
          <h3>Nothing here yet</h3>
          <p>Play a few tracks and this page will fill up.</p>
        </div>
      ) : null}
    </>
  )
}
