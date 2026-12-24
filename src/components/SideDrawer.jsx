import { useState } from 'react'
import { logoutUser } from '../auth.js'

export default function SideDrawer({
  open,
  onClose,
  user,
  onNavigate
}) {
  const [error, setError] = useState('')
  const [loggingOut, setLoggingOut] = useState(false)

  if (!open) return null

  const email = user?.email || ''
  const displayName =
    user?.displayName || email.split('@')[0] || 'User'
  const avatarLetter = displayName.charAt(0).toUpperCase()

  function navigate(tabName) {
    onNavigate(tabName)
    onClose()
  }

  async function handleLogout() {
    setError('')
    setLoggingOut(true)

    try {
      await logoutUser()
      onClose()
    } catch (err) {
      setError(err.message || 'Could not sign out.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <div className="pd-drawer-overlay">
      <button
        type="button"
        className="pd-drawer-backdrop"
        onClick={onClose}
        aria-label="Close menu"
      />

      <aside
        className="pd-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="pd-drawer-header">
          <div className="pd-drawer-user">
            <div className="pd-drawer-avatar">
              {avatarLetter}
            </div>

            <div className="pd-drawer-user-info">
              <strong>{displayName}</strong>
              <span>{email}</span>
            </div>
          </div>

          <button
            type="button"
            className="pd-drawer-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="pd-drawer-divider" />

        <nav className="pd-drawer-nav">
          <button
            type="button"
            className="pd-drawer-item"
            onClick={() => navigate('Account')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            <span>My profile</span>
          </button>

          <button
            type="button"
            className="pd-drawer-item"
            onClick={() => navigate('Create')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
              <rect x="3" y="3" width="18" height="18" rx="4" />
            </svg>
            <span>Create a coin</span>
          </button>

          <button
            type="button"
            className="pd-drawer-item pd-drawer-disabled"
            disabled
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.3a2 2 0 1 1-4 0v-.2a2 2 0 0 0-3.4-1.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A2 2 0 0 0 1.6 12H1.5a2 2 0 1 1 0-4h.2a2 2 0 0 0 1.4-3.4L3 4.5a2 2 0 1 1 2.8-2.8l.1.1A2 2 0 0 0 9.3.4V.3a2 2 0 1 1 4 0v.2a2 2 0 0 0 3.4 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a2 2 0 0 0 1.4 3.4h.2a2 2 0 1 1 0 4h-.2a2 2 0 0 0-1.5 2.9Z" />
            </svg>
            <span>Settings</span>
            <small className="pd-drawer-soon">Soon</small>
          </button>
        </nav>

        <div className="pd-drawer-divider" />

        <button
          type="button"
          className="pd-drawer-item pd-drawer-logout"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 17l5-5-5-5" />
            <path d="M15 12H3" />
            <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
          </svg>
          <span>{loggingOut ? 'Signing out...' : 'Log out'}</span>
        </button>

        {error && (
          <p className="pd-drawer-error">
            {error}
          </p>
        )}
      </aside>
    </div>
  )
}
