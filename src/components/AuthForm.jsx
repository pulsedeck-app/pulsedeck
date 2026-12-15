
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
    <form onSubmit={submit} style={{
      background: '#11141B',
      border: '1px solid #1A1F2B',
      borderRadius: 14,
      padding: 18,
      color: '#F5F7FA'
    }}>
      <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password (at least 6 characters)"
        value={password}
        onChange={e => setPassword(e.target.value)}
        minLength={6}
        required
        style={inputStyle}
      />

      <button type="submit" disabled={loading} style={buttonStyle}>
        {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
      </button>

      <button
        type="button"
        onClick={() => {
          setMode(mode === 'login' ? 'register' : 'login')
          setError('')
        }}
        style={switchStyle}
      >
        {mode === 'login' ? 'Create a new account' : 'Already have an account? Sign in'}
      </button>

      {error && <p style={{ color: '#FF6B6B' }}>{error}</p>}
    </form>
  )
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: 13,
  marginTop: 12,
  borderRadius: 9,
  border: '1px solid #283040',
  background: '#05070A',
  color: '#F5F7FA'
}

const buttonStyle = {
  width: '100%',
  padding: 13,
  marginTop: 14,
  border: 0,
  borderRadius: 9,
  background: '#00E676',
  color: '#05070A',
  fontWeight: 'bold'
}

const switchStyle = {
  width: '100%',
  padding: 12,
  marginTop: 8,
  background: 'transparent',
  border: 0,
  color: '#38BDF8'
}
