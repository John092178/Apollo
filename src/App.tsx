import { useEffect, useMemo, useReducer, useRef, useState } from "react"
import AddToPlaylistDialog from "./components/AddToPlaylistDialog"
import AddTracksDialog from "./components/AddTracksDialog"
import CreatePlaylistDialog from "./components/CreatePlaylistDialog"
import HomePage from "./components/HomePage"
import PlaceholderPage from "./components/PlaceholderPage"
import PlayerBar, { type RepeatMode } from "./components/PlayerBar"
import QueuePanel from "./components/QueuePanel"
import Sidebar from "./components/Sidebar"
import TopBar from "./components/TopBar"
import { staticCatalog } from "./data/catalog"
import { destinations, type AppPage } from "./data/tracks"
import {
  api,
  type Album,
  type Catalog,
  type Mix,
  type Playlist,
  type PlaylistWithTracks,
  type Track,
} from "./lib/api"
import { formatDuration, formatSongCount } from "./lib/format"
import CollectionPage from "./pages/CollectionPage"
import LibraryPage from "./pages/LibraryPage"
import LikedSongsPage from "./pages/LikedSongsPage"
import PlaylistPage from "./pages/PlaylistPage"
import SearchPage from "./pages/SearchPage"

type HistoryState = {
  entries: AppPage[]
  index: number
}

type HistoryAction =
  | { type: "push"; page: AppPage }
  | { type: "back" }
  | { type: "forward" }

function samePage(left: AppPage, right: AppPage) {
  return (
    left.id === right.id &&
    left.title === right.title &&
    left.playlistId === right.playlistId
  )
}

function historyReducer(
  state: HistoryState,
  action: HistoryAction,
): HistoryState {
  if (action.type === "back") {
    return state.index > 0 ? { ...state, index: state.index - 1 } : state
  }

  if (action.type === "forward") {
    return state.index < state.entries.length - 1
      ? { ...state, index: state.index + 1 }
      : state
  }

  const current = state.entries[state.index]
  if (samePage(current, action.page)) return state

  const entries = [...state.entries.slice(0, state.index + 1), action.page]
  return { entries, index: entries.length - 1 }
}

