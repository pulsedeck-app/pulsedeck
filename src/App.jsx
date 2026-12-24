import { useEffect, useState } from 'react'
import { PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js'

import AppHeader from './components/AppHeader.jsx'
import BottomNav from './components/BottomNav.jsx'
import SideDrawer from './components/SideDrawer.jsx'
import WalletButton from './components/WalletButton.jsx'
import AuthStatus from './components/AuthStatus.jsx'
import ProfileHeader from './components/ProfileHeader.jsx'
import CreateCoinForm from './components/CreateCoinForm.jsx'
import CoinFeed from './components/CoinFeed.jsx'
import CoinSearch from './components/CoinSearch.jsx'
import CalloutForm from './components/CalloutForm.jsx'
import CalloutFeed from './components/CalloutFeed.jsx'
import SplashScreen from './components/SplashScreen.jsx'
import LoginScreen from './components/LoginScreen.jsx'

import { watchAuthState } from './auth.js'
import { getDevnetConnection } from './solana.js'

export default function App() {
  const [activeTab, setActiveTab] = useState('Feed')
  const [feedTab, setFeedTab] = useState('Callouts')
  const [walletAddress, setWalletAddress] = useState(null)
  const [solBalance, setSolBalance] = useState(0)
  const [balanceLoading, setBalanceLoading] = useState(false)
  const [balanceError, setBalanceError] = useState('')
  const [authUser, setAuthUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [splashDone, setSplashDone] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const unsubscribe = watchAuthState(user => {
      setAuthUser(user)
      setAuthLoading(false)
    })

    return unsubscribe
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashDone(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!walletAddress) {
      setSolBalance(0)
      setBalanceLoading(false)
      setBalanceError('')
      return
    }

    let cancelled = false

    async function loadBalance() {
      try {
        setBalanceLoading(true)
        setBalanceError('')

        const connection = getDevnetConnection()
        const publicKey = new PublicKey(walletAddress)

        const lamports = await connection.getBalance(
          publicKey,
          'confirmed'
        )

        if (!cancelled) {
          setSolBalance(lamports / LAMPORTS_PER_SOL)
        }
      } catch (error) {
        if (!cancelled) {
          setBalanceError(
            error.message || 'Could not load Devnet balance.'
          )
        }
      } finally {
        if (!cancelled) {
          setBalanceLoading(false)
        }
      }
    }

    loadBalance()

    return () => {
      cancelled = true
    }
  }, [walletAddress])

  if (authLoading || !splashDone) {
    return <SplashScreen />
  }

  if (!authUser) {
    return <LoginScreen />
  }

  return (
    <main className="pd-app">
      <AppHeader
        walletAddress={walletAddress}
        solBalance={solBalance}
        balanceLoading={balanceLoading}
        authUser={authUser}
        onOpenAccount={() => setDrawerOpen(true)}
      />

      <div
        style={{
          display: activeTab === 'Wallet' ? 'block' : 'none',
          marginBottom: 20
        }}
      >
        <WalletButton onWalletChange={setWalletAddress} />

        {balanceError && (
          <p style={{ color: '#FF6B6B' }}>
            {balanceError}
          </p>
        )}
      </div>

      {activeTab === 'Feed' && (
        <section>
          <div className="pd-tabs">
            {['Callouts', 'Following', 'Best'].map(item => (
              <button
                key={item}
                type="button"
                className={`pd-tab ${
                  feedTab === item ? 'pd-tab-active' : ''
                }`}
                onClick={() => setFeedTab(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {feedTab === 'Callouts' && (
            <>
              <div className="pd-new-callouts">
                <span className="pd-new-callouts-label">
                  New callouts
                </span>
                <span className="pd-muted-text">
                  Community updates
                </span>
              </div>

              <h3 className="pd-section-title">
                Community Callouts
              </h3>

              <CalloutFeed />

              <section style={{ marginTop: 26 }}>
                <h3 className="pd-section-title">
                  Latest Tokens
                </h3>

                <CoinFeed />
              </section>
            </>
          )}

          {feedTab === 'Following' && (
            <div className="pd-card">
              <p className="pd-coming-soon">
                Following feed coming soon.
              </p>
            </div>
          )}

          {feedTab === 'Best' && (
            <div className="pd-card">
              <p className="pd-coming-soon">
                Best callouts coming soon.
              </p>
            </div>
          )}
        </section>
      )}

      {activeTab === 'Markets' && (
        <section>
          <h3 className="pd-section-title">Markets</h3>

          <div className="pd-card">
            <p className="pd-coming-soon">
              Solana token markets coming soon.
            </p>
          </div>
        </section>
      )}

      {activeTab === 'Leaderboard' && (
        <section>
          <h3 className="pd-section-title">Leaderboard</h3>

          <div className="pd-card">
            <p className="pd-coming-soon">
              Trader rankings coming soon.
            </p>
          </div>
        </section>
      )}

      {activeTab === 'Search' && (
        <section>
          <h3 className="pd-section-title">Search Tokens</h3>
          <CoinSearch />
        </section>
      )}

      {authUser && (
        <section
          className="pd-form"
          style={{
            display: activeTab === 'Account' ? undefined : 'none'
          }}
        >
          <h3 className="pd-section-title">Account</h3>

          <ProfileHeader user={authUser} />

          <div style={{ display: 'none' }}>
            <AuthStatus />
          </div>
        </section>
      )}

      {activeTab === 'Create' && (
        <section>
          <h3 className="pd-section-title">Create a coin</h3>
          <CreateCoinForm user={authUser} />

          <h3 className="pd-section-title">Share a callout</h3>
          <CalloutForm user={authUser} />
        </section>
      )}

      <BottomNav
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        user={authUser}
        onNavigate={setActiveTab}
      />
    </main>
  )
}
