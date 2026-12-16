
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
    <section style={{
      display: 'grid',
      gap: 12,
      color: '#F5F7FA'
    }}>
      <form onSubmit={search} style={{
        display: 'flex',
        gap: 8
      }}>
        <input
          value={term}
          onChange={event => setTerm(event.target.value)}
          placeholder="Search tokens..."
          style={{
            flex: 1,
            minWidth: 0,
            padding: 12,
            borderRadius: 9,
            border: '1px solid #283040',
            background: '#11141B',
            color: '#F5F7FA'
          }}
        />

        <button disabled={loading} style={{
          padding: '0 16px',
          border: 0,
          borderRadius: 9,
          background: '#00E676',
          color: '#05070A',
          fontWeight: 'bold'
        }}>
          {loading ? '...' : 'Search'}
        </button>
      </form>

      {error && <p style={{ color: '#FF6B6B' }}>{error}</p>}

      {searched && coins.length === 0 && !error && (
        <p style={{ color: '#9CA3AF' }}>No matching tokens found.</p>
      )}

      {coins.map(coin => (
        <article key={coin.id} style={{
          padding: 14,
          borderRadius: 12,
          border: '1px solid #1A1F2B',
          background: '#11141B'
        }}>
          <strong>{coin.name || 'Unnamed Token'}</strong>
          <p style={{ color: '#00E676', marginBottom: 0 }}>
            {coin.symbol || 'N/A'}
          </p>
        </article>
      ))}
    </section>
  )
}
