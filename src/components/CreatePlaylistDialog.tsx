import { useState, type FormEvent } from "react"
import Modal from "./Modal"

export default function CreatePlaylistDialog({
  onClose,
  onCreate,
}: {
  onClose: () => void
  onCreate: (title: string, description: string) => Promise<boolean>
}) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      setError("Give your playlist a name.")
      return
    }

    setIsSaving(true)
    setError("")
    const created = await onCreate(trimmed, description.trim())
    setIsSaving(false)

    if (created) onClose()
    else setError("Could not create the playlist. Is the backend running?")
  }

  return (
    <Modal
      onClose={onClose}
      subtitle="It will be saved to the dummy API and added to your library."
      title="Create playlist"
    >
      <form className="modal-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Name</span>
          <input
            autoFocus
            maxLength={120}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Late night drive"
            type="text"
            value={title}
          />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            maxLength={500}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Optional — what is this playlist for?"
            rows={3}
            value={description}
          />
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <div className="modal-actions">
          <button className="secondary-button" onClick={onClose} type="button">
            Cancel
          </button>
          <button className="primary-button" disabled={isSaving} type="submit">
            {isSaving ? "Creating…" : "Create playlist"}
          </button>
        </div>
      </form>
    </Modal>
  )
}
