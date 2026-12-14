import { useState, useEffect, lazy, Suspense } from "react";
import { useSettings } from "./context/AppContext";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import { ErrorBoundary, RuntimeStyles } from "./components/Shared";
import Dashboard from "./pages/Dashboard";
import Machines from "./pages/Machines";
import Incidents from "./pages/Incidents";
import Settings from "./pages/Settings";
const Analytics = lazy(() => import("./pages/Analytics"));
const routes = [
  ["dashboard", "◫", "Overview"],
  ["machines", "▤", "Equipment"],
  ["analytics", "▥", "Analytics"],
  ["incidents", "◇", "Incidents"],
  ["settings", "⚙", "Settings"],
];
const getPage = () => {
  const page = location.hash.slice(1);
  return routes.some(([key]) => key === page) ? page : "dashboard";
};
export default function App() {
  const [page, setPage] = useState(getPage);
  const [menu, setMenu] = useState(false);
  const { theme, setTheme } = useSettings();
  const online = useOnlineStatus();
  useEffect(() => {
    const handler = () => {
      setPage(getPage());
      setMenu(false);
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    document.title = `${routes.find((r) => r[0] === page)?.[2]} | PlantOps`;
  }, [page]);
  function navigate(key) {
    location.hash = key;
    setPage(key);
    setMenu(false);
  }
  return (
    <div className="app">
      <RuntimeStyles />
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <aside className={"sidebar " + (menu ? "expanded" : "")}>
        <div className="brand">
          <span className="brand-mark">P</span>
          <div>
            PlantOps<small>OPERATIONS CONSOLE</small>
          </div>
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav aria-label="Main navigation">
          {routes.map(([key, icon, label]) => (
            <a
              key={key}
              href={"#" + key}
              aria-current={page === key ? "page" : undefined}
              className={page === key ? "active" : ""}
              onClick={() => {
                setPage(key);
                setMenu(false);
              }}
            >
              <span aria-hidden="true">{icon}</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">
          <strong>Plant 01</strong>
          <small>Demo manufacturing site</small>
          <small>Frontend sandbox · v1.0</small>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="top-left">
            <button
              className="mobile-menu"
              aria-expanded={menu}
              onClick={() => setMenu((v) => !v)}
            >
              ☰ Menu
            </button>
            <span>Manufacturing / Operations</span>
          </div>
          <div className="top-right">
            <span className={"connection " + (online ? "" : "offline")}>
              <span aria-hidden="true">●</span> {online ? "Online" : "Offline"}
            </span>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? "☀ Light" : "☾ Dark"}
            </button>
            <span className="avatar" title="Demo operator">
              OP
            </span>
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          <ErrorBoundary key={page}>
            <Suspense
              fallback={
                <section className="panel" role="status">
                  Loading analytics…
                </section>
              }
            >
              {page === "dashboard" ? (
                <Dashboard navigate={navigate} />
              ) : page === "machines" ? (
                <Machines />
              ) : page === "analytics" ? (
                <Analytics />
              ) : page === "incidents" ? (
                <Incidents />
              ) : (
                <Settings />
              )}
            </Suspense>
          </ErrorBoundary>
          <footer>
            PlantOps · Sample data only · No live equipment connection
          </footer>
        </main>
      </div>
    </div>
  );
}
