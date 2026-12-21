
import { useEffect, useState } from 'react'
import { watchLatestCallouts } from '../calloutService.js'
import { watchLatestCoins } from '../coinService.js'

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
          lookup[coin.id] =
            `${coin.name || 'Unnamed Token'} (${coin.symbol || 'N/A'})`
        })

        setCoinNames(lookup)
      }
    )

    return unsubscribe
  }, [])

  if (loading) return <p>Loading community callouts...</p>

  if (error) {
    return <p style={{ color: '#FF6B6B' }}>{error}</p>
  }

  if (!callouts.length) {
    return <p style={{ color: '#9CA3AF' }}>No community callouts yet.</p>
  }

  return (
    <section style={{ display: 'grid', gap: 12 }}>
      {callouts.map(callout => (
        <article key={callout.id} style={{
          background: '#11141B',
          border: '1px solid #1A1F2B',
          borderRadius: 12,
          padding: 15,
          color: '#F5F7FA'
        }}>
          <p style={{ marginTop: 0 }}>
            {callout.message}
          </p>

          <small style={{ color: '#9CA3AF' }}>
            Token: {coinNames[callout.coinId] || callout.coinId}
          </small>
        </article>
      ))}
    </section>
  )
}
