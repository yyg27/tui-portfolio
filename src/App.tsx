import { useState, useEffect, type ReactNode } from "react";
import "./App.css";
import { readStorage, writeStorage } from "./utils/storage";
import { skipIntro } from "./utils/motion";
import { navigationItems } from "./data/navigation.data";

import Sidebar from './components/Sidebar/Sidebar';
import Home from "./components/Home/Home";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Contact from "./components/Contact/Contact";
import Journey from "./components/Journey/Journey";
import Terminal from "./components/Terminal/Terminal";
import NotFound from "./components/NotFound/NotFound";
import BootScreen from "./components/BootScreen/BootScreen";

// red, yellow, green: the desktop buttons and the single phone button share them
const DOT_COLORS = ['#ff5f56', '#ffbd2e', '#27c93f'];

const HOME_TITLE = document.title; // from index.html

const pages: Record<string, ReactNode> = {
  home: <Home />,
  projects: <Projects />,
  skills: <Skills />,
  journey: <Journey />,
  contact: <Contact />,
};

// "/Projects/" and "/projects" open the same page
const pageFromPath = () => window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase() || "home";

function App() {
  const [showSidebar, setShowSidebar] = useState(true);
  // boot animation once per browser session, never with reduced motion or for bots
  const [showBoot, setShowBoot] = useState(() =>
    !readStorage("booted", "sessionStorage") && !skipIntro
  );
  const finishBoot = () => {
    writeStorage("booted", "true", "sessionStorage");
    setShowBoot(false);
  };
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    return readStorage("sidebarCollapsed") === "true";
  });

  useEffect(() => {
    writeStorage("sidebarCollapsed", String(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  const toggleSidebarCollapse = () => {
    if (!showSidebar) {
      setShowSidebar(true);
    } else {
      setIsSidebarCollapsed(c => !c);
    }
  };

  const [currentPage, setCurrentPage] = useState(pageFromPath);

  // phones scroll the window, which the <main> remount below doesn't reset
  useEffect(() => {
    window.scrollTo(0, 0);
    const label = navigationItems.find(i => i.label.toLowerCase() === currentPage)?.label ?? "404";
    document.title = currentPage === "home" ? HOME_TITLE : `${label} · yyg27`;
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => setCurrentPage(pageFromPath());

    const onClick = (e: MouseEvent) => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // let the browser open a new tab/window
      const link = (e.target as HTMLElement).closest("a");
      if (!link) return;
      const href = link.getAttribute("href");
      if (href?.startsWith("/") && !href.startsWith("//") && link.target !== "_blank") {
        e.preventDefault();
        if (link.href !== window.location.href) {
          window.history.pushState({}, "", href);
          window.dispatchEvent(new PopStateEvent("popstate")); // the skills page listens too, for its #tree
        }
      }
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("click", onClick);
    };
  }, []);

  // the page mounts after the boot screen, so the hero starts typing in view
  if (showBoot) return <BootScreen onDone={finishBoot} />;

  return (
    <div className="App">
      {showSidebar && (
        <Sidebar
          currentPage={currentPage}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={toggleSidebarCollapse}
        />
      )}
      <div className={`contentWrapper ${!showSidebar ? "noSidebar" : ""}`}>
        {/* new key per page, so each page opens scrolled to the top */}
        <main className="main" key={currentPage}>
          <div style={{ 
              marginBottom: '1.5rem', 
              marginLeft: '0.5rem',
              color: 'var(--text)', 
              fontFamily: 'monospace',
              opacity: 0.7,
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem'
          }}>
            <div className="windowControls">
                <button
                    className="windowDot"
                    onClick={() => setShowSidebar(s => !s)}
                    style={{ color: DOT_COLORS[0] }}
                    title={showSidebar ? "Hide sidebar (Red)" : "Show sidebar (Red)"}
                    aria-label="Toggle Sidebar Visibility"
                />
                <button
                    className="windowDot"
                    onClick={toggleSidebarCollapse}
                    style={{ color: DOT_COLORS[1] }}
                    title={isSidebarCollapsed ? "Expand sidebar (Yellow)" : "Collapse sidebar (Yellow)"}
                    aria-label="Toggle Sidebar Collapse"
                />
                <button
                    className="windowDot"
                    onClick={() => window.dispatchEvent(new CustomEvent("terminal-command", { detail: "toggle-help" }))}
                    style={{ color: DOT_COLORS[2] }}
                    title="Toggle /help in terminal (Green)"
                    aria-label="Toggle /help in terminal"
                />
            </div>
            {/* phones: the dots are too small to hit one by one and there is no terminal, so all three are one tab bar toggle */}
            <button
                className="windowControlsMobile"
                onClick={() => setShowSidebar(s => !s)}
                title={showSidebar ? "Hide tab bar" : "Show tab bar"}
                aria-label="Toggle tab bar"
            >
                {DOT_COLORS.map(color => <span key={color} className="windowDot" style={{ color }} />)}
            </button>
            <div>
                <span style={{ color: 'var(--accent)' }}>~</span> /{currentPage}
            </div>
          </div>
          {Object.hasOwn(pages, currentPage) ? pages[currentPage] : <NotFound pageName={currentPage} />}
        </main>
        <Terminal />
      </div>
    </div>
  );
}

export default App;
