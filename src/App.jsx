
import { useState } from 'react'

const tabs = ['Feed', 'Markets', 'Leaderboard', 'Wallet', 'Search']

export default function App() {
  const [activeTab, setActiveTab] = useState('Feed')
  const [feedTab, setFeedTab] = useState('Callouts')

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
        <h2 style={{ color: '#00E676' }}>PulseDeck<span style={{color:'#38BDF8'}}>.</span></h2>
        <button onClick={() => alert('Connect your wallet in a later step')}
          style={buttonStyle}>Connect Wallet</button>
      </header>

      <section style={{
        background: '#11141B',
        border: '1px solid #1A1F2B',
        borderRadius: 16,
        padding: 18,
        marginTop: 24
      }}>
        <small style={{color:'#9CA3AF'}}>Your SOL Balance</small>
        <h1>0.00 SOL</h1>
        <p style={{color:'#9CA3AF'}}>Connect your wallet to get started.</p>
      </section>

      <section style={{marginTop:28}}>
        <h2>{activeTab}</h2>

        {activeTab === 'Feed' && (
          <>
            <div style={rowStyle}>
              {['Callouts','Following','Best'].map(item => (
                <button key={item}
                  onClick={() => setFeedTab(item)}
                  style={{
                    ...buttonStyle,
                    color: feedTab === item ? '#00E676' : '#9CA3AF'
                  }}>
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
              <p style={{color:'#00E676'}}>Your trading community starts here.</p>
            </div>
          </>
        )}

        {activeTab === 'Markets' && <div style={cardStyle}>Solana token markets coming soon.</div>}
        {activeTab === 'Leaderboard' && <div style={cardStyle}>Trader rankings coming soon.</div>}
        {activeTab === 'Wallet' && <div style={cardStyle}>Connect Phantom or Solflare in a later step.</div>}
        {activeTab === 'Search' && <div style={cardStyle}>Search tokens and traders coming soon.</div>}
      </section>

      <nav style={{
        position:'fixed',
        bottom:0,
        left:0,
        right:0,
        display:'flex',
        justifyContent:'space-around',
        background:'#11141B',
        borderTop:'1px solid #1A1F2B',
        padding:'14px 4px',
        paddingBottom:'max(14px, env(safe-area-inset-bottom))'
      }}>
        {tabs.map(tab => (
          <button key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...buttonStyle,
              background:'transparent',
              color:activeTab === tab ? '#00E676' : '#9CA3AF',
              fontSize:11
            }}>
            {tab}
          </button>
        ))}
      </nav>
    </main>
  )
}

const buttonStyle = {
  background:'#1A1F2B',
  color:'#F5F7FA',
  border:'1px solid #283040',
  borderRadius:10,
  padding:'10px 12px',
  cursor:'pointer',
  userSelect:'none'
}

const rowStyle = {
  display:'flex',
  gap:8,
  overflowX:'auto'
}

const cardStyle = {
  background:'#11141B',
  border:'1px solid #1A1F2B',
  borderRadius:14,
  padding:18,
  marginTop:16
}

const mutedStyle = {color:'#9CA3AF', lineHeight:1.6}
