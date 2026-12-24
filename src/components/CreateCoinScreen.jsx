import './CreateCoinScreen.css'
import { useState } from 'react'
import { createCoinRecord } from '../coinService.js'

export default function CreateCoinScreen({ user }) {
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
    <form onSubmit={submit} className="pd-create-screen">

      <div className="pd-create-heading">
        <h2>Create a coin</h2>
        <p>Launch your idea on PulseDeck.</p>
      </div>

      <section className="pd-create-section">
        <label className="pd-create-label">Media</label>

        <div className="pd-create-media-disabled">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>

          <span>Upload image or video</span>
          <small>Coming soon</small>
        </div>
      </section>

      <section className="pd-create-section">
        <label className="pd-create-label" htmlFor="pd-create-name">
          Name
        </label>

        <input
          id="pd-create-name"
          className="pd-create-input"
          value={name}
          onChange={event => setName(event.target.value)}
          placeholder="Enter coin name"
          maxLength={40}
          required
        />
      </section>

      <section className="pd-create-section">
        <label className="pd-create-label" htmlFor="pd-create-symbol">
          Ticker
        </label>

        <input
          id="pd-create-symbol"
          className="pd-create-input"
          value={symbol}
          onChange={event => setSymbol(event.target.value)}
          placeholder="Add a coin ticker (e.g. DOGE)"
          maxLength={10}
          required
        />
      </section>

      <section className="pd-create-section">
        <label className="pd-create-label" htmlFor="pd-create-description">
          Description <span>(optional)</span>
        </label>

        <textarea
          id="pd-create-description"
          className="pd-create-textarea"
          value={description}
          onChange={event => setDescription(event.target.value)}
          placeholder="Write something about your coin..."
          maxLength={300}
          rows={4}
        />

        <small className="pd-create-counter">
          {description.length}/300
        </small>
      </section>

      <section className="pd-create-section">
        <label className="pd-create-label">Pool pair</label>

        <div className="pd-create-options">
          <div className="pd-create-option pd-create-option-selected">
            <strong>SOL</strong>
            <small>Selected</small>
          </div>

          <div className="pd-create-option pd-create-option-disabled">
            <strong>USDC</strong>
            <small>Soon</small>
          </div>

          <div className="pd-create-option pd-create-option-disabled">
            <strong>Custom</strong>
            <small>Soon</small>
          </div>
        </div>
      </section>

      <section className="pd-create-section">
        <div className="pd-create-row pd-create-row-disabled">
          <div>
            <strong>Social links</strong>
            <span>Optional</span>
          </div>

          <div className="pd-create-row-right">
            <small>Soon</small>
            <span className="pd-create-chevron">›</span>
          </div>
        </div>
      </section>

      <section className="pd-create-section">
        <label className="pd-create-label">
          Send creator rewards to:
        </label>

        <div className="pd-create-segmented">
          <div className="pd-create-segment pd-create-segment-selected">
            Creator
          </div>

          <div className="pd-create-segment pd-create-segment-disabled">
            Holders
            <small>Soon</small>
          </div>
        </div>
      </section>

      <section className="pd-create-section">
        <div className="pd-create-mayhem">
          <div>
            <strong>Mayhem Mode</strong>
            <span>Coming later</span>
          </div>

          <div
            className="pd-create-switch"
            role="img"
            aria-label="Mayhem Mode disabled and off"
          >
            <span />
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={loading}
        className="pd-create-submit"
      >
        {loading ? 'Creating...' : 'Create coin record'}
      </button>

      {status && (
        <p
          className="pd-create-status"
          style={{
            color: status === 'Token record created successfully.'
              ? '#00E676'
              : '#FF6B6B'
          }}
        >
          {status}
        </p>
      )}

      <p className="pd-create-disclaimer">
        This creates a database record only. It does not mint a Solana token.
      </p>

    </form>
  )
}
