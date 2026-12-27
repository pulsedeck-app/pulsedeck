import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'

import { db } from './firebase.js'

const coinsRef = collection(db, 'coins')

export async function createCoinRecord(coinData) {
  if (!coinData?.name?.trim() || !coinData?.symbol?.trim()) {
    throw new Error('Coin name and symbol are required')
  }

  const name = coinData.name.trim()
  const symbol = coinData.symbol.trim()

  const {
    imageData,
    xLink,
    telegramLink,
    website,
    ...otherCoinData
  } = coinData

  const optionalFields = {}

  if (typeof imageData === 'string' && imageData.trim()) {
    optionalFields.imageData = imageData.trim()
  }

  if (typeof xLink === 'string' && xLink.trim()) {
    optionalFields.xLink = xLink.trim()
  }

  if (typeof telegramLink === 'string' && telegramLink.trim()) {
    optionalFields.telegramLink = telegramLink.trim()
  }

  if (typeof website === 'string' && website.trim()) {
    optionalFields.website = website.trim()
  }

  return addDoc(coinsRef, {
    ...otherCoinData,
    ...optionalFields,
    name,
    symbol,
    nameLower: name.toLowerCase(),
    symbolLower: symbol.toLowerCase(),
    createdAt: serverTimestamp()
  })
}

export async function getCoin(coinId) {
  if (!coinId) throw new Error('Coin ID is required')

  const snapshot = await getDoc(doc(db, 'coins', coinId))

  return snapshot.exists()
    ? { id: snapshot.id, ...snapshot.data() }
    : null
}

export async function getLatestCoins(maxResults = 30) {
  const safeLimit = Math.min(Math.max(Number(maxResults) || 30, 1), 100)

  const coinQuery = query(
    coinsRef,
    orderBy('createdAt', 'desc'),
    limit(safeLimit)
  )

  const snapshot = await getDocs(coinQuery)

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }))
}

export function watchLatestCoins(callback, onError) {
  const coinQuery = query(
    coinsRef,
    orderBy('createdAt', 'desc'),
    limit(30)
  )

  return onSnapshot(
    coinQuery,
    snapshot => {
      callback(snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
      })))
    },
    onError
  )
}
