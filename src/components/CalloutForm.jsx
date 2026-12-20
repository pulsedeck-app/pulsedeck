
import { useEffect, useState } from 'react'
import { createCallout } from '../calloutService.js'
import { watchLatestCoins } from '../coinService.js'

export default function CalloutForm({ user }) {
  const [coins, setCoins] = useState([])
  const [coinsLoading, setCoinsLoading] = useState(true)
  const [coinsError, setCoinsError] = useState('')
  const [coinId, setCoinId] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    const unsubscribe = watchLatestCoins(
      data => {
        setCoins(data)
        setCoinsLoading(false)
        setCoinsError('')
      },
      error => {
        setCoinsError(error.message || 'Could not load tokens.')
        setCoinsLoading(false)
      }
    )

    return unsubscribe
  }, [])

  async function submit(event) {
    event.preventDefault()
    setStatus('')

    if (!user?.uid) {
      setStatus('Please sign in before posting.')
      return
    }

    if (!coinId) {
      setStatus('Please select a token.')
      return
    }

    if (!message.trim()) {
      setStatus('Enter a callout message.')
      return
    }

    try {
      setLoading(true)

      await createCallout({
        userId: user.uid,
        coinId,
        message: message.trim()
      })

      setMessage('')
      setStatus('Callout submitted successfully.')
    } catch (error) {
      setStatus(error.message || 'Could not submit callout.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} style={{
      background: '#11141B',
      border: '1px solid #1A1F2B',
      borderRadius: 14,
      padding: 16,
      display: 'grid',
      gap: 12,
      color: '#F5F7FA'
    }}>
      <h3 style={{ margin: 0 }}>Share a Callout</h3>

      {coinsLoading ? (
        <p style={{ color: '#9CA3AF' }}>Loading tokens...</p>
      ) : coinsError ? (
        <p style={{ color: '#FF6B6B' }}>{coinsError}</p>
      ) : coins.length === 0 ? (
        <p style={{ color: '#9CA3AF' }}>
          No tokens available. Create a token record first.
        </p>
      ) : (
        <select
          value={coinId}
          onChange={event => setCoinId(event.target.value)}
          required
          style={inputStyle}
        >
          <option value="">Select a token</option>

          {coins.map(coin => (
            <option key={coin.id} value={coin.id}>
              {coin.name || 'Unnamed Token'} ({coin.symbol || 'N/A'})
            </option>
          ))}
        </select>
      )}

      <textarea
        value={message}
        onChange={event => setMessage(event.target.value)}
        placeholder="Share your market observation..."
        maxLength={500}
        rows={4}
        required
        style={inputStyle}
      />

      <small style={{ color: '#9CA3AF' }}>
        {message.length}/500 characters
      </small>

      <button
        type="submit"
        disabled={loading || coinsLoading || !!coinsError || !coinId || coins.length === 0}
        style={buttonStyle}
      >
        {loading ? 'Posting...' : 'Publish Callout'}
      </button>

      {status && <p>{status}</p>}
    </form>
  )
}

const inputStyle = {
  width: '100%',
  padding: 12,
  borderRadius: 9,
  border: '1px solid #283040',
  background: '#05070A',
  color: '#F5F7FA'
}

const buttonStyle = {
  padding: 13,
  border: 0,
  borderRadius: 9,
  background: '#00E676',
  color: '#05070A',
  fontWeight: 'bold'
}
