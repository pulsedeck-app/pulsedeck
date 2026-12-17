import { useState } from 'react'
import {
  connectWallet,
  disconnectWallet
} from '../wallet.js'

export default function WalletButton({ onWalletChange }) {
  const [wallet, setWallet] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function connect(name) {
    try {
      setLoading(true)
      setError('')

      const result = await connectWallet(name)
      setWallet(result)

      if (onWalletChange) {
        onWalletChange(result.publicKey)
      }
    } catch (err) {
      setError(err.message || 'Wallet connection failed')
    } finally {
      setLoading(false)
    }
  }

  async function disconnect() {
    try {
      await disconnectWallet(wallet.walletName)
      setWallet(null)

      if (onWalletChange) {
        onWalletChange(null)
      }

      setError('')
    } catch (err) {
      setError(err.message || 'Disconnect failed')
    }
  }

  const shortAddress = wallet
    ? `${wallet.publicKey.slice(0, 5)}...${wallet.publicKey.slice(-5)}`
    : ''

  return (
    <div style={{
      background: '#11141B',
      border: '1px solid #1A1F2B',
      borderRadius: 14,
      padding: 16
    }}>
      {wallet ? (
        <>
          <p style={{ color: '#00E676' }}>Wallet Connected</p>
          <p>{shortAddress}</p>
          <button onClick={disconnect} style={buttonStyle}>
            Disconnect
          </button>
        </>
      ) : (
        <>
          <p>Connect your Solana wallet</p>
          <button
            disabled={loading}
            onClick={() => connect('phantom')}
            style={buttonStyle}
          >
            {loading ? 'Connecting...' : 'Connect Phantom'}
          </button>

          <button
            disabled={loading}
            onClick={() => connect('solflare')}
            style={buttonStyle}
          >
            Connect Solflare
          </button>
        </>
      )}

      {error && (
        <p style={{ color: '#FF6B6B' }}>{error}</p>
      )}
    </div>
  )
}

const buttonStyle = {
  display: 'block',
  width: '100%',
  padding: 13,
  marginTop: 10,
  borderRadius: 9,
  border: '1px solid #283040',
  background: '#1A1F2B',
  color: '#00E676',
  cursor: 'pointer'
}
