
import { useEffect, useState } from 'react'
import { watchLatestCoins } from '../coinService.js'

export default function CoinFeed() {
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
        setError(err.message || 'Could not load tokens')
        setLoading(false)
      }
    )

    return unsubscribe
  }, [])

  if (loading) return <p>Loading tokens...</p>

  if (error) {
    return <p style={{ color: '#FF6B6B' }}>{error}</p>
  }

  if (!coins.length) {
    return <p style={{ color: '#9CA3AF' }}>No tokens discovered yet.</p>
  }

  return (
    <section style={{
      display: 'grid',
      gap: 12
    }}>
      {coins.map(coin => (
        <article key={coin.id} style={{
          background: '#11141B',
          border: '1px solid #1A1F2B',
          borderRadius: 12,
          padding: 15,
          color: '#F5F7FA'
        }}>
          <h3 style={{ margin: '0 0 6px' }}>
            {coin.name || 'Unnamed Token'}
          </h3>

          <p style={{ color: '#00E676', margin: 0 }}>
            {coin.symbol || 'N/A'}
          </p>

          <p style={{ color: '#9CA3AF', fontSize: 13 }}>
            {coin.description || 'No description available.'}
          </p>

          {coin.mintAddress && (
            <small style={{ color: '#38BDF8' }}>
              Mint: {coin.mintAddress}
            </small>
          )}
        </article>
      ))}
    </section>
  )
      }
