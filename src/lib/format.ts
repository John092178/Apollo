export function formatDuration(seconds: number) {
  const total = Math.max(0, Math.round(seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)

  if (hours > 0) return `${hours} hr ${minutes} min`
  return `${minutes} min`
}

export function formatSongCount(count: number) {
  return `${count} song${count === 1 ? "" : "s"}`
}
