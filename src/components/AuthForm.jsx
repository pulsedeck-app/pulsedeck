import { useState } from 'react'
import { registerUser, loginUser } from '../auth.js'

export default function AuthForm() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (mode === 'register') {
        await registerUser(email, password)
      } else {
        await loginUser(email, password)
      }
    } catch (err) {
      setError(err.message || 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="pd-form">
      <h2 className="pd-section-title">
        {mode === 'login' ? 'Welcome back' : 'Create your account'}
      </h2>

      <input
        className="pd-input"
        type="email"
        placeholder="Email address"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />

      <input
        className="pd-input"
        type="password"
        placeholder="Password (at least 6 characters)"
        value={password}
        onChange={e => setPassword(e.target.value)}
        minLength={6}
        required
      />

      <button
        type="submit"
        className="pd-primary-button"
        disabled={loading}
      >
        {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
      </button>

      <button
        type="button"
        className="pd-secondary-button"
        onClick={() => {
          setMode(mode === 'login' ? 'register' : 'login')
          setError('')
        }}
      >
        {mode === 'login' ? 'Create a new account' : 'Already have an account? Sign in'}
      </button>

      {error && (
        <p style={{ color: '#FF6B6B' }}>
          {error}
        </p>
      )}
    </form>
  )
}
