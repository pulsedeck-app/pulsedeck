import { useState } from 'react'
import { createCoinRecord } from '../coinService.js'

export default function CreateCoinForm({ user }) {
  const [name, setName] = useState('')
  const [symbol, setSymbol] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  async function submit(event) {
    event.preventDefault()
    setStatus('')

    if (!user?.uid) {
      setStatus('Please sign in first.')
      return
    }

    try {
      setLoading(true)

      await createCoinRecord({
        name: name.trim(),
        symbol: symbol.trim().toUpperCase(),
        description: description.trim(),
        creatorId: user.uid
      })

      setName('')
      setSymbol('')
      setDescription('')
      setStatus('Token record created successfully.')
    } catch (error) {
      setStatus(error.message || 'Could not create token record.')
    } finally {
      setLoading(false)
    }
  }

  return (
        <form onSubmit={submit} className="pd-card pd-form">
      <h3 className="pd-section-title">
        Create Token Record
      </h3>

      <input
        className="pd-input"
        value={name}
        onChange={event => setName(event.target.value)}
        placeholder="Token name"
        maxLength={40}
        required
      />

      <input
        className="pd-input"
        value={symbol}
        onChange={event => setSymbol(event.target.value)}
        placeholder="Token symbol"
        maxLength={10}
        required
      />

      <textarea
        className="pd-textarea"
        value={description}
        onChange={event => setDescription(event.target.value)}
        placeholder="Describe your token..."
        maxLength={300}
        rows={3}
      />

      <button
        disabled={loading}
        className="pd-primary-button"
      >
        {loading ? 'Creating...' : 'Create Token Record'}
      </button>

      {status && (
        <p
          style={{
            color: status === 'Token record created successfully.'
              ? '#00E676'
              : '#FF6B6B'
          }}
        >
          {status}
        </p>
      )}

      <small className="pd-muted-text">
        This creates a database record only. It does not mint a Solana token.
      </small>
    </form>
  )
}
