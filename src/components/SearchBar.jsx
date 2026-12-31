import { useEffect, useRef } from 'react';
import { CloseIcon, GitHubIcon, SearchIcon } from './Icons.jsx';

export default function SearchBar({ value, onChange, onSubmit, isLoading }) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(value);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search">
      <label htmlFor="github-username-input" className="sr-only">
        GitHub username
      </label>

      <div className="search-input-wrapper">
        <GitHubIcon size={19} className="search-github-icon" />

        <input
          ref={inputRef}
          id="github-username-input"
          type="text"
          className="search-input"
          placeholder="Enter a GitHub username"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
        />

        {!value && !isLoading && (
          <kbd className="search-kbd" aria-hidden="true">
            /
          </kbd>
        )}

        {value && !isLoading && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => {
              onChange('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
          >
            <CloseIcon size={15} />
          </button>
        )}
      </div>

      <button type="submit" className="search-btn" disabled={isLoading}>
        {isLoading ? (
          <>
            <span className="btn-spinner" aria-hidden="true" />
            <span>Searching</span>
          </>
        ) : (
          <>
            <SearchIcon size={16} />
            <span>Search</span>
          </>
        )}
      </button>
    </form>
  );
}
