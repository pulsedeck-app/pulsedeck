
import { useEffect, useState } from 'react'
import { watchAuthState, logoutUser } from '../auth.js'

export default function AuthStatus() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = watchAuthState(currentUser => {
      setUser(currentUser)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  async function logout() {
    try {
      setError('')
      await logoutUser()
    } catch (err) {
      setError(err.message || 'Logout failed')
    }
  }

  if (loading) return <p>Checking account...</p>

  if (!user) {
    return <p style={{ color: '#9CA3AF' }}>Not signed in</p>
  }

  return (
    <div style={{
      background: '#11141B',
      border: '1px solid #1A1F2B',
      borderRadius: 12,
      padding: 14,
      color: '#F5F7FA'
    }}>
      <p style={{ color: '#00E676' }}>Account connected</p>
      <p>{user.email}</p>

      <button onClick={logout} style={{
        padding: 11,
        borderRadius: 8,
        background: '#1A1F2B',
        border: '1px solid #283040',
        color: '#F5F7FA'
      }}>
        Sign Out
      </button>

      {error && <p style={{ color: '#FF6B6B' }}>{error}</p>}
    </div>
  )
}
