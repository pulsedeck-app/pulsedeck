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
    <form onSubmit={submit} className="pd-card pd-form">
      <h3 className="pd-section-title">
        Share a Callout
      </h3>

      {coinsLoading ? (
        <p className="pd-muted-text">Loading tokens...</p>
      ) : coinsError ? (
        <p style={{ color: '#FF6B6B' }}>{coinsError}</p>
      ) : coins.length === 0 ? (
        <p className="pd-muted-text">
          No tokens available. Create a token record first.
        </p>
      ) : (
        <select
          className="pd-select"
          value={coinId}
          onChange={event => setCoinId(event.target.value)}
          required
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
        className="pd-textarea"
        value={message}
        onChange={event => setMessage(event.target.value)}
        placeholder="Share your market observation..."
        maxLength={500}
        rows={4}
        required
      />

      <small className="pd-muted-text">
        {message.length}/500 characters
      </small>

      <button
        type="submit"
        disabled={loading || coinsLoading || !!coinsError || !coinId || coins.length === 0}
        className="pd-primary-button"
      >
        {loading ? 'Posting...' : 'Publish Callout'}
      </button>

      {status && (
        <p
          style={{
            color: status === 'Callout submitted successfully.'
              ? '#00E676'
              : '#FF6B6B'
          }}
        >
          {status}
        </p>
      )}
    </form>
  )
}
