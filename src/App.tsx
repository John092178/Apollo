import { useState, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const icons = {
  home: (
    <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z" />
  ),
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
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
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
};

function Icon({
  name,
  className = "",
}: {
  name: keyof typeof icons;
  className?: string;
}) {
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
      {icons[name]}
    </svg>
  );
}

const recentlyPlayed = [
  {
    title: "Midnight Reverie",
    artist: "Aria Sol",
    image:
      "https://images.unsplash.com/photo-1619045119136-349759036541?auto=format&fit=crop&w=600&q=88",
    alt: "Street light silhouetted against a purple evening sky",
  },
  {
    title: "Soft Horizons",
    artist: "Luna Coast",
    image:
      "https://images.unsplash.com/photo-1588864771943-0f8a0c0c04dd?auto=format&fit=crop&w=600&q=88",
    alt: "Warm sunset light above a soft layer of clouds",
  },
  {
    title: "Quiet Hours",
    artist: "Noah Vale",
    image:
      "https://images.unsplash.com/photo-1614989799749-6c1e704dca56?auto=format&fit=crop&w=600&q=88",
    alt: "Bright full moon floating in a deep night sky",
  },
  {
    title: "Drift",
    artist: "Mira Lane",
    image:
      "https://images.unsplash.com/photo-1651249098113-6b6c64c14a24?auto=format&fit=crop&w=600&q=88",
    alt: "A solitary figure standing by the sea at dusk",
  },
];

const filters = [
  "Midnight Chill",
  "Deep Focus",
  "Late Night Lo-Fi",
  "Sleep Soundscapes",
];

const discoveries = [
  {
    title: "Velvet Skies",
    description: "Dream pop and soft electronic",
    image:
      "https://images.unsplash.com/photo-1663970206537-2d24183b59c6?auto=format&fit=crop&w=600&q=88",
    alt: "Layered purple hills beneath a glowing gradient sky",
    match: "94% match",
  },
  {
    title: "Afterglow",
    description: "Warm synths for the late hours",
    image:
      "https://images.unsplash.com/photo-1663076128090-ca2a82da1a5c?auto=format&fit=crop&w=600&q=88",
    alt: "A smooth purple and orange shape on a dark background",
    match: "Made for you",
  },
  {
    title: "Astral Drift",
    description: "Ambient worlds without edges",
    image:
      "https://images.unsplash.com/photo-1682100615199-1bf3453dc910?auto=format&fit=crop&w=600&q=88",
    alt: "Purple mountains and stars in a blue night landscape",
    match: "New mix",
  },
  {
    title: "Slow Motion",
    description: "Downtempo beats and deep calm",
    image:
      "https://images.unsplash.com/photo-1754403754631-75ccec6ca1ed?auto=format&fit=crop&w=600&q=88",
    alt: "Flowing violet lines against a black background",
    match: "88% match",
  },
];

