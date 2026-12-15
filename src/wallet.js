
function getProvider(walletName = 'phantom') {
  if (typeof window === 'undefined') {
    throw new Error('Wallet connection requires a browser')
  }

  if (walletName === 'phantom') {
    const provider = window.phantom?.solana || window.solana

    if (!provider?.isPhantom) {
      throw new Error('Please install Phantom wallet')
    }

    return provider
  }

  if (walletName === 'solflare') {
    const provider = window.solflare

    if (!provider?.isSolflare) {
      throw new Error('Please install Solflare wallet')
    }

    return provider
  }

  throw new Error('Unsupported wallet')
}

export async function connectWallet(walletName = 'phantom') {
  const provider = getProvider(walletName)

  const response = await provider.connect()
  const key = response?.publicKey || provider.publicKey

  if (!key) {
    throw new Error('Could not retrieve wallet address')
  }

  return {
    provider,
    publicKey: key.toString(),
    walletName
  }
}

export async function disconnectWallet(walletName = 'phantom') {
  const provider = getProvider(walletName)
  await provider.disconnect()
}

export async function getWalletAddress(walletName = 'phantom') {
  const provider = getProvider(walletName)

  if (!provider.publicKey) return null

  return provider.publicKey.toString()
}
