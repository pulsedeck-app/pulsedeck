const destinations = [
  {
    name: 'Feed',
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    )
  },
  {
    name: 'Markets',
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 3 6-7" />
      </>
    )
  },
  {
    name: 'Leaderboard',
    icon: (
      <>
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
        <path d="M7 6H4v2a4 4 0 0 0 4 4" />
        <path d="M17 6h3v2a4 4 0 0 1-4 4" />
      </>
    )
  },
  {
    name: 'Wallet',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="3" />
        <path d="M3 9h18" />
        <path d="M16 14h2" />
      </>
    )
  },
  {
    name: 'Account',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    )
  }
]

function NavIcon({ name, children }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export default function BottomNav({ activeTab, onChange }) {
  return (
    <nav className="pd-bottom-nav-wrap" aria-label="Main navigation">
      <div className="pd-bottom-nav">
        {destinations.map(({ name, icon }) => (
          <button
            key={name}
            type="button"
            className={`pd-nav-button ${
              activeTab === name ? 'pd-nav-button-active' : ''
            }`}
            onClick={() => onChange(name)}
            aria-label={name}
            aria-current={activeTab === name ? 'page' : undefined}
          >
            <NavIcon name={name}>{icon}</NavIcon>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="pd-search-float"
        onClick={() => onChange('Search')}
        aria-label="Search"
        aria-current={activeTab === 'Search' ? 'page' : undefined}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </button>
    </nav>
  )
}
