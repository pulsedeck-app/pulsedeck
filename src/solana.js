import {
  Connection,
  PublicKey,
  clusterApiUrl
} from '@solana/web3.js'

export const PLATFORM_FEE_WALLET = new PublicKey(
  '2KLqNZTfvCFAJRTJP3CA6SECaiaFCzVdMEmHaY1ZyhXU'
)

export const NETWORKS = {
  devnet: {
    name: 'Solana Devnet',
    rpc: import.meta.env.VITE_HELIUS_DEVNET_RPC || clusterApiUrl('devnet')
  },
  mainnet: {
    name: 'Solana Mainnet',
    rpc: import.meta.env.VITE_HELIUS_MAINNET_RPC || clusterApiUrl('mainnet-beta')
  }
}

export let currentNetwork = 'devnet'

export function setNetwork(network) {
  if (!NETWORKS[network]) {
    throw new Error('Unsupported Solana network')
  }

  currentNetwork = network
  return getConnection()
}

export function getConnection() {
  return new Connection(
    NETWORKS[currentNetwork].rpc,
    'confirmed'
  )
}

export function getDevnetConnection() {
  return new Connection(
    NETWORKS.devnet.rpc,
    'confirmed'
  )
}
