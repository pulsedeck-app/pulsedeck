import { useEffect, useState } from 'react'
import { watchAuthState, logoutUser } from '../auth.js'
import {
  getUserProfile,
  createUserProfile
} from '../userService.js'
import {
  getSavedReferral,
  clearSavedReferral
} from '../referral.js'

export default function AuthStatus() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [profileMessage, setProfileMessage] = useState('')

  useEffect(() => {
    let cancelled = false
    let authChange = 0
    let handledUid = null

    const unsubscribe = watchAuthState(async currentUser => {
      const currentChange = ++authChange

      setUser(currentUser)
      setLoading(false)
      setError('')
      setProfileMessage('')

      if (!currentUser) {
        handledUid = null
        return
      }

      if (handledUid === currentUser.uid) {
        return
      }

      handledUid = currentUser.uid
      setProfileMessage('Setting up your profile...')

      try {
        const profile = await getUserProfile(currentUser.uid)

        if (!profile) {
          await createUserProfile(currentUser, getSavedReferral())
          clearSavedReferral()
        }

        if (!cancelled && currentChange === authChange) {
          setProfileMessage('Profile ready.')
        }
      } catch (err) {
        if (!cancelled && currentChange === authChange) {
          setProfileMessage('Could not set up your profile.')
        }
      }
    })

    return () => {
      cancelled = true
      unsubscribe()
    }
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

      {profileMessage && (
        <p style={{ color: '#9CA3AF' }}>
          {profileMessage}
        </p>
      )}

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
