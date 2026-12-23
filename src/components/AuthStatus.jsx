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

  if (loading) {
    return <p className="pd-muted-text">Checking account...</p>
  }

  if (!user) {
    return <p className="pd-muted-text">Not signed in</p>
  }

  return (
    <div className="pd-card">
      <p style={{ color: '#00E676' }}>Account connected</p>
      <p>{user.email}</p>

      {profileMessage && (
        <p className="pd-muted-text">
          {profileMessage}
        </p>
      )}

      <button
        onClick={logout}
        className="pd-secondary-button"
      >
        Sign Out
      </button>

      {error && <p style={{ color: '#FF6B6B' }}>{error}</p>}
    </div>
  )
}
