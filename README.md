# DevCard

A clean, responsive GitHub Profile Finder built with React, Vite, HTML, CSS, and JavaScript. Enter any GitHub username to look up their public profile, stats, and top 6 repositories using the official public GitHub REST API.

**Live Demo:** [dev-card-ten.vercel.app](https://dev-card-ten.vercel.app)

## Features

- Search GitHub users using the **Search** button, **Enter**, or press `/` to focus the input
- Displays avatar, name, `@username`, bio, location, and join date
- Shows followers, following, and public repository counts
- Fetches and displays the top 6 repositories ranked by stars (with forks and recent activity as tie-breakers)
- Shows repository name, description, primary language, star count, and fork count
- Direct button to open the user's GitHub profile and clickable repository cards
- **Light & Dark theme** toggle saved in `localStorage`
- **Recent searches** stored locally in your browser (with per-item remove and **Clear all**)
- Loading skeleton animation while fetching data
- Clear error handling for missing users (`404`), API rate limits (`403`), empty input, and network issues
- Responsive layout across mobile, tablet, and desktop

## Tech Stack

- React 19
- Vite 6
- Plain CSS with custom properties for light and dark themes
- GitHub REST API (no API key required)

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
        ├── githubApi.js
        └── searchHistory.js
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Unauthenticated GitHub REST API requests are subject to GitHub's standard public rate limit (60 requests per hour per IP).

---

Made by [Atul Sharma](https://github.com/Atul-Sharma-1430)
