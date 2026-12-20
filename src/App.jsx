
import { useEffect, useState } from 'react'
import { PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js'
import WalletButton from './components/WalletButton.jsx'
import AuthForm from './components/AuthForm.jsx'
import AuthStatus from './components/AuthStatus.jsx'
import CreateCoinForm from './components/CreateCoinForm.jsx'
import CoinFeed from './components/CoinFeed.jsx'
import CoinSearch from './components/CoinSearch.jsx'
import CalloutForm from './components/CalloutForm.jsx'
import CalloutFeed from './components/CalloutFeed.jsx'
import { watchAuthState } from './auth.js'
import { getDevnetConnection } from './solana.js'

const tabs = ['Feed', 'Markets', 'Leaderboard', 'Wallet', 'Search', 'Account']

export default function App() {
  const [activeTab, setActiveTab] = useState('Feed')
  const [feedTab, setFeedTab] = useState('Callouts')
  const [walletAddress, setWalletAddress] = useState(null)
  const [solBalance, setSolBalance] = useState(0)
  const [balanceLoading, setBalanceLoading] = useState(false)
  const [balanceError, setBalanceError] = useState('')
  const [authUser, setAuthUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = watchAuthState(user => {
      setAuthUser(user)
      setAuthLoading(false)
    })

    return unsubscribe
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

  return (
    <main style={{
      minHeight: '100vh',
      background: '#05070A',
      color: '#F5F7FA',
      fontFamily: 'Arial, sans-serif',
      padding: '18px 16px 90px'
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#00E676' }}>
          PulseDeck<span style={{ color: '#38BDF8' }}>.</span>
        </h2>

        <button
          onClick={() => setActiveTab('Wallet')}
          style={buttonStyle}
        >
          Connect Wallet
        </button>
      </header>

      <section style={{
        background: '#11141B',
        border: '1px solid #1A1F2B',
        borderRadius: 16,
        padding: 18,
        marginTop: 24
      }}>
        <small style={{ color: '#9CA3AF' }}>
          Your SOL Balance (Devnet)
        </small>

        <h1>
          {balanceLoading
            ? 'Loading...'
            : `${solBalance.toFixed(2)} SOL`}
        </h1>

        <p style={{ color: '#9CA3AF' }}>
          {!walletAddress
            ? 'Connect your wallet to get started.'
            : balanceError
              ? balanceError
              : 'Balance from your connected Devnet wallet.'}
        </p>
      </section>

      <section style={{ marginTop: 28 }}>
        <h2>{activeTab}</h2>

        {activeTab === 'Feed' && (
          <>
            <div style={rowStyle}>
              {['Callouts', 'Following', 'Best'].map(item => (
                <button
                  key={item}
                  onClick={() => setFeedTab(item)}
                  style={{
                    ...buttonStyle,
                    color: feedTab === item ? '#00E676' : '#9CA3AF'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            <div style={cardStyle}>
              <h3>Welcome to PulseDeck</h3>
              <p style={mutedStyle}>
                Discover Solana tokens, follow traders
                and share your market insights.
              </p>
              <p style={{ color: '#00E676' }}>
                Your trading community starts here.
              </p>
            </div>

            <section style={{ marginTop: 24 }}>
              <h3 style={sectionHeadingStyle}>Latest Tokens</h3>
              <CoinFeed />
            </section>

            <section style={{ marginTop: 28 }}>
              <h3 style={sectionHeadingStyle}>Community Callouts</h3>
              <CalloutFeed />
            </section>
          </>
        )}

        {activeTab === 'Markets' && (
          <div style={cardStyle}>
            Solana token markets coming soon.
          </div>
        )}

        {activeTab === 'Leaderboard' && (
          <div style={cardStyle}>
            Trader rankings coming soon.
          </div>
        )}

        <div style={{
          display: activeTab === 'Wallet' ? 'block' : 'none'
        }}>
          <WalletButton onWalletChange={setWalletAddress} />
        </div>

        {activeTab === 'Search' && (
          <CoinSearch />
        )}

        {activeTab === 'Account' && (
          <div style={{
            marginTop: 16,
            display: 'grid',
            gap: 18
          }}>
            {authLoading ? (
              <p style={{ color: '#9CA3AF' }}>
                Checking account...
              </p>
            ) : authUser ? (
              <>
                <AuthStatus />
                <CreateCoinForm user={authUser} />
                <CalloutForm user={authUser} />
              </>
            ) : (
              <AuthForm />
            )}
          </div>
        )}
      </section>

      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'space-around',
        background: '#11141B',
        borderTop: '1px solid #1A1F2B',
        padding: '14px 4px',
        paddingBottom: 'max(14px, env(safe-area-inset-bottom))'
      }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...buttonStyle,
              background: 'transparent',
              color: activeTab === tab ? '#00E676' : '#9CA3AF',
              fontSize: 10,
              padding: '10px 5px'
            }}
          >
            {tab}
          </button>
        ))}
      </nav>
    </main>
  )
}

const buttonStyle = {
  background: '#1A1F2B',
  color: '#F5F7FA',
  border: '1px solid #283040',
  borderRadius: 10,
  padding: '10px 12px',
  cursor: 'pointer',
  userSelect: 'none'
}

const rowStyle = {
  display: 'flex',
  gap: 8,
  overflowX: 'auto'
}

const cardStyle = {
  background: '#11141B',
  border: '1px solid #1A1F2B',
  borderRadius: 14,
  padding: 18,
  marginTop: 16
}

const mutedStyle = {
  color: '#9CA3AF',
  lineHeight: 1.6
}

const sectionHeadingStyle = {
  margin: '0 0 12px',
  fontSize: 16,
  color: '#F5F7FA'
}
