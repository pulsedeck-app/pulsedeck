
import { useState } from 'react'
import {
  currentNetwork,
  setNetwork
} from '../solana.js'

export default function NetworkSwitch() {
  const [network, setNetworkState] = useState(currentNetwork)
  const [error, setError] = useState('')

  function changeNetwork(value) {
    try {
      setNetwork(value)
      setNetworkState(value)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div style={{
      background: '#11141B',
      border: '1px solid #1A1F2B',
      borderRadius: 12,
      padding: 14,
      color: '#F5F7FA'
    }}>
      <p style={{ marginTop: 0 }}>Solana Network</p>

      <div style={{ display: 'flex', gap: 8 }}>
        {['devnet', 'mainnet'].map(item => (
          <button
            key={item}
            onClick={() => changeNetwork(item)}
            style={{
              flex: 1,
              padding: 12,
              borderRadius: 9,
              border: '1px solid #283040',
              background: network === item ? '#00E676' : '#1A1F2B',
              color: network === item ? '#05070A' : '#F5F7FA'
            }}
          >
            {item === 'devnet' ? 'Devnet' : 'Mainnet'}
          </button>
        ))}
      </div>

      <small style={{ color: '#9CA3AF' }}>
        Active network: {network}
      </small>

      {error && (
        <p style={{ color: '#FF6B6B' }}>{error}</p>
      )}
    </div>
  )
}
