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

  if (loading) {
    return (
      <p className="pd-muted-text">
        Loading tokens...
      </p>
    )
  }

  if (error) {
    return <p style={{ color: '#FF6B6B' }}>{error}</p>
  }

  if (!coins.length) {
    return (
      <p className="pd-muted-text">
        No tokens discovered yet.
      </p>
    )
  }

  return (
    <section>
      {coins.map(coin => (
        <article key={coin.id} className="pd-card">
          <div className="pd-coin-name">
            {coin.name || 'Unnamed Token'}
          </div>

          <div className="pd-coin-symbol">
            {coin.symbol || 'N/A'}
          </div>

          <p className="pd-muted-text">
            {coin.description || 'No description available.'}
          </p>

          {coin.mintAddress && (
            <p className="pd-muted-text">
              Mint: {coin.mintAddress}
            </p>
          )}
        </article>
      ))}
    </section>
  )
}
