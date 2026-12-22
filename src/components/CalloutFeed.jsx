import { useEffect, useState } from 'react'
import { watchLatestCallouts } from '../calloutService.js'
import { watchLatestCoins } from '../coinService.js'

function getRelativeTime(createdAt) {
  if (!createdAt) return '—'

  try {
    const date = typeof createdAt.toDate === 'function'
      ? createdAt.toDate()
      : new Date(createdAt)

    if (Number.isNaN(date.getTime())) return '—'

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

function getUserLabel(userId) {
  if (!userId) return 'User'

  return `User ${userId.slice(0, 4)}`
}

export default function CalloutFeed() {
  const [callouts, setCallouts] = useState([])
  const [coinNames, setCoinNames] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = watchLatestCallouts(
      data => {
        setCallouts(data)
        setLoading(false)
        setError('')
      },
      err => {
        setError(err.message || 'Could not load callouts')
        setLoading(false)
      }
    )

    return unsubscribe
  }, [])

  useEffect(() => {
    const unsubscribe = watchLatestCoins(
      coins => {
        const lookup = {}

        coins.forEach(coin => {
          lookup[coin.id] = {
            name: coin.name || 'Unnamed Token',
            symbol: coin.symbol || 'N/A'
          }
        })

        setCoinNames(lookup)
      }
    )

    return unsubscribe
  }, [])

  if (loading) {
    return (
      <p className="pd-muted-text">
        Loading community callouts...
      </p>
    )
  }

  if (error) {
    return (
      <p style={{ color: '#FF6B6B' }}>
        {error}
      </p>
    )
  }

  if (!callouts.length) {
    return (
      <p className="pd-muted-text">
        No community callouts yet.
      </p>
    )
  }

  return (
    <section>
      {callouts.map(callout => {
        const coin = coinNames[callout.coinId]
        const userLabel = getUserLabel(callout.userId)
        const coinSymbol = coin?.symbol || '—'
        const coinLetter =
          coinSymbol !== '—'
            ? coinSymbol.charAt(0).toUpperCase()
            : '?'

        return (
          <article key={callout.id} className="pd-post">
            <div className="pd-post-avatar">
              {userLabel === 'User'
                ? 'U'
                : userLabel.slice(5, 6).toUpperCase()}
            </div>

            <div className="pd-post-content">
              <div className="pd-post-topline">
                <div className="pd-post-user">
                  <div className="pd-post-name">
                    {userLabel}
                  </div>

                  <div className="pd-post-time">
                    {getRelativeTime(callout.createdAt)}
                  </div>
                </div>

                <div className="pd-post-menu">
                  <button
                    type="button"
                    className="pd-post-icon"
                    disabled
                    aria-label="More options coming soon"
                  >
                    ⋯
                  </button>

                  <button
                    type="button"
                    className="pd-post-icon"
                    disabled
                    aria-label="Share coming soon"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="m8.7 10.7 6.6-4.4" />
                      <path d="m8.7 13.3 6.6 4.4" />
                    </svg>
                  </button>
                </div>
              </div>

              <p className="pd-post-message">
                {callout.message}
              </p>

              <div className="pd-coin-card">
                <div className="pd-coin-tile">
                  {coinLetter}
                </div>

                <div>
                  <div className="pd-coin-name">
                    {coin?.name || 'Token unavailable'}
                  </div>

                  <div className="pd-coin-symbol">
                    {coinSymbol}
                  </div>
                </div>
              </div>

              <div className="pd-post-actions">
                <button
                  type="button"
                  className="pd-post-action"
                  disabled
                  aria-label="Likes coming soon"
                >
                  ♡ <span>Soon</span>
                </button>

                <button
                  type="button"
                  className="pd-post-action"
                  disabled
                  aria-label="Comments coming soon"
                >
                  <span>◯</span> <span>Soon</span>
                </button>

                <button
                  type="button"
                  className="pd-post-action"
                  disabled
                  aria-label="Views coming soon"
                >
                  <span>◉</span> <span>Soon</span>
                </button>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
