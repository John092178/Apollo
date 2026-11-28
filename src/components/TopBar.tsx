import Icon from "./Icon";

export default function TopBar({
  canGoBack,
  canGoForward,
  onBack,
  onForward,
}: {
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
}) {
  return (
    <header className="topbar">
      <div className="history-controls">
        <button
          aria-disabled={!canGoBack}
          aria-label="Go back"
          className={canGoBack ? "icon-button" : "icon-button disabled"}
          onClick={() => {
            if (canGoBack) onBack();
          }}
          type="button"
        >
          <Icon name="chevronLeft" />
        </button>
        <button
          aria-disabled={!canGoForward}
          aria-label="Go forward"
          className={canGoForward ? "icon-button" : "icon-button disabled"}
          onClick={() => {
            if (canGoForward) onForward();
          }}
          type="button"
        >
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
  );
}
