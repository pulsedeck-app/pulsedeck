
import { useState } from 'react'
import { createCallout } from '../calloutService.js'

export default function CalloutForm({ user }) {
  const [coinId, setCoinId] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  async function submit(event) {
    event.preventDefault()
    setStatus('')

    if (!user?.uid) {
      setStatus('Please sign in before posting.')
      return
    }

    if (!coinId.trim() || !message.trim()) {
      setStatus('Enter a token ID and message.')
      return
    }

    try {
      setLoading(true)

      await createCallout({
        userId: user.uid,
        coinId: coinId.trim(),
        message: message.trim()
      })

      setCoinId('')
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

      <input
        value={coinId}
        onChange={event => setCoinId(event.target.value)}
        placeholder="Token ID"
        required
        style={inputStyle}
      />

      <textarea
        value={message}
        onChange={event => setMessage(event.target.value)}
        placeholder="Share your market observation..."
        maxLength={500}
        rows={4}
        required
        style={inputStyle}
      />

      <button disabled={loading} style={buttonStyle}>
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
