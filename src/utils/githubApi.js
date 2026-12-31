const GITHUB_API_BASE = "https://api.github.com";

export class GitHubApiError extends Error {
  constructor(title, message, status = null) {
    super(message);
    this.name = "GitHubApiError";
    this.title = title;
    this.status = status;
  }
}

function formatResetTime(resetHeader) {
  if (!resetHeader) {
    return "Please wait a few minutes and try again.";
  }

  const resetDate = new Date(Number(resetHeader) * 1000);
  if (Number.isNaN(resetDate.getTime())) {
    return "Please wait a few minutes and try again.";
  }

  const timeString = resetDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `GitHub's public API rate limit resets around ${timeString}.`;
}

async function handleResponse(response, username) {
  if (response.ok) {
    return response.json();
  }

  if (response.status === 404) {
    throw new GitHubApiError(
      "User not found",
      `We couldn't find a GitHub profile for "@${username}". Please check the spelling and try again.`,
      404,
    );
  }

  if (
    response.status === 403 &&
    response.headers.get("X-RateLimit-Remaining") === "0"
  ) {
    const resetMessage = formatResetTime(
      response.headers.get("X-RateLimit-Reset"),
    );
    throw new GitHubApiError(
      "Rate limit reached",
      `Too many requests to the GitHub API. ${resetMessage}`,
      403,
    );
  }

  if (response.status === 403) {
    throw new GitHubApiError(
      "Request blocked",
      "GitHub temporarily refused this request. Please try again shortly.",
      403,
    );
  }

  if (response.status >= 500) {
    throw new GitHubApiError(
      "GitHub service issue",
      "GitHub is experiencing temporary trouble. Please try again in a moment.",
      response.status,
    );
  }

  throw new GitHubApiError(
    "Something went wrong",
    `Unable to fetch data right now (HTTP ${response.status}). Please try again.`,
    response.status,
  );
}

export async function fetchGitHubProfile(rawUsername, { signal } = {}) {
  const username = rawUsername.trim().replace(/^@+/, "");

  if (!username) {
    throw new GitHubApiError(
      "Username required",
      "Please enter a GitHub username to search.",
    );
  }

  const encodedUsername = encodeURIComponent(username);
  const headers = {
    Accept: "application/vnd.github+json",
  };

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`${GITHUB_API_BASE}/users/${encodedUsername}`, { headers, signal }),
      fetch(
        `${GITHUB_API_BASE}/users/${encodedUsername}/repos?per_page=100&sort=updated`,
        { headers, signal },
      ),
    ]);

    const profile = await handleResponse(profileRes, username);
    const reposData = await handleResponse(reposRes, username);

    const topRepos = Array.isArray(reposData)
      ? [...reposData]
          .sort((a, b) => {
            if (b.stargazers_count !== a.stargazers_count) {
              return b.stargazers_count - a.stargazers_count;
            }
            if (b.forks_count !== a.forks_count) {
              return b.forks_count - a.forks_count;
            }
            return new Date(b.updated_at) - new Date(a.updated_at);
          })
          .slice(0, 6)
      : [];

    return { profile, repos: topRepos };
  } catch (error) {
    if (error.name === "AbortError" || error instanceof GitHubApiError) {
      throw error;
    }

    throw new GitHubApiError(
      "Network error",
      "Could not connect to GitHub. Check your internet connection and try again.",
    );
  }
}
