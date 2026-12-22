export default function AppHeader({
  walletAddress,
  solBalance,
  balanceLoading,
  authUser,
  onOpenAccount,
  children
}) {
  const avatarLetter =
    authUser?.email?.trim()?.charAt(0)?.toUpperCase() || null

  return (
    <header className="pd-header">
      <div className="pd-header-left">
        <button
          type="button"
          className="pd-avatar"
          onClick={onOpenAccount}
          aria-label="Open account"
        >
          {avatarLetter || (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21a7 7 0 0 1 14 0" />
            </svg>
          )}
        </button>

        <div>
          <div className="pd-balance-label">Devnet Balance</div>

          <div className="pd-balance-value">
            {balanceLoading
              ? 'Loading...'
              : walletAddress
                ? `${Number(solBalance || 0).toFixed(2)} SOL`
                : 'Connect wallet'}
          </div>
        </div>
      </div>

      <div className="pd-header-right">
        <button
          type="button"
          className="pd-pill-button"
          disabled
          aria-label="Deposit coming soon"
        >
          Deposit · Soon
        </button>

        <button
          type="button"
          className="pd-icon-button"
          disabled
          aria-label="Notifications coming soon"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </svg>
        </button>

        {children}
      </div>
    </header>
  )
}
