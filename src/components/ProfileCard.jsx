import { formatCount, formatJoinDate } from '../utils/formatters.js';
import { CalendarIcon, ExternalLinkIcon, LocationIcon } from './Icons.jsx';

export default function ProfileCard({ profile }) {
  const displayName = profile.name || profile.login;
  const joinedLabel = formatJoinDate(profile.created_at);

  return (
    <section className="profile-card" aria-label="GitHub user profile">
      <div className="profile-header">
        <img
          src={profile.avatar_url}
          alt={`${displayName}'s GitHub avatar`}
          className="profile-avatar"
          width="96"
          height="96"
        />

        <div className="profile-info">
          <div className="profile-title-row">
            <div className="profile-identity">
              <h2 className="profile-name">{displayName}</h2>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-username"
              >
                @{profile.login}
              </a>
            </div>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-link-btn"
            >
              <span>View on GitHub</span>
              <ExternalLinkIcon size={14} />
            </a>
          </div>

          <p className={`profile-bio ${!profile.bio ? 'profile-bio--empty' : ''}`}>
            {profile.bio || 'No bio written yet.'}
          </p>

          {(profile.location || joinedLabel) && (
            <div className="profile-meta">
              {profile.location && (
                <span className="profile-meta-item">
                  <LocationIcon size={14} />
                  {profile.location}
                </span>
              )}
              {joinedLabel && (
                <span className="profile-meta-item">
                  <CalendarIcon size={14} />
                  Joined {joinedLabel}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-item" title={profile.followers.toLocaleString()}>
          <span className="stat-value">{formatCount(profile.followers)}</span>
          <span className="stat-label">Followers</span>
        </div>

        <div className="stat-item" title={profile.following.toLocaleString()}>
          <span className="stat-value">{formatCount(profile.following)}</span>
          <span className="stat-label">Following</span>
        </div>

        <div className="stat-item" title={profile.public_repos.toLocaleString()}>
          <span className="stat-value">{formatCount(profile.public_repos)}</span>
          <span className="stat-label">Public repos</span>
        </div>
      </div>
    </section>
  );
}
