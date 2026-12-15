
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  startAt,
  endAt
} from 'firebase/firestore'

import { db } from './firebase.js'

const coinsRef = collection(db, 'coins')

export async function searchCoins(searchTerm) {
  const term = searchTerm.trim().toLowerCase()

  if (!term) return []

  const coinQuery = query(
    coinsRef,
    orderBy('nameLower'),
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