const nightlyMixes = [
  {
    number: "01",
    title: "Indigo Mix",
    artists: "Ólafur Arnalds, Hania Rani, Nils Frahm",
    image:
      "https://images.unsplash.com/photo-1758391407785-4e0ef1831f87?auto=format&fit=crop&w=320&q=88",
  },
  {
    number: "02",
    title: "Violet Mix",
    artists: "Men I Trust, The Marías, Rhye",
    image:
      "https://images.unsplash.com/photo-1518162899679-9c6f9c4b037c?auto=format&fit=crop&w=320&q=88",
  },
  {
    number: "03",
    title: "Blue Hour Mix",
    artists: "Tycho, Bonobo, Kiasmos",
    image:
      "https://images.unsplash.com/photo-1663720409030-db1596ba30a0?auto=format&fit=crop&w=320&q=88",
  },
];

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(42);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand" aria-label="Apollo">
          <span className="brand-mark">
            <svg
              aria-hidden="true"
              fill="none"
              height="18"
              viewBox="0 0 24 24"
              width="18"
            >
              <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="1.5" />
              <circle cx="12" cy="12" fill="white" r="2.25" />
              <path
                d="M12 4a8 8 0 0 1 6.9 4"
                opacity=".72"
                stroke="white"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
              <path
                d="M5.1 16A8 8 0 0 1 4 12"
                opacity=".45"
                stroke="white"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          </span>
          <span>Apollo</span>
        </div>

        <nav className="primary-nav" aria-label="Main navigation">
          {[
            ["Home", "home"],
            ["Search", "search"],
            ["Your Library", "library"],
          ].map(([label, icon]) => (
            <button
              className={`nav-item ${activeNav === label ? "active" : ""}`}
              key={label}
              onClick={() => setActiveNav(label)}
              type="button"
            >
              <Icon name={icon as keyof typeof icons} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-rule" />
        <div className="library-heading">
          <span>Your collection</span>
          <button aria-label="Create playlist" className="icon-button subtle" type="button">
            <Icon name="plus" />
          </button>
        </div>
        <button className="collection-item" type="button">
          <span className="liked-tile">
            <Icon name="heart" />
          </span>
          <span>
            <strong>Liked Songs</strong>
            <small>Playlist · 128 songs</small>
          </span>
        </button>

        <div className="sidebar-footer">
          <span>Privacy</span>
          <span>Cookies</span>
          <span>Accessibility</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="history-controls">
            <button aria-label="Go back" className="icon-button" type="button">
              <Icon name="chevronLeft" />
            </button>
            <button aria-label="Go forward" className="icon-button disabled" type="button">
              <Icon name="chevronRight" />
            </button>
          </div>
          <div className="profile-controls">
            <button aria-label="Notifications" className="icon-button notification" type="button">
              <Icon name="bell" />
              <span className="notification-dot" />
            </button>
            <button className="profile" type="button">
              <span className="avatar">A</span>
              <span>Alex Morgan</span>
              <Icon name="chevronRight" />
            </button>
          </div>
        </header>

        <div className="content-scroll">
          <section className="welcome">
            <div>
              <h1>Good evening, Alex</h1>
              <p className="intro">Let the day fade out. Here’s a soundtrack for your night.</p>
            </div>
            <div className="mood-filters" aria-label="Choose a mood">
              {filters.map((filter) => (
                <button
                  className={activeFilter === filter ? "selected" : ""}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter}
                </button>
              ))}
            </div>
          </section>

          <section className="hero" aria-label="Featured playlist">
            <div className="hero-image" />
            <div className="hero-overlay" />
            <div className="hero-content">
              <p className="featured-label">
                <span />
                Made for your night
              </p>
              <h2>Moonlit Melodies</h2>
              <p>
                Slow down with dreamy textures, mellow rhythms, and songs that glow after dark.
              </p>
              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  type="button"
                >
                  <span className="play-disc">
                    <Icon name={isPlaying ? "pause" : "play"} />
                  </span>
                  {isPlaying ? "Playing now" : "Play playlist"}
                </button>
                <span>32 tracks · 2 hr 18 min</span>
              </div>
            </div>
            <div className="moon-orbit">
              <span className="moon" />
              <span className="star star-one" />
              <span className="star star-two" />
            </div>
          </section>

          <section className="recent-section">
            <div className="section-heading">
              <div>
                <h2>Recently played</h2>
                <p>Pick up where you left off</p>
              </div>
              <button className="text-button" type="button">Show all</button>
            </div>

            <div className="card-grid">
              {recentlyPlayed.map((item, index) => (
                <article className="music-card" key={item.title}>
                  <div className="cover-wrap">
                    <img alt={item.alt} src={item.image} />
                    <button
                      aria-label={`Play ${item.title}`}
                      className="card-play"
                      onClick={() => setIsPlaying(true)}
                      type="button"
                    >
                      <Icon name="play" />
                    </button>
                    {index === 0 && <span className="now-playing">Playing</span>}
                  </div>
                  <div className="card-copy">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.artist}</p>
                    </div>
                    <button aria-label={`More options for ${item.title}`} className="more-button" type="button">
                      <span />
                      <span />
                      <span />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="discover-section">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Curated from your listening</p>
                <h2>Discover for you</h2>
                <p>Fresh sounds selected for your after-dark rotation</p>
              </div>
              <button className="text-button" type="button">Explore more</button>
            </div>

            <div className="discover-grid">
              {discoveries.map((item) => (
                <article className="discover-card" key={item.title}>
                  <img alt={item.alt} src={item.image} />
                  <div className="discover-scrim" />
                  <span className="match-label">{item.match}</span>
                  <div className="discover-copy">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                    <button
                      aria-label={`Play ${item.title}`}
                      className="discover-play"
                      onClick={() => setIsPlaying(true)}
                      type="button"
                    >
                      <Icon name="play" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mixes-section">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Updated every evening</p>
                <h2>Your nightly mixes</h2>
                <p>Familiar favorites, reshuffled for tonight</p>
              </div>
              <button className="text-button" type="button">Show all</button>
            </div>

            <div className="mix-grid">
              {nightlyMixes.map((mix) => (
                <article className="mix-card" key={mix.title}>
                  <img alt="" src={mix.image} />
                  <span className="mix-number">{mix.number}</span>
                  <div className="mix-copy">
                    <h3>{mix.title}</h3>
                    <p>{mix.artists}</p>
                  </div>
                  <button
                    aria-label={`Play ${mix.title}`}
                    className="mix-play"
                    onClick={() => setIsPlaying(true)}
                    type="button"
                  >
                    <Icon name="play" />
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="player">
        <div className="track-summary">
          <img
            alt="Midnight Reverie cover"
            src="https://images.unsplash.com/photo-1619045119136-349759036541?auto=format&fit=crop&w=160&q=88"
          />
          <div>
            <strong>Midnight Reverie</strong>
            <span>Aria Sol</span>
          </div>
          <button
            aria-label={isLiked ? "Remove from liked songs" : "Add to liked songs"}
            className={`like-button ${isLiked ? "liked" : ""}`}
            onClick={() => setIsLiked(!isLiked)}
            type="button"
          >
            <Icon name="heart" />
          </button>
        </div>

        <div className="playback">
          <div className="playback-controls">
            <button aria-label="Shuffle" type="button"><Icon name="shuffle" /></button>
            <button aria-label="Previous track" type="button"><Icon name="skipBack" /></button>
            <button
              aria-label={isPlaying ? "Pause" : "Play"}
              className="main-play"
              onClick={() => setIsPlaying(!isPlaying)}
              type="button"
            >
              <Icon name={isPlaying ? "pause" : "play"} />
            </button>
            <button aria-label="Next track" type="button"><Icon name="skipForward" /></button>
            <button aria-label="Repeat" type="button"><Icon name="repeat" /></button>
          </div>
          <div className="progress-row">
            <span>1:47</span>
            <input
              aria-label="Song progress"
              max="100"
              min="0"
              onChange={(event) => setProgress(Number(event.target.value))}
              style={{ "--value": `${progress}%` } as React.CSSProperties}
              type="range"
              value={progress}
            />
            <span>4:12</span>
          </div>
        </div>

        <div className="player-options">
          <button aria-label="Queue" type="button"><Icon name="queue" /></button>
          <button
            aria-label={isMuted ? "Unmute" : "Mute"}
            onClick={() => setIsMuted(!isMuted)}
            type="button"
          >
            <Icon name={isMuted ? "muted" : "volume"} />
          </button>
          <div className="volume-line"><span className={isMuted ? "muted" : ""} /></div>
          <button aria-label="Full screen" type="button"><Icon name="expand" /></button>
        </div>
      </footer>
    </div>
  );
}
