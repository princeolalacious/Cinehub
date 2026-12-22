# 🎬 CineHub - Movie Discovery App

**CineHub** is a movie discovery and favorites app powered by [The Movie Database (TMDB)](https://www.themoviedb.org/). Browse popular and trending movies, search by title, explore cast and movie details, watch available trailers, and save favorites in your browser.

## Live demo: (https://cinecrush.netlify.app/)

## ✨ Features

- **Popular & Trending Movies:** Browse popular movies and movies trending this week.
- **Genre Filtering:** Filter the popular movie list by genre.
- **Movie Search:** Search for movie titles, browse paginated results, and sort by relevance, rating, release date, or title.
- **Search Filters:** Filter search results by genre or release decade.
- **Movie Details:** View movie overviews, ratings, release information, cast and crew, production details, similar movies, and available trailers.
- **Personal Favorites:** Save and remove favorites, sort and filter your collection, and export or share it. Favorites are stored in this browser and are not synced across devices.
- **Responsive Layout:** Browse CineHub on desktop, tablet, and mobile screen sizes.
- **Keyboard & Accessibility Support:** Navigate the main sections with a keyboard, use movie detail tabs with arrow keys, and jump directly to the page content.

CineHub helps you discover movies and watch Trailers. It does not stream movies, sell tickets, offer screening passes, or provide user accounts.

## 🛠️ Tech Stack

- **Frontend:** React, JavaScript (ES modules), and Vite
- **Routing:** React Router
- **Styling:** Tailwind CSS
- **Linting:** Oxlint
- **Movie Data & Images:** [TMDB API](https://developer.themoviedb.org/docs)
- **Local Storage:** Browser `localStorage` for favorites

## 📁 Project Structure

```text
CineHub/
├── index.html                  # App document and page metadata
├── public/                     # Public static assets and app icon
├── src/
│   ├── api/tmdb.js             # TMDB requests and image URL helpers
│   ├── components/             # Shared layout, movie, and UI components
│   │   └── details/            # Movie detail sections and tabs
│   ├── context/                # Shared favorites and genre state
│   ├── pages/                  # Home, search, movie, favorites, and 404 pages
│   ├── utils/                  # Formatting and display helpers
│   ├── App.jsx                 # App routes and shared page layout
│   ├── index.css               # Tailwind import, theme, and global styles
│   └── main.jsx                # React app entry point
├── .env.local                  # Local TMDB token; ignored by Git
├── package.json                # Dependencies and npm scripts
└── vite.config.js              # Vite configuration
```

## About This Project

CineHub is built with React and Vite. It fetches movie information from TMDB and displays it in responsive pages. React components, hooks, and context organize the UI and shared state; React Router handles page navigation; browser storage remembers favorites between visits.

JavaScript and React concepts used include:

1. **Components & JSX:** Building reusable pages, movie cards, navigation, and detail sections.
2. **Props & State:** Passing movie data and updating filters, search results, favorites, and tabs.
3. **Hooks & Context:** Loading data with effects and sharing genres and favorites across components.
4. **Arrays & Rendering:** Mapping API results into movie cards, cast lists, and filter options.
5. **Async / Await / Fetch API:** Requesting and handling movie data from TMDB.
6. **JSON & Browser Storage:** Reading and saving the favorites collection in `localStorage`.
7. **URL State & Routing:** Supporting movie detail routes, search queries, pagination, and shareable detail tabs.
8. **Accessibility & Responsive Design:** Semantic page structure, accessible labels and states, keyboard support, and layouts for different screen sizes.

HTML and CSS concepts include semantic elements, responsive layouts, CSS theme variables, Tailwind utility classes, focus styles, and reduced-motion preferences.

## Running the Project Locally

**Prerequisites**

- Node.js and npm
- A modern web browser
- A TMDB account and API Read Access Token

**Installation & Local Setup**

Clone the repository:

```bash
git clone https://github.com/princeolalacious/CineCrushmovie.git
```

Navigate into the project directory and install dependencies:

```bash
cd CineCrushmovie
npm install
```

Create a `.env.local` file in the project root:

```env
VITE_TMDB_TOKEN=your_tmdb_api_read_access_token
```

Start the local development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

Available scripts:

- `npm run dev` - start the development server.
- `npm run lint` - check source code with Oxlint.
- `npm run build` - create a production build in `dist`.
- `npm run preview` - preview the production build locally.

## 🌐 API Usage

CineHub uses TMDB for movie data, genres, cast and crew, trailers, and movie images. A TMDB API Read Access Token is read from `VITE_TMDB_TOKEN` in `.env.local`; that file is ignored by Git.

**Important:** Vite variables prefixed with `VITE_` are embedded in the client-side app and can be seen by site visitors. Keeping the token in `.env.local` prevents committing the local value to Git, but does not make it private in a deployed frontend. Use a server-side API proxy and appropriate access controls if the token must remain private.

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and images are provided by TMDB and remain the property of their respective rights holders.

## What I Learned

Building CineHub helped me practice connecting a React interface to a third-party API, organizing reusable components, managing asynchronous loading and error states, keeping favorites in browser storage, and supporting search and navigation through URL state.

## Challenges

1. **Normalizing movie information:** Different TMDB endpoints return different fields. Shared helpers and components keep movie information consistent across pages.
2. **Asynchronous requests:** Search and detail requests can change as users navigate. Abortable requests prevent stale results from replacing current page data.
3. **Persistent favorites:** Favorites are kept in browser storage, so they remain available after a reload on that browser.
4. **Accessible interaction:** Keyboard focus, tab navigation, accessible labels, and color contrast are considered throughout the interface.
5. **Production token handling:** A client-side `VITE_` variable is not secret. A backend proxy is needed to protect a private API credential in production.

## ✍️ Author

Designed and created by **Prince Uduma**

Copyright © 2026 CineHub
