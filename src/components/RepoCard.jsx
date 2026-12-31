import { formatCount, getLanguageColor } from '../utils/formatters.js';
import { ExternalLinkIcon, ForkIcon, StarIcon } from './Icons.jsx';

export default function RepoCard({ repo }) {
  const language = repo.language || null;

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="repo-card"
    >
      <div className="repo-card-top">
        <h3 className="repo-name">{repo.name}</h3>
        <ExternalLinkIcon size={14} className="repo-external-icon" />
      </div>

      <p className={`repo-description ${!repo.description ? 'repo-description--empty' : ''}`}>
        {repo.description || 'No description yet.'}
      </p>

      <div className="repo-footer">
        <span className="repo-language">
          <span
            className="language-dot"
            style={{ backgroundColor: getLanguageColor(language) }}
            aria-hidden="true"
          />
          <span>{language || 'Other'}</span>
        </span>

        <div className="repo-metrics">
          <span
            className="repo-metric repo-metric--stars"
            title={`${repo.stargazers_count.toLocaleString()} stars`}
          >
            <StarIcon size={13} />
            {formatCount(repo.stargazers_count)}
          </span>
          <span
            className="repo-metric"
            title={`${repo.forks_count.toLocaleString()} forks`}
          >
            <ForkIcon size={13} />
            {formatCount(repo.forks_count)}
          </span>
        </div>
      </div>
    </a>
  );
}
