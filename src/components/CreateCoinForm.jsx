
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
    <form onSubmit={submit} style={{
      display: 'grid',
      gap: 12,
      padding: 16,
      background: '#11141B',
      border: '1px solid #1A1F2B',
      borderRadius: 14,
      color: '#F5F7FA'
    }}>
      <h3 style={{ margin: 0 }}>Create Token Record</h3>

      <input
        value={name}
        onChange={event => setName(event.target.value)}
        placeholder="Token name"
        maxLength={40}
        required
        style={inputStyle}
      />

      <input
        value={symbol}
        onChange={event => setSymbol(event.target.value)}
        placeholder="Token symbol"
        maxLength={10}
        required
        style={inputStyle}
      />

      <textarea
        value={description}
        onChange={event => setDescription(event.target.value)}
        placeholder="Describe your token..."
        maxLength={300}
        rows={3}
        style={inputStyle}
      />

      <button disabled={loading} style={buttonStyle}>
        {loading ? 'Creating...' : 'Create Token Record'}
      </button>

      {status && <p>{status}</p>}

      <small style={{ color: '#9CA3AF' }}>
        This creates a database record only. It does not mint a Solana token.
      </small>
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
