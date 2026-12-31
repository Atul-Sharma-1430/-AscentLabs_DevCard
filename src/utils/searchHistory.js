const HISTORY_STORAGE_KEY = 'devcard-search-history';
const MAX_HISTORY_ITEMS = 12;

export function loadSearchHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && typeof item.login === 'string' && item.login.trim()
    );
  } catch {
    return [];
  }
}

export function saveSearchHistory(items) {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export function addSearchHistoryItem(currentItems, profile) {
  const entry = {
    login: profile.login,
    name: profile.name || profile.login,
    avatar_url: profile.avatar_url || '',
  };

  const filtered = currentItems.filter(
    (item) => item.login.toLowerCase() !== entry.login.toLowerCase()
  );

  return [entry, ...filtered].slice(0, MAX_HISTORY_ITEMS);
}

export function removeSearchHistoryItem(currentItems, login) {
  return currentItems.filter(
    (item) => item.login.toLowerCase() !== login.toLowerCase()
  );
}
