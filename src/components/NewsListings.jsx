// NewsFeed.jsx
import React, { useEffect, useState } from 'react'

const GNEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY

function NewsFeed({ neighborhood }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!neighborhood) return

    setLoading(true)
    fetch(`https://gnews.io/api/v4/search?q=${encodeURIComponent(neighborhood)}&lang=en&country=us&max=5&apikey=${GNEWS_API_KEY}`)
      .then(res => res.json())
      .then(data => {
        setArticles(data.articles || [])
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch news:', err)
        setArticles([])
        setLoading(false)
      })
  }, [neighborhood])

  if (!neighborhood) return null

  return (
    <div className="max-w-6xl mx-auto px-4 mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        News for <span className="text-blue-600">{neighborhood}</span>
      </h2>

      {loading ? (
        <p className="text-center text-gray-500 italic">Loading news...</p>
      ) : articles.length === 0 ? (
        <p className="text-center text-gray-500 italic">No news found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col"
            >
              {article.image && (
                <img
                  src={article.image}
                  alt="Article"
                  className="h-48 w-full object-cover"
                />
              )}
              <div className="p-4 flex flex-col gap-2">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-blue-600 hover:underline"
                >
                  {article.title}
                </a>
                <p className="text-sm text-gray-500">
                  {new Date(article.publishedAt).toLocaleDateString()}
                </p>
                <p className="text-gray-700 text-sm">{article.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default NewsFeed
