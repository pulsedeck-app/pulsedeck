
import { useEffect, useState } from 'react'
import { getUserProfile } from '../userService.js'

export default function UserProfile({ user }) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadProfile() {
      if (!user?.uid) {
        setProfile(null)
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')

        const data = await getUserProfile(user.uid)

        if (active) setProfile(data)
      } catch (err) {
        if (active) {
          setError(err.message || 'Could not load profile')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [user?.uid])

  if (loading) return <p>Loading profile...</p>
  if (error) return <p style={{ color: '#FF6B6B' }}>{error}</p>
  if (!profile) return <p>Profile not found.</p>

  return (
    <div style={{
      background: '#11141B',
      border: '1px solid #1A1F2B',
      borderRadius: 14,
      padding: 16,
      color: '#F5F7FA'
    }}>
      <h3>{profile.username || 'New PulseDeck Member'}</h3>
      <p>{profile.email}</p>
      <p>{profile.bio || 'No bio added yet.'}</p>
      <small style={{ color: '#9CA3AF' }}>
        {profile.walletAddress || 'No wallet connected'}
      </small>
    </div>
  )
}
