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
      {coins.map(coin => {
        const coinName = coin.name || 'Unnamed Token'
        const coinSymbol = coin.symbol || 'N/A'
        const coinLetter = coinSymbol.charAt(0).toUpperCase()

        return (
          <article key={coin.id}>
            <div className="pd-coin-card">
              <div className="pd-coin-tile">
                {coinLetter}
              </div>

              <div style={{ minWidth: 0, flex: 1 }}>
                <div className="pd-coin-name">
                  {coinName}
                </div>

                <div className="pd-coin-symbol">
                  {coinSymbol}
                </div>

                <p
                  className="pd-muted-text"
                  style={{
                    overflowWrap: 'anywhere',
                    whiteSpace: 'normal'
                  }}
                >
                  {coin.description || 'No description available.'}
                </p>

                {coin.mintAddress && (
                  <p
                    className="pd-muted-text"
                    style={{
                      overflowWrap: 'anywhere',
                      whiteSpace: 'normal'
                    }}
                  >
                    Mint: {coin.mintAddress}
                  </p>
                )}
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
