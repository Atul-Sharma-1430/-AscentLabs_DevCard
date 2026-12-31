import { useEffect, useRef, useState } from "react";
import EmptyState from "./components/EmptyState.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import { GitHubIcon, MoonIcon, SunIcon } from "./components/Icons.jsx";
import LoadingState from "./components/LoadingState.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import RepoCard from "./components/RepoCard.jsx";
import SearchBar from "./components/SearchBar.jsx";
import { fetchGitHubProfile } from "./utils/githubApi.js";
import {
  addSearchHistoryItem,
  loadSearchHistory,
  removeSearchHistoryItem,
  saveSearchHistory,
} from "./utils/searchHistory.js";
import "./App.css";

const THEME_STORAGE_KEY = "github-profile-finder-theme";

function getInitialTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [query, setQuery] = useState("");
  const [lastSearched, setLastSearched] = useState("");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(loadSearchHistory);

  const abortControllerRef = useRef(null);

  useEffect(() => {
    saveSearchHistory(history);
  }, [history]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleResetHome = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setQuery("");
    setLastSearched("");
    setProfile(null);
    setRepos([]);
    setError(null);
    setIsLoading(false);
  };

  const handleSearch = async (rawUsername) => {
    const cleaned = rawUsername.trim().replace(/^@+/, "");

    if (!cleaned) {
      setProfile(null);
      setRepos([]);
      setError({
        title: "Username required",
        message: "Please enter a GitHub username to search.",
        canRetry: false,
      });
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setQuery(cleaned);
    setLastSearched(cleaned);
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchGitHubProfile(cleaned, {
        signal: controller.signal,
      });
      setProfile(data.profile);
      setRepos(data.repos);
      setHistory((prev) => addSearchHistoryItem(prev, data.profile));
    } catch (err) {
      if (err.name === "AbortError") {
        return;
      }

      setProfile(null);
      setRepos([]);
      setError({
        title: err.title || "Something went wrong",
        message: err.message || "Unable to load GitHub data right now.",
        canRetry: err.status !== 404,
      });
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  };

  const handleRemoveHistoryItem = (login) => {
    setHistory((prev) => removeSearchHistoryItem(prev, login));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app-shell">
      <nav className="top-bar" aria-label="App navigation">
        <button
          type="button"
          className="nav-brand"
          onClick={handleResetHome}
          aria-label="DevCard home"
        >
          <span className="nav-brand-icon" aria-hidden="true">
            <GitHubIcon size={18} />
          </span>
          <span className="nav-brand-name">DevCard</span>
        </button>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          aria-pressed={theme === "dark"}
        >
          {theme === "dark" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </nav>

      <header className="app-header">
        <h1 className="hero-title">Search a GitHub profile</h1>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSearch}
          isLoading={isLoading}
        />
      </header>

      <main className="app-main">
        {isLoading && <LoadingState />}

        {!isLoading && error && (
          <ErrorMessage
            error={error}
            onRetry={
              error.canRetry && lastSearched
                ? () => handleSearch(lastSearched)
                : null
            }
          />
        )}

        {!isLoading && !error && !profile && (
          <EmptyState
            history={history}
            onSelectUser={handleSearch}
            onRemoveItem={handleRemoveHistoryItem}
            onClearAll={handleClearHistory}
          />
        )}

        {!isLoading && !error && profile && (
          <div className="results-stack">
            <ProfileCard profile={profile} />

            <section aria-label="Top repositories">
              <div className="section-header">
                <h2 className="section-title">Top repositories</h2>
              </div>

              {repos.length > 0 ? (
                <div className="repos-grid">
                  {repos.map((repo) => (
                    <RepoCard key={repo.id} repo={repo} />
                  ))}
                </div>
              ) : (
                <div className="state-card empty-repos">
                  <p className="state-text">No public repositories yet.</p>
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Data via{" "}
          <a
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub REST API
          </a>
        </p>
        <p>Made by Atul Sharma</p>
      </footer>
    </div>
  );
}
