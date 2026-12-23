export default function ProfileHeader({ user }) {
  const email = user?.email || ''
  const username = user?.displayName?.trim() || ''
  const emailName = email.split('@')[0]
  const profileName = username || emailName || 'User'

  const avatarLetter = profileName.charAt(0).toUpperCase()

  return (
    <section className="pd-profile">
      <div className="pd-profile-banner">
        <div className="pd-profile-avatar">
          {avatarLetter}
        </div>
      </div>

      <div className="pd-profile-info">
        <h2 className="pd-profile-name">
          {profileName}
        </h2>

        <p className="pd-muted-text">
          0 Following · 0 Followers
        </p>
      </div>

      <div className="pd-profile-tabs">
        <button type="button" disabled className="pd-profile-tab pd-profile-tab-active">
          Open
        </button>

        <button type="button" disabled className="pd-profile-tab">
          Closed
        </button>

        <button type="button" disabled className="pd-profile-tab">
          Activity
        </button>
      </div>
    </section>
  )
}
