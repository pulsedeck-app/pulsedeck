import { useState } from 'react'
import { searchCoins } from '../searchService.js'

export default function CoinSearch() {
  const [term, setTerm] = useState('')
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState('')

  async function search(event) {
    event.preventDefault()
    setError('')
    setSearched(false)

    if (!term.trim()) {
      setCoins([])
      return
    }

    try {
      setLoading(true)
      const results = await searchCoins(term)
      setCoins(results)
      setSearched(true)
    } catch (err) {
      setError(err.message || 'Search failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="pd-form">
      <form onSubmit={search} className="pd-search-row">
        <input
          value={term}
          onChange={event => setTerm(event.target.value)}
          placeholder="Search tokens..."
          className="pd-input"
        />

        <button
          type="submit"
          disabled={loading}
          className="pd-primary-button"
        >
          {loading ? '...' : 'Search'}
        </button>
      </form>

      {error && (
        <p style={{ color: '#FF6B6B' }}>
          {error}
        </p>
      )}

      {searched && coins.length === 0 && !error && (
        <p className="pd-muted-text">
          No matching tokens found.
        </p>
      )}

      {coins.map(coin => (
        <article key={coin.id} className="pd-card">
          <div className="pd-coin-name">
            {coin.name || 'Unnamed Token'}
          </div>

          <div className="pd-coin-symbol">
            {coin.symbol || 'N/A'}
          </div>
        </article>
      ))}
    </section>
  )
}
