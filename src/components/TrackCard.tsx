import type { KeyboardEvent } from "react"
import Badge from "./Badge"
import Icon from "./Icon"

type Openable = {
  onOpen?: () => void
}

type Moreable = {
  onMore?: () => void
}

function openable(onOpen: () => void) {
  return {
    onClick: onOpen,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.target !== event.currentTarget) return
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault()
        onOpen()
      }
    },
    role: "link" as const,
    tabIndex: 0,
  }
}

type TrackCardProps =
  | ({
      variant: "recent"
      title: string
      artist: string
      image: string
      alt: string
      playing?: boolean
      onPlay: () => void
    } & Openable &
      Moreable)
  | ({
      variant: "discover"
      title: string
      description: string
      image: string
      alt: string
      match: string
      onPlay: () => void
    } & Openable &
      Moreable)
  | ({
      variant: "mix"
      number: number
      title: string
      artists: string
      image: string
      onPlay: () => void
    } & Openable &
      Moreable)

export default function TrackCard(props: TrackCardProps) {
  const openProps = props.onOpen ? openable(props.onOpen) : {}

  if (props.variant === "discover") {
    return (
      <article className="discover-card" {...openProps}>
        <img alt={props.alt} src={props.image} />
        <div className="discover-scrim" />
        <Badge>{props.match}</Badge>
        <div className="discover-copy">
          <div>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
          </div>
          <button
            aria-label={`Play ${props.title}`}
            className="discover-play"
            onClick={(event) => {
              event.stopPropagation()
              props.onPlay()
            }}
            type="button"
          >
            <Icon name="play" />
          </button>
        </div>
      </article>
    )
  }

  if (props.variant === "mix") {
    return (
      <article className="mix-card" {...openProps}>
        <img alt="" src={props.image} />
        <span className="mix-number">
          {String(props.number).padStart(2, "0")}
        </span>
        <div className="mix-copy">
          <h3>{props.title}</h3>
          <p>{props.artists}</p>
        </div>
        <button
          aria-label={`Play ${props.title}`}
          className="mix-play"
          onClick={(event) => {
            event.stopPropagation()
            props.onPlay()
          }}
          type="button"
        >
          <Icon name="play" />
        </button>
      </article>
    )
  }

  return (
    <article className="music-card" {...openProps}>
      <div className="cover-wrap">
        <img alt={props.alt} src={props.image} />
        <button
          aria-label={`Play ${props.title}`}
          className="card-play"
          onClick={(event) => {
            event.stopPropagation()
            props.onPlay()
          }}
          type="button"
        >
          <Icon name="play" />
        </button>
        {props.playing ? <Badge tone="playing">Playing</Badge> : null}
      </div>
      <div className="card-copy">
        <div>
          <h3>{props.title}</h3>
          <p>{props.artist}</p>
        </div>
        <button
          aria-label={`More options for ${props.title}`}
          className="more-button"
          onClick={(event) => {
            event.stopPropagation()
            props.onMore?.()
          }}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </article>
  )
}
