
import WalletButton from './WalletButton.jsx'
import NetworkSwitch from './NetworkSwitch.jsx'

export default function WalletPanel() {
  return (
    <section style={{
      display: 'grid',
      gap: 14,
      width: '100%'
    }}>
      <NetworkSwitch />
      <WalletButton />
    </section>
  )
}
