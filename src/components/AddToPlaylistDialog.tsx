import { useState } from "react"
import type { Playlist, Track } from "../lib/api"
import { formatSongCount } from "../lib/format"
import Icon from "./Icon"
import Modal from "./Modal"

export default function AddToPlaylistDialog({
  track,
  playlists,
  onAdd,
  onClose,
}: {
  track: Track
  playlists: Playlist[]
  onAdd: (playlist: Playlist) => Promise<boolean>
  onClose: () => void
}) {
  const [savingId, setSavingId] = useState<string | null>(null)
  const [error, setError] = useState("")

  async function handleAdd(playlist: Playlist) {
    setSavingId(playlist.id)
    setError("")
    const added = await onAdd(playlist)
    setSavingId(null)

    if (added) onClose()
    else setError("Could not add this track. Is the backend running?")
  }

  return (
    <Modal
      onClose={onClose}
      subtitle={`Choose where “${track.title}” should go.`}
      title="Add to playlist"
    >
      <div className="playlist-picker">
        {playlists.length === 0 ? (
          <p className="picker-empty">
            No playlists yet. Create one from the sidebar first.
          </p>
        ) : (
          playlists.map((playlist) => {
            const alreadyAdded = playlist.trackIds.includes(track.id)

            return (
              <button
                className="playlist-picker-row"
                disabled={alreadyAdded || savingId !== null}
                key={playlist.id}
                onClick={() => handleAdd(playlist)}
                type="button"
              >
                <img alt="" src={playlist.image} />
                <span className="picker-copy">
                  <strong>{playlist.title}</strong>
                  <small>{formatSongCount(playlist.trackIds.length)}</small>
                </span>
                <span className="playlist-picker-action">
                  {alreadyAdded ? (
                    "Added"
                  ) : savingId === playlist.id ? (
                    "Adding…"
                  ) : (
                    <Icon name="plus" />
                  )}
                </span>
              </button>
            )
          })
        )}

        {error ? <p className="form-error">{error}</p> : null}
      </div>
    </Modal>
  )
}
