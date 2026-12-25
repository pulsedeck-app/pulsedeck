import './CoinsPage.css'
import { useEffect, useState } from 'react'
import { watchLatestCoins } from '../coinService.js'

function getRelativeTime(createdAt) {
  if (!createdAt) return '—'

  try {
    const date = typeof createdAt.toDate === 'function'
      ? createdAt.toDate()
      : new Date(createdAt)

    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      return '—'
    }

    const seconds = Math.max(
      0,
      Math.floor((Date.now() - date.getTime()) / 1000)
    )

    if (seconds < 60) return 'now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d`

    return `${Math.floor(seconds / 604800)}w`
  } catch {
    return '—'
  }
}

export default function CoinsPage() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = watchLatestCoins(
      data => {
        setCoins(data)
        setLoading(false)
        setError('')
      },
      err => {
        setError(err.message || 'Could not load coins.')
        setLoading(false)
      }
    )

    return unsubscribe
  }, [])

  return (
    <section className="pd-coins-page">

      <div className="pd-coins-top-tabs">
        <div className="pd-coins-top-tab pd-coins-top-tab-active">
          Coins
        </div>

        <div className="pd-coins-top-tab pd-coins-disabled">
          Perps
        </div>

        <div className="pd-coins-top-tab pd-coins-disabled">
          Predict
        </div>
      </div>

      <div className="pd-coins-filter-row">
        <div className="pd-coins-filter pd-coins-filter-active">
          Trending
        </div>

        <div className="pd-coins-filter pd-coins-disabled">
          Movers
        </div>

        <div className="pd-coins-filter pd-coins-disabled">
          Mayhem
        </div>

        <div className="pd-coins-filter pd-coins-disabled">
          Most...
        </div>
      </div>

      <div className="pd-coins-list">

        {loading && (
          <div className="pd-coins-state">
            Loading coins...
          </div>
        )}

        {!loading && error && (
          <div className="pd-coins-state pd-coins-error">
            {error}
          </div>
        )}

        {!loading && !error && coins.length === 0 && (
          <div className="pd-coins-state">
            No coins yet. Be the first to create one.
          </div>
        )}

        {!loading && !error && coins.map(coin => {
          const coinName = coin.name || 'Unnamed Coin'
          const coinSymbol = coin.symbol || 'N/A'
          const coinLetter = coinName.charAt(0).toUpperCase()
          const coinAge = getRelativeTime(coin.createdAt)
          const description = coin.description || 'No description available.'

          return (
            <article
              key={coin.id}
              className="pd-coins-card"
            >
              <div className="pd-coins-tile">
                {coinLetter}
              </div>

              <div className="pd-coins-main">
                <div className="pd-coins-name">
                  {coinName}
                </div>

                <div className="pd-coins-meta">
                  <span>{coinSymbol}</span>
                  <span className="pd-coins-dot">·</span>
                  <span>{coinAge}</span>
                </div>

                <p className="pd-coins-description">
                  {description}
                </p>
              </div>

              <div className="pd-coins-stats">
                <div>V —</div>
                <div>MC —</div>
              </div>
            </article>
          )
        })}

      </div>

    </section>
  )
}
