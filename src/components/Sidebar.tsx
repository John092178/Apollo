import { destinations, type AppPage, type PageId } from "../data/tracks";
import type { Playlist } from "../lib/api";
import { formatSongCount } from "../lib/format";
import Icon, { type IconName } from "./Icon";

const primaryNav: { page: AppPage; icon: IconName }[] = [
  { page: destinations.home, icon: "home" },
  { page: destinations.search, icon: "search" },
  { page: destinations.library, icon: "library" },
];

export default function Sidebar({
  activeId,
  activePlaylistId,
  likedCount,
  playlists,
  onOpenPage,
  onOpenPlaylist,
  onCreatePlaylist,
}: {
  activeId: PageId;
  activePlaylistId?: string;
  likedCount: number;
  playlists: Playlist[];
  onOpenPage: (page: AppPage) => void;
  onOpenPlaylist: (playlist: Playlist) => void;
  onCreatePlaylist: () => void;
}) {
  return (
    <aside className="sidebar">
      <div className="brand" aria-label="Apollo">
        <span className="brand-mark">
          <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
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
        {primaryNav.map(({ page, icon }) => (
          <button
            aria-current={activeId === page.id ? "page" : undefined}
            className={activeId === page.id ? "nav-item active" : "nav-item"}
            key={page.id}
            onClick={() => onOpenPage(page)}
            type="button"
          >
            <Icon name={icon} />
            <span>{page.title}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-rule" />
      <div className="library-heading">
        <span>Your collection</span>
        <button
          aria-label="Create playlist"
          className="icon-button subtle"
          onClick={onCreatePlaylist}
          type="button"
        >
          <Icon name="plus" />
        </button>
      </div>
      <button
        aria-current={activeId === destinations.liked.id ? "page" : undefined}
        className={activeId === destinations.liked.id ? "collection-item active" : "collection-item"}
        onClick={() => onOpenPage(destinations.liked)}
        type="button"
      >
        <span className="liked-tile">
          <Icon name="heart" />
        </span>
        <span>
          <strong>Liked Songs</strong>
          <small>Playlist · {formatSongCount(likedCount)}</small>
        </span>
      </button>

      <div className="collection-list">
        {playlists.map((playlist) => {
          const isActive =
            activeId === "playlist" && activePlaylistId === playlist.id;

          return (
            <button
              aria-current={isActive ? "page" : undefined}
              className={isActive ? "collection-item active" : "collection-item"}
              key={playlist.id}
              onClick={() => onOpenPlaylist(playlist)}
              type="button"
            >
              <img alt="" className="collection-thumb" src={playlist.image} />
              <span>
                <strong>{playlist.title}</strong>
                <small>
                  Playlist · {formatSongCount(playlist.trackIds.length)}
                </small>
              </span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <span>Privacy</span>
        <span>Cookies</span>
        <span>Accessibility</span>
      </div>
    </aside>
  );
}
