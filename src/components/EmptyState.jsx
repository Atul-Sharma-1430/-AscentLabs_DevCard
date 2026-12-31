import { CloseIcon, ExternalLinkIcon } from './Icons.jsx';

const DEFAULT_PROFILES = [
  { login: 'Atul-Sharma-1430', note: 'Creator' },
  { login: 'CodeWithHarry', note: 'Web & Python' },
  { login: 'hiteshchoudhary', note: 'Chai aur Code' },
  { login: 'kunal-kushwaha', note: 'DSA & DevOps' },
];

export default function EmptyState({
  history = [],
  onSelectUser,
  onRemoveItem,
  onClearAll,
}) {
  const hasHistory = history.length > 0;
  const items = hasHistory ? history : DEFAULT_PROFILES;

  return (
    <section className="empty-state" aria-label="Recent searches">
      <div className="empty-state-header">
        <span className="empty-state-label">Recent searches</span>
        <span className="empty-state-divider" aria-hidden="true" />
        {hasHistory && (
          <button
            type="button"
            className="empty-clear-btn"
            onClick={onClearAll}
          >
            Clear all
          </button>
        )}
      </div>

      <div className="picks-grid">
        {items.map((item) => (
          <div key={item.login} className="pick-card-wrap">
            <button
              type="button"
              className="pick-card"
              onClick={() => onSelectUser(item.login)}
            >
              {hasHistory && (
                item.avatar_url ? (
                  <img
                    src={item.avatar_url}
                    alt=""
                    className="pick-avatar"
                    width="30"
                    height="30"
                  />
                ) : (
                  <span className="pick-avatar-fallback" aria-hidden="true">
                    {item.login.charAt(0).toUpperCase()}
                  </span>
                )
              )}

              <div className="pick-card-info">
                <span className="pick-handle">@{item.login}</span>
                <span className="pick-note">
                  {hasHistory ? item.name : item.note}
                </span>
              </div>

              {!hasHistory && (
                <ExternalLinkIcon size={14} className="pick-arrow" />
              )}
            </button>

            {hasHistory && (
              <button
                type="button"
                className="pick-remove-btn"
                onClick={() => onRemoveItem(item.login)}
                aria-label={`Remove ${item.login} from recent searches`}
              >
                <CloseIcon size={13} />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
