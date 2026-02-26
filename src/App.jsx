import React, { useEffect, useState } from 'react'
import NewsCard from './components/NewsCard'

const DEFAULT_KEY = 'pub_58cd3788fc1c45c1a934d8c64c8ae0b9'
const API_KEY = import.meta.env.VITE_NEWS_API_KEY || DEFAULT_KEY
const API_URL = (q = '') => `https://newsdata.io/api/1/news?apikey=${API_KEY}&language=en&category=top&country=us${q}`

export default function App() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let controller = new AbortController()
    async function fetchNews() {
      setLoading(true)
      setError(null)
      try {
        const url = API_URL(query ? `&q=${encodeURIComponent(query)}` : '')
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        setNews(data.results || [])
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchNews()
    return () => controller.abort()
  }, [query])

  return (
    <div className="app">
      <header className="header">
        <h1>DailyPulse</h1>
        <p className="subtitle">Curated news powered by newsdata.io</p>
        <div className="search">
          <input
            aria-label="Search"
            placeholder="Search news (e.g., technology, bitcoin)"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button onClick={() => setQuery('')}>Clear</button>
        </div>
      </header>

      <main className="container">
        {loading && (
          <div className="center">
            <div className="spinner" />
            <div>Loading news...</div>
          </div>
        )}

        {error && (
          <div className="center error">
            <div>Failed to load: {error}</div>
            <button onClick={() => setQuery(q => q)}>Retry</button>
          </div>
        )}

        {!loading && !error && news.length === 0 && (
          <div className="center muted">No articles found.</div>
        )}

        <section className="grid">
          {news.map((item, idx) => (
            <NewsCard key={idx} article={item} />
          ))}
        </section>
      </main>

      <footer className="footer">Made with ❤️ — data from newsdata.io</footer>
    </div>
  )
}
