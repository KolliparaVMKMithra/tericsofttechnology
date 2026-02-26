# NewsFeed React App

A small responsive React app that fetches news from newsdata.io and displays a polished, responsive feed.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Create an env file (optional) and set your API key. Example in `.env.example`:

```
VITE_NEWS_API_KEY=your_key_here
```

3. Run the dev server:

```bash
npm run dev
```

Notes

- The app uses the provided default key if you don't set `VITE_NEWS_API_KEY`.
- Files of interest: [src/App.jsx](src/App.jsx#L1), [src/components/NewsCard.jsx](src/components/NewsCard.jsx#L1), [src/styles.css](src/styles.css#L1).
