import { useEffect, useReducer, useRef, useState } from "react";
import HomePage from "./components/HomePage";
import PlaceholderPage from "./components/PlaceholderPage";
import PlayerBar from "./components/PlayerBar";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import { destinations, type AppPage } from "./data/tracks";

type HistoryState = {
  entries: AppPage[];
  index: number;
};

type HistoryAction =
  | { type: "push"; page: AppPage }
  | { type: "back" }
  | { type: "forward" };

function samePage(left: AppPage, right: AppPage) {
  return left.id === right.id && left.title === right.title;
}

function historyReducer(state: HistoryState, action: HistoryAction): HistoryState {
  if (action.type === "back") {
    return state.index > 0 ? { ...state, index: state.index - 1 } : state;
  }

  if (action.type === "forward") {
    return state.index < state.entries.length - 1 ? { ...state, index: state.index + 1 } : state;
  }

  const current = state.entries[state.index];
  if (samePage(current, action.page)) return state;

  const entries = [...state.entries.slice(0, state.index + 1), action.page];
  return { entries, index: entries.length - 1 };
}

export default function App() {
  const [history, dispatch] = useReducer(historyReducer, {
    entries: [destinations.home],
    index: 0,
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(42);
  const scrollRef = useRef<HTMLDivElement>(null);
  const page = history.entries[history.index];

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [page]);

  function openPage(next: AppPage) {
    dispatch({ type: "push", page: next });
  }

  return (
    <div className="app-shell">
      <Sidebar activeId={page.id} onOpenPage={openPage} />

      <main className="main-content">
        <TopBar
          canGoBack={history.index > 0}
          canGoForward={history.index < history.entries.length - 1}
          onBack={() => dispatch({ type: "back" })}
          onForward={() => dispatch({ type: "forward" })}
        />

        <div className="content-scroll" ref={scrollRef}>
          {page.id === "home" ? (
            <HomePage
              isPlaying={isPlaying}
              onOpenPage={openPage}
              onPlay={() => setIsPlaying(true)}
              onTogglePlay={() => setIsPlaying((playing) => !playing)}
            />
          ) : (
            <PlaceholderPage title={page.title} />
          )}
        </div>
      </main>

      <PlayerBar
        isLiked={isLiked}
        isMuted={isMuted}
        isPlaying={isPlaying}
        onProgress={setProgress}
        onToggleLiked={() => setIsLiked((liked) => !liked)}
        onToggleMuted={() => setIsMuted((muted) => !muted)}
        onTogglePlay={() => setIsPlaying((playing) => !playing)}
        progress={progress}
      />
    </div>
  );
}
