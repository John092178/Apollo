import {
  destinations,
  discoveries,
  featuredPlaylist,
  moodPage,
  moods,
  nightlyMixes,
  recentlyPlayed,
  type AppPage,
} from "../data/tracks";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import TrackCard from "./TrackCard";

export default function HomePage({
  isPlaying,
  onPlay,
  onTogglePlay,
  onOpenPage,
}: {
  isPlaying: boolean;
  onPlay: () => void;
  onTogglePlay: () => void;
  onOpenPage: (page: AppPage) => void;
}) {
  return (
    <>
      <section className="welcome">
        <div>
          <h1>Good evening, Alex</h1>
          <p className="intro">Let the day fade out. Here’s a soundtrack for your night.</p>
        </div>
        <div className="mood-filters" aria-label="Choose a mood">
          {moods.map((mood) => (
            <button
              className={mood === moods[0] ? "selected" : ""}
              key={mood}
              onClick={() => onOpenPage(moodPage(mood))}
              type="button"
            >
              {mood}
            </button>
          ))}
        </div>
      </section>

      <section
        aria-label="Featured playlist"
        className="hero"
        onClick={() => onOpenPage(destinations.moonlitMelodies)}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpenPage(destinations.moonlitMelodies);
          }
        }}
        role="link"
        tabIndex={0}
      >
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="featured-label">
            <span />
            {featuredPlaylist.label}
          </p>
          <h2>{destinations.moonlitMelodies.title}</h2>
          <p>{featuredPlaylist.description}</p>
          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={(event) => {
                event.stopPropagation();
                onTogglePlay();
              }}
              type="button"
            >
              <span className="play-disc">
                <Icon name={isPlaying ? "pause" : "play"} />
              </span>
              {isPlaying ? "Playing now" : "Play playlist"}
            </button>
            <span>{featuredPlaylist.meta}</span>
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
          {recentlyPlayed.map((track, index) => (
            <TrackCard
              alt={track.alt}
              artist={track.artist}
              image={track.image}
              key={track.title}
              onPlay={onPlay}
              playing={index === 0}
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
          {discoveries.map((item) => (
            <TrackCard
              alt={item.alt}
              description={item.description}
              image={item.image}
              key={item.title}
              match={item.match}
              onPlay={onPlay}
              title={item.title}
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
          {nightlyMixes.map((mix) => (
            <TrackCard
              artists={mix.artists}
              image={mix.image}
              key={mix.title}
              number={mix.number}
              onPlay={onPlay}
              title={mix.title}
              variant="mix"
            />
          ))}
        </div>
      </section>
    </>
  );
}
