# GitHub Profile Finder

A clean, modern, and beginner-friendly React app to search any GitHub username and view their public profile, stats, and top 6 repositories using the official public GitHub REST API.

## Features

- Search GitHub users with either the **Search** button or the **Enter** key
- Displays profile avatar, name, username, bio, location, and join date
- Shows total followers, following, and public repository counts
- Fetches and displays the top 6 repositories sorted by stars (with forks and recent activity as tie-breakers)
- Displays each repository's name, description, primary programming language, star count, and fork count
- Direct button to open the user's GitHub profile (and clickable repository cards)
- Loading skeleton animation while fetching data
- Friendly empty state with quick example usernames
- Clear error handling for missing users (404), API rate limits (403), empty inputs, and network issues
- Responsive light-theme layout for mobile, tablet, and desktop

## Project Structure

```text
DevCard/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── App.css
    ├── components/
    │   ├── EmptyState.jsx
    │   ├── ErrorMessage.jsx
    │   ├── Icons.jsx
    │   ├── LoadingState.jsx
    │   ├── ProfileCard.jsx
    │   ├── RepoCard.jsx
    │   └── SearchBar.jsx
    └── utils/
        ├── formatters.js
        └── githubApi.js
```

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

No API key is required. Unauthenticated requests to the public GitHub REST API are subject to GitHub's standard rate limit (60 requests per hour per IP).
