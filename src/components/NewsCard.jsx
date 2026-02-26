import React from 'react'

function formatDate(d) {
  try {
    return new Date(d).toLocaleString()
  } catch { return '' }
}

export default function NewsCard({ article }) {
  const { title, description, link, image_url, source_id, pubDate } = article
  return (
    <article className="card">
      <div className="card-media">
        {image_url ? (
          <img src={image_url} alt="article" />
        ) : (
          <div className="no-image">No image</div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
        <div className="card-meta">
          <span className="source">{source_id}</span>
          <span className="date">{formatDate(pubDate)}</span>
        </div>
        <a className="read-more" href={link} target="_blank" rel="noreferrer">Read</a>
      </div>
    </article>
  )
}
