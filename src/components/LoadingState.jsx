const SKELETON_REPOS = [0, 1, 2, 3, 4, 5];

export default function LoadingState() {
  return (
    <div
      className="loading-container"
      role="status"
      aria-live="polite"
      aria-label="Loading GitHub profile"
    >
      <div className="loading-label">
        <span className="loading-spinner" aria-hidden="true" />
        <span>Fetching profile and top repositories...</span>
      </div>

      <div className="profile-card skeleton-card" aria-hidden="true">
        <div className="profile-header">
          <div className="skeleton skeleton-avatar" />
          <div className="skeleton-info">
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-handle" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line skeleton-line--short" />
          </div>
        </div>
        <div className="profile-stats">
          <div className="skeleton skeleton-stat" />
          <div className="skeleton skeleton-stat" />
          <div className="skeleton skeleton-stat" />
        </div>
      </div>

      <div className="repos-grid" aria-hidden="true">
        {SKELETON_REPOS.map((item) => (
          <div key={item} className="repo-card skeleton-repo">
            <div className="skeleton skeleton-repo-title" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line skeleton-line--short" />
            <div className="skeleton skeleton-repo-footer" />
          </div>
        ))}
      </div>
    </div>
  );
}
