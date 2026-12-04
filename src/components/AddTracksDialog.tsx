import { useMemo, useState, type FormEvent } from "react"
import type { Playlist, Track } from "../lib/api"
import Icon from "./Icon"
import Modal from "./Modal"

export default function AddTracksDialog({
  playlist,
  tracks,
  onClose,
  onAdd,
}: {
  playlist: Playlist
  tracks: Track[]
  onClose: () => void
  onAdd: (trackIds: string[]) => Promise<boolean>
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")

  const available = useMemo(() => {
    const needle = filter.trim().toLowerCase()
    return tracks.filter((track) => {
      if (playlist.trackIds.includes(track.id)) return false
      if (!needle) return true
      return (
        track.title.toLowerCase().includes(needle) ||
        track.artist.toLowerCase().includes(needle) ||
        track.album.toLowerCase().includes(needle)
      )
    })
  }, [filter, playlist.trackIds, tracks])

  function toggleTrack(id: string) {
    setSelected((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (selected.size === 0) return

    setIsSaving(true)
    setError("")
    const added = await onAdd(Array.from(selected))
    setIsSaving(false)

    if (added) onClose()
    else setError("Could not add tracks. Is the backend running?")
  }

  return (
    <Modal
      onClose={onClose}
      subtitle={`Pick songs for “${playlist.title}”.`}
      title="Add tracks"
    >
      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="search-field picker-search">
          <Icon name="search" />
          <input
            aria-label="Filter tracks"
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Filter by song, artist, or album"
            type="text"
            value={filter}
          />
        </div>

        <div className="track-picker">
          {available.length === 0 ? (
            <p className="picker-empty">No more tracks match this filter.</p>
          ) : (
            available.map((track) => (
              <label
                className={selected.has(track.id) ? "picker-row selected" : "picker-row"}
                key={track.id}
              >
                <input
                  checked={selected.has(track.id)}
                  onChange={() => toggleTrack(track.id)}
                  type="checkbox"
                />
                <img alt="" src={track.image} />
                <span className="picker-copy">
                  <strong>{track.title}</strong>
                  <small>
                    {track.artist} · {track.album}
                  </small>
                </span>
                <span className="picker-duration">{track.duration}</span>
              </label>
            ))
          )}
        </div>

        {error ? <p className="form-error">{error}</p> : null}

        <div className="modal-actions">
          <span className="modal-count">
            {selected.size} selected
          </span>
          <button className="secondary-button" onClick={onClose} type="button">
            Cancel
          </button>
          <button
            className="primary-button"
            disabled={isSaving || selected.size === 0}
            type="submit"
          >
            {isSaving ? "Adding…" : "Add to playlist"}
          </button>
        </div>
      </form>
    </Modal>
  )
}
