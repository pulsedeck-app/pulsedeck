
import {
  collection,
  getDocs,
  query,
  orderBy,
  startAt,
  endAt,
  limit
} from 'firebase/firestore'

import { db } from './firebase.js'

const coinsRef = collection(db, 'coins')

async function searchField(field, term) {
  const coinQuery = query(
    coinsRef,
    orderBy(field),
    startAt(term),
    endAt(term + '\uf8ff'),
    limit(30)
  )

  const snapshot = await getDocs(coinQuery)

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }))
}

export async function searchCoins(searchTerm) {
  const term = searchTerm.trim().toLowerCase()

  if (!term) return []

  const [nameResults, symbolResults] = await Promise.all([
    searchField('nameLower', term),
    searchField('symbolLower', term)
  ])

  const combined = [...nameResults, ...symbolResults]

  return Array.from(
    new Map(combined.map(coin => [coin.id, coin])).values()
  )
}
