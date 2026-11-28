import Badge from "./Badge";
import Icon from "./Icon";

type TrackCardProps =
  | {
      variant: "recent";
      title: string;
      artist: string;
      image: string;
      alt: string;
      playing?: boolean;
      onPlay: () => void;
    }
  | {
      variant: "discover";
      title: string;
      description: string;
      image: string;
      alt: string;
      match: string;
      onPlay: () => void;
    }
  | {
      variant: "mix";
      number: string;
      title: string;
      artists: string;
      image: string;
      onPlay: () => void;
    };

export default function TrackCard(props: TrackCardProps) {
  if (props.variant === "discover") {
    return (
      <article className="discover-card">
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
            onClick={props.onPlay}
            type="button"
          >
            <Icon name="play" />
          </button>
        </div>
      </article>
    );
  }

  if (props.variant === "mix") {
    return (
      <article className="mix-card">
        <img alt="" src={props.image} />
        <span className="mix-number">{props.number}</span>
        <div className="mix-copy">
          <h3>{props.title}</h3>
          <p>{props.artists}</p>
        </div>
        <button
          aria-label={`Play ${props.title}`}
          className="mix-play"
          onClick={props.onPlay}
          type="button"
        >
          <Icon name="play" />
        </button>
      </article>
    );
  }

  return (
    <article className="music-card">
      <div className="cover-wrap">
        <img alt={props.alt} src={props.image} />
        <button
          aria-label={`Play ${props.title}`}
          className="card-play"
          onClick={props.onPlay}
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
        <button aria-label={`More options for ${props.title}`} className="more-button" type="button">
          <span />
          <span />
          <span />
        </button>
      </div>
    </article>
  );
}
