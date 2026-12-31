import { AlertIcon } from "./Icons.jsx";

export default function ErrorMessage({ error, onRetry }) {
  return (
    <section className="state-card error-card" role="alert">
      <div className="error-icon-wrap">
        <AlertIcon size={26} />
      </div>

      <h2 className="state-title error-title">{error.title}</h2>
      <p className="state-text">{error.message}</p>

      {onRetry && (
        <button type="button" className="retry-btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </section>
  );
}
