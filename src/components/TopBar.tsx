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
    </header>
  );
}