export default function App() {
  const [history, dispatch] = useReducer(historyReducer, {
    entries: [destinations.home],
    index: 0,
  })

  const [catalog, setCatalog] = useState<Catalog>(staticCatalog)
  const [catalogSource, setCatalogSource] = useState<"static" | "api">("static")
  const [catalogError, setCatalogError] = useState("")
  const [likedIds, setLikedIds] = useState<string[]>(staticCatalog.likedIds)
  const [recentIds, setRecentIds] = useState<string[]>(staticCatalog.recentIds)
  const [liveStatus, setLiveStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  )

  const [currentTrackId, setCurrentTrackId] = useState<string | null>(
    staticCatalog.recentIds[0] ?? null,
  )
  const [queueIds, setQueueIds] = useState<string[]>(staticCatalog.recentIds)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [isQueueOpen, setIsQueueOpen] = useState(false)
  const [repeat, setRepeat] = useState<RepeatMode>("off")
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(72)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [playlistData, setPlaylistData] = useState<PlaylistWithTracks | null>(
    null,
  )
  const [playlistStatus, setPlaylistStatus] = useState<
    "idle" | "loading" | "error"
  >("idle")
  const [playlistError, setPlaylistError] = useState("")
  const [playlistRetryKey, setPlaylistRetryKey] = useState(0)

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [addTracksPlaylist, setAddTracksPlaylist] = useState<Playlist | null>(
    null,
  )
  const [moreTrack, setMoreTrack] = useState<Track | null>(null)

  const scrollRef = useRef<HTMLDivElement>(null)
  const page = history.entries[history.index]
  const pagePlaylistId = page.playlistId

  const trackById = useMemo(
    () => new Map(catalog.tracks.map((track) => [track.id, track])),
    [catalog.tracks],
  )

  const resolveTracks = (ids: string[]) =>
    ids
      .map((id) => trackById.get(id))
      .filter((track): track is Track => Boolean(track))

  const currentTrack = currentTrackId
    ? (trackById.get(currentTrackId) ?? null)
    : null
  const queueTracks = resolveTracks(queueIds)
  const isLiked = currentTrack ? likedIds.includes(currentTrack.id) : false
  const likedTracks = resolveTracks(likedIds)

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0)
  }, [page])

  useEffect(() => {
    let cancelled = false

    api
      .getCatalog()
      .then((data) => {
        if (cancelled) return
        setCatalog(data)
        setLikedIds(data.likedIds)
        setRecentIds(data.recentIds)
        setCatalogSource("api")
        setCatalogError("")
      })
      .catch((reason: unknown) => {
        if (cancelled) return
        setCatalogSource("static")
        setCatalogError(
          reason instanceof Error ? reason.message : "The API is unreachable",
        )
      })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    setLiveStatus("loading")

    api
      .getLiveTracks()
      .then((liveTracks) => {
        if (cancelled) return
        setLiveStatus("ready")
        setCatalog((previous) => {
          const known = new Set(previous.tracks.map((track) => track.id))
          const mergedTracks = [
            ...previous.tracks,
            ...liveTracks.filter((track) => !known.has(track.id)),
          ]
          const livePlaylist = {
            id: "live-previews",
            title: "Live API Previews",
            description:
              "Real 30-second previews fetched live from the Deezer API to prove audio playback works.",
            image:
              liveTracks[0]?.image ??
              "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=88",
            alt: "Live API previews cover",
            match: "Live from Deezer",
            ownerId: "demo-user",
            trackIds: liveTracks.map((track) => track.id),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }

          const playlists = previous.playlists.some(
            (playlist) => playlist.id === "live-previews",
          )
            ? previous.playlists.map((playlist) =>
                playlist.id === "live-previews"
                  ? { ...playlist, ...livePlaylist }
                  : playlist,
              )
            : [livePlaylist, ...previous.playlists]

          return { ...previous, tracks: mergedTracks, playlists }
        })
      })
      .catch(() => {
        if (cancelled) return
        setLiveStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!pagePlaylistId) {
      setPlaylistStatus("idle")
      setPlaylistData(null)
      setPlaylistError("")
      return
    }

    let cancelled = false
    setPlaylistStatus("loading")
    setPlaylistError("")

    api
      .getPlaylist(pagePlaylistId)
      .then((data) => {
        if (cancelled) return
        setPlaylistData(data)
        setPlaylistStatus("idle")
        setCatalog((previous) => ({
          ...previous,
          playlists: previous.playlists.map((playlist) =>
            playlist.id === data.id
              ? { ...playlist, trackIds: data.trackIds }
              : playlist,
          ),
        }))
      })
      .catch((reason: unknown) => {
        if (cancelled) return
        setPlaylistData(null)
        setPlaylistStatus("error")
        setPlaylistError(
          reason instanceof Error
            ? reason.message
            : "Could not load this playlist",
        )
      })

    return () => {
      cancelled = true
    }
  }, [pagePlaylistId, playlistRetryKey])

  function openPage(next: AppPage) {
    dispatch({ type: "push", page: next })
  }

  function openPlaylistPage(playlist: Playlist) {
    openPage({
      id: "playlist",
      title: playlist.title,
      playlistId: playlist.id,
    })
  }

  function playTrack(track: Track, queue?: Track[]) {
    setCurrentTrackId(track.id)
    setQueueIds(queue ? queue.map((item) => item.id) : [track.id])
    setProgress(0)
    setIsPlaying(true)

    api
      .recordPlay(track.id)
      .then(() => {
        setRecentIds((previous) => [
          track.id,
          ...previous.filter((id) => id !== track.id),
        ])
      })
      .catch(() => {
        // Listening still works when the dummy API is offline.
      })
  }

  function playPlaylist(playlist: Playlist) {
    const tracks =
      playlistData && playlistData.id === playlist.id
        ? playlistData.tracks
        : resolveTracks(playlist.trackIds)

    if (tracks[0]) playTrack(tracks[0], tracks)
    else openPlaylistPage(playlist)
  }

  function playMix(mix: Mix) {
    const tracks = resolveTracks(mix.trackIds)
    if (tracks[0]) playTrack(tracks[0], tracks)
  }

  function playAlbum(album: Album) {
    const albumTracks = catalog.tracks.filter(
      (track) => track.album === album.title || track.artist === album.artist,
    )
    const tracks = albumTracks.length > 0 ? albumTracks : catalog.tracks.slice(0, 8)
    if (tracks[0]) playTrack(tracks[0], tracks)
  }

  function advance(automatic: boolean) {
    const tracks = queueTracks
    if (tracks.length === 0) return

    if (repeat === "one" && automatic) {
      setProgress(0)
      setIsPlaying(true)

      const audio = audioRef.current
      if (audio && currentTrack?.audioUrl) {
        audio.currentTime = 0
        void audio.play().catch(() => setIsPlaying(false))
      }

      return
    }

    if (isShuffle) {
      const candidates = tracks.filter(
        (track) => track.id !== currentTrackId,
      )
      const pool = candidates.length > 0 ? candidates : tracks
      const next = pool[Math.floor(Math.random() * pool.length)]
      if (next) playTrack(next, tracks)
      return
    }

    const index = tracks.findIndex((track) => track.id === currentTrackId)
    let nextIndex = index === -1 ? 0 : index + 1

    if (nextIndex >= tracks.length) {
      if (repeat === "all" || !automatic) nextIndex = 0
      else {
        setIsPlaying(false)
        setProgress(0)
        return
      }
    }

    const next = tracks[nextIndex]
    if (next) playTrack(next, tracks)
  }

  function stepBack() {
    if (progress > 5) {
      setProgress(0)

      const audio = audioRef.current
      if (audio && currentTrack?.audioUrl) audio.currentTime = 0

      return
    }

    if (queueTracks.length === 0) return

    const index = queueTracks.findIndex(
      (track) => track.id === currentTrackId,
    )
    const previousIndex = index <= 0 ? queueTracks.length - 1 : index - 1
    const previous = queueTracks[previousIndex]
    if (previous) playTrack(previous, queueTracks)
  }

  const advanceRef = useRef(advance)
  advanceRef.current = advance

  useEffect(() => {
    if (!isPlaying || !currentTrack || currentTrack.audioUrl) return

    const step = 100 / Math.max(1, currentTrack.durationSeconds)
    const timer = window.setInterval(() => {
      setProgress((previous) => {
        const next = previous + step
        if (next >= 100) {
          window.setTimeout(() => advanceRef.current(true), 0)
          return 0
        }
        return next
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isPlaying, currentTrack])

  function handleSeek(value: number) {
    setProgress(value)

    const audio = audioRef.current
    if (audio && currentTrack?.audioUrl && Number.isFinite(audio.duration)) {
      audio.currentTime = (value / 100) * audio.duration
    }
  }

  function handleVolume(value: number) {
    setVolume(value)
    if (value > 0 && isMuted) setIsMuted(false)
  }

  function togglePlay() {
    if (!currentTrack) {
      const first = resolveTracks(recentIds)[0] ?? catalog.tracks[0]
      if (first) playTrack(first, resolveTracks(recentIds))
      return
    }
    setIsPlaying((playing) => !playing)
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = (isMuted ? 0 : volume) / 100
  }, [isMuted, volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (!currentTrack?.audioUrl) {
      audio.pause()
      audio.removeAttribute("src")
      audio.load()
      return
    }

    if (audio.src !== currentTrack.audioUrl) {
      audio.src = currentTrack.audioUrl
      audio.load()
    }

    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false))
    } else {
      audio.pause()
    }
  }, [currentTrack?.id, currentTrack?.audioUrl, isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentTrack?.audioUrl) return

    function updateProgress() {
      if (!audio || !Number.isFinite(audio.duration)) return
      setProgress((audio.currentTime / audio.duration) * 100)
    }

    function handleEnded() {
      advanceRef.current(true)
    }

    audio.addEventListener("timeupdate", updateProgress)
    audio.addEventListener("ended", handleEnded)
    return () => {
      audio.removeEventListener("timeupdate", updateProgress)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [currentTrack?.audioUrl])

  function cycleRepeat() {
    setRepeat((mode) =>
      mode === "off" ? "all" : mode === "all" ? "one" : "off",
    )
  }

  function toggleLike(track: Track) {
    const wasLiked = likedIds.includes(track.id)

    setLikedIds((previous) =>
      wasLiked
        ? previous.filter((id) => id !== track.id)
        : [track.id, ...previous],
    )

    const request = wasLiked ? api.unlikeTrack : api.likeTrack
    request(track.id).catch(() => {
      setLikedIds((previous) =>
        wasLiked
          ? previous.includes(track.id)
            ? previous
            : [track.id, ...previous]
          : previous.filter((id) => id !== track.id),
      )
    })
  }

  function syncPlaylist(updated: PlaylistWithTracks) {
    setCatalog((previous) => ({
      ...previous,
      playlists: previous.playlists.map((playlist) =>
        playlist.id === updated.id
          ? { ...playlist, trackIds: updated.trackIds, updatedAt: updated.updatedAt }
          : playlist,
      ),
    }))
    setPlaylistData((previous) =>
      previous && previous.id === updated.id ? updated : previous,
    )
  }

  async function createPlaylist(
    title: string,
    description: string,
  ): Promise<boolean> {
    try {
      const playlist = await api.createPlaylist({ title, description })
      setCatalog((previous) => ({
        ...previous,
        playlists: [playlist, ...previous.playlists],
      }))
      openPlaylistPage(playlist)
      return true
    } catch {
      return false
    }
  }

  async function addTracks(
    playlist: Playlist,
    trackIds: string[],
  ): Promise<boolean> {
    try {
      const updated = await api.addTracks(playlist.id, trackIds)
      syncPlaylist(updated)
      return true
    } catch {
      return false
    }
  }

  async function addTrackToPlaylist(
    playlist: Playlist,
    track: Track,
  ): Promise<boolean> {
    try {
      const updated = await api.addTracks(playlist.id, [track.id])
      syncPlaylist(updated)
      return true
    } catch {
      return false
    }
  }

  async function removeTrack(playlist: Playlist, track: Track) {
    try {
      const updated = await api.removeTrack(playlist.id, track.id)
      syncPlaylist(updated)
    } catch {
      // Keep the current view; the next playlist fetch will reconcile.
    }
  }

  function toggleFullscreen() {
    if (typeof document === "undefined") return
    if (document.fullscreenElement) {
      void document.exitFullscreen()
    } else {
      void document.documentElement.requestFullscreen?.()
    }
  }

  function rotatedTracks(title: string) {
    if (catalog.tracks.length === 0) return []
    const offset = title.length % catalog.tracks.length
    return [
      ...catalog.tracks.slice(offset),
      ...catalog.tracks.slice(0, offset),
    ]
  }

  const playlistPage = pagePlaylistId
    ? (playlistData?.id === pagePlaylistId
        ? playlistData
        : catalog.playlists.find((playlist) => playlist.id === pagePlaylistId)) ??
      null
    : null
  const playlistPageTracks = pagePlaylistId
    ? playlistData?.id === pagePlaylistId
      ? playlistData.tracks
      : resolveTracks(playlistPage?.trackIds ?? [])
    : []

  let pageContent = <PlaceholderPage title={page.title} />

  if (page.id === "home") {
    const featured =
      catalog.playlists.find((playlist) => playlist.id === "moonlit-melodies") ??
      catalog.playlists[0]
    const featuredTracks = featured ? resolveTracks(featured.trackIds) : []
    const discover = catalog.playlists.filter(
      (playlist) => playlist.id !== featured?.id,
    )

    pageContent = (
      <HomePage
        currentId={currentTrackId}
        discoverPlaylists={discover}
        featured={featured}
        featuredMeta={
          featured
            ? `${formatSongCount(featuredTracks.length)} · ${formatDuration(
                featuredTracks.reduce(
                  (total, track) => total + track.durationSeconds,
                  0,
                ),
              )}`
            : ""
        }
        genres={catalog.genres}
        isPlaying={isPlaying}
        mixes={catalog.mixes}
        onMoreTrack={setMoreTrack}
        onOpenPage={openPage}
        onOpenPlaylist={openPlaylistPage}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
        onTogglePlay={togglePlay}
        recentTracks={resolveTracks(recentIds)}
      />
    )
  } else if (page.id === "liked") {
    pageContent = (
      <LikedSongsPage
        currentId={currentTrackId}
        isPlaying={isPlaying}
        likedIds={likedIds}
        onMoreTrack={setMoreTrack}
        onPlayTrack={playTrack}
        onToggleLike={toggleLike}
        onTogglePlay={togglePlay}
        tracks={likedTracks}
      />
    )
  } else if (page.id === "search") {
    pageContent = (
      <SearchPage
        genres={catalog.genres}
        onMoreTrack={setMoreTrack}
        onOpenPage={openPage}
        onOpenPlaylist={openPlaylistPage}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
      />
    )
  } else if (page.id === "library") {
    pageContent = (
      <LibraryPage
        albums={catalog.albums}
        likedCount={likedTracks.length}
        mixes={catalog.mixes}
        onOpenPage={openPage}
        onOpenPlaylist={openPlaylistPage}
        onPlayAlbum={playAlbum}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        playlists={catalog.playlists}
      />
    )
  } else if (page.id === "playlist") {
    pageContent = (
      <PlaylistPage
        currentId={currentTrackId}
        error={playlistError}
        isPlaying={isPlaying}
        likedIds={likedIds}
        onAddTracks={setAddTracksPlaylist}
        onMoreTrack={setMoreTrack}
        onOpenPlaylist={openPlaylistPage}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
        onRemoveTrack={removeTrack}
        onRetry={() => setPlaylistRetryKey((value) => value + 1)}
        onToggleLike={toggleLike}
        onTogglePlay={togglePlay}
        playlist={playlistPage}
        relatedPlaylists={catalog.playlists.filter(
          (playlist) => playlist.id !== pagePlaylistId,
        )}
        status={playlistStatus}
        tracks={playlistPageTracks}
      />
    )
  } else if (page.id === "recently-played") {
    pageContent = (
      <CollectionPage
        currentId={currentTrackId}
        isPlaying={isPlaying}
        kicker="Your history"
        onMoreTrack={setMoreTrack}
        onOpenPlaylist={openPlaylistPage}
        onPlayAlbum={playAlbum}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
        subtitle="The songs and mixes that carried you through the week"
        title={page.title}
        tracks={resolveTracks(recentIds)}
      />
    )
  } else if (page.id === "discover") {
    pageContent = (
      <CollectionPage
        currentId={currentTrackId}
        isPlaying={isPlaying}
        kicker="Curated from your listening"
        onMoreTrack={setMoreTrack}
        onOpenPlaylist={openPlaylistPage}
        onPlayAlbum={playAlbum}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
        playlists={catalog.playlists}
        subtitle="Fresh sounds selected for your after-dark rotation"
        title={page.title}
      />
    )
  } else if (page.id === "nightly-mixes") {
    pageContent = (
      <CollectionPage
        currentId={currentTrackId}
        isPlaying={isPlaying}
        kicker="Updated every evening"
        mixes={catalog.mixes}
        onMoreTrack={setMoreTrack}
        onOpenPlaylist={openPlaylistPage}
        onPlayAlbum={playAlbum}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
        subtitle="Familiar favorites, reshuffled for tonight"
        title={page.title}
      />
    )
  } else if (page.id === "albums") {
    pageContent = (
      <CollectionPage
        albums={catalog.albums}
        currentId={currentTrackId}
        isPlaying={isPlaying}
        kicker="Your collection"
        onMoreTrack={setMoreTrack}
        onOpenPlaylist={openPlaylistPage}
        onPlayAlbum={playAlbum}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
        subtitle="Full records from the artists you keep close"
        title={page.title}
      />
    )
  } else if (page.id === "mood") {
    pageContent = (
      <CollectionPage
        currentId={currentTrackId}
        isPlaying={isPlaying}
        kicker="Mood"
        onMoreTrack={setMoreTrack}
        onOpenPlaylist={openPlaylistPage}
        onPlayAlbum={playAlbum}
        onPlayMix={playMix}
        onPlayPlaylist={playPlaylist}
        onPlayTrack={playTrack}
        playlists={catalog.playlists.slice(0, 4)}
        subtitle={`Handpicked for a ${page.title.toLowerCase()} kind of night`}
        title={page.title}
        tracks={rotatedTracks(page.title).slice(0, 8)}
      />
    )
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeId={page.id}
        activePlaylistId={page.playlistId}
        likedCount={likedTracks.length}
        onCreatePlaylist={() => setIsCreateOpen(true)}
        onOpenPage={openPage}
        onOpenPlaylist={openPlaylistPage}
        playlists={catalog.playlists}
      />

      <main className="main-content">
        <TopBar
          canGoBack={history.index > 0}
          canGoForward={history.index < history.entries.length - 1}
          onBack={() => dispatch({ type: "back" })}
          onForward={() => dispatch({ type: "forward" })}
        />

        <div className="content-scroll" ref={scrollRef}>
          {catalogSource === "static" && catalogError ? (
            <p className="api-banner">
              Showing bundled sample data — the dummy API is offline.
            </p>
          ) : null}
          {liveStatus === "ready" ? (
            <p className="api-banner live-banner">
              <strong>Live audio ready.</strong> Open{" "}
              <strong>Live API Previews</strong> in your library to play real
              30-second tracks from the Deezer API.
            </p>
          ) : null}
          {pageContent}
        </div>
      </main>

      {isQueueOpen ? (
        <QueuePanel
          currentId={currentTrackId}
          isPlaying={isPlaying}
          onClose={() => setIsQueueOpen(false)}
          onPlay={(track) => playTrack(track, queueTracks)}
          queue={queueTracks}
        />
      ) : null}

      <PlayerBar
        isLiked={isLiked}
        isMuted={isMuted}
        isPlaying={isPlaying}
        isQueueOpen={isQueueOpen}
        isShuffle={isShuffle}
        onCycleRepeat={cycleRepeat}
        onNext={() => advance(false)}
        onPrevious={stepBack}
        onProgress={handleSeek}
        onToggleFullscreen={toggleFullscreen}
        onToggleLiked={() => currentTrack && toggleLike(currentTrack)}
        onToggleMuted={() => setIsMuted((muted) => !muted)}
        onTogglePlay={togglePlay}
        onToggleQueue={() => setIsQueueOpen((open) => !open)}
        onToggleShuffle={() => setIsShuffle((shuffle) => !shuffle)}
        onVolume={handleVolume}
        progress={progress}
        repeat={repeat}
        track={currentTrack}
        volume={volume}
      />

      {isCreateOpen ? (
        <CreatePlaylistDialog
          onClose={() => setIsCreateOpen(false)}
          onCreate={createPlaylist}
        />
      ) : null}

      {addTracksPlaylist ? (
        <AddTracksDialog
          onAdd={(trackIds) => addTracks(addTracksPlaylist, trackIds)}
          onClose={() => setAddTracksPlaylist(null)}
          playlist={addTracksPlaylist}
          tracks={catalog.tracks}
        />
      ) : null}

      {moreTrack ? (
        <AddToPlaylistDialog
          onAdd={(playlist) => addTrackToPlaylist(playlist, moreTrack)}
          onClose={() => setMoreTrack(null)}
          playlists={catalog.playlists}
          track={moreTrack}
        />
      ) : null}

      <audio ref={audioRef} preload="metadata" />
    </div>
  )
}
