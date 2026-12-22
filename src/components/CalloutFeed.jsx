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

        return (
          <article key={callout.id} className="pd-card">
            <div className="pd-post-header">
              <div className="pd-avatar">
                {userLabel === 'User' ? 'U' : userLabel.slice(5, 6).toUpperCase()}
              </div>

              <div className="pd-post-user">
                <div className="pd-post-name">
                  {userLabel}
                </div>

                <div className="pd-post-time">
                  {getRelativeTime(callout.createdAt)}
                </div>
              </div>
            </div>

            <p className="pd-post-message">
              {callout.message}
            </p>

            <div className="pd-coin-card">
              <div>
                <div className="pd-coin-name">
                  {coin?.name || 'Token unavailable'}
                </div>

                <div className="pd-coin-symbol">
                  {coin?.symbol || '—'}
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
          </article>
        )
      })}
    </section>
  )
}
