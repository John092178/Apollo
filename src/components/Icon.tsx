import type { ReactNode } from "react"

const icons = {
  home: <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z" />,

  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),

  library: (
    <>
      <path d="M4 4v16M9 4v16M14 7v13" />
      <path d="m17 6 3-1 2 13-3 .5Z" />
    </>
  ),

  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
  ),

  plus: <path d="M12 5v14M5 12h14" />,

  chevronLeft: <path d="m15 18-6-6 6-6" />,

  chevronRight: <path d="m9 18 6-6-6-6" />,

  play: <path d="m9 7 9 5-9 5Z" />,

  pause: (
    <>
      <path d="M9 7v10" />
      <path d="M15 7v10" />
    </>
  ),

  skipBack: (
    <>
      <path d="M19 20 9 12l10-8Z" />
      <path d="M5 19V5" />
    </>
  ),

  skipForward: (
    <>
      <path d="m5 4 10 8-10 8Z" />
      <path d="M19 5v14" />
    </>
  ),

  shuffle: (
    <>
      <path d="M16 3h5v5" />
      <path d="m4 20 5-5M21 3l-7 7M4 4l5 5M14 15l7 5M21 15v5h-5" />
    </>
  ),

  repeat: (
    <>
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4" />
      <path d="M21 13v2a3 3 0 0 1-3 3H3" />
    </>
  ),

  volume: (
    <>
      <path d="M11 5 6 9H2v6h4l5 4Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8 8 0 0 1 0 12" />
    </>
  ),

  muted: (
    <>
      <path d="M11 5 6 9H2v6h4l5 4Z" />
      <path d="m16 10 5 5M21 10l-5 5" />
    </>
  ),

  queue: (
    <>
      <path d="M4 6h11M4 12h11M4 18h7" />
      <path d="m17 15 4 3-4 3Z" />
    </>
  ),

  expand: (
    <>
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </>
  ),

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),

  close: <path d="M6 6l12 12M18 6 6 18" />,
}

export type IconName = keyof typeof icons

export default function Icon({
  name,

  className = "",
}: {
  name: IconName

  className?: string
}) {
  const glyph: ReactNode = icons[name]

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {glyph}
    </svg>
  )
}
