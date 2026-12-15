
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'

import { db } from './firebase.js'

const calloutsRef = collection(db, 'callouts')

export async function createCallout(calloutData) {
  if (!calloutData?.userId || !calloutData?.coinId || !calloutData?.message?.trim()) {
    throw new Error('User, token and message are required')
  }

  return addDoc(calloutsRef, {
    userId: calloutData.userId,
    coinId: calloutData.coinId,
    message: calloutData.message.trim(),
    createdAt: serverTimestamp()
  })
}

export async function getLatestCallouts(maxResults = 30) {
  const safeLimit = Math.min(Math.max(Number(maxResults) || 30, 1), 100)

  const calloutQuery = query(
    calloutsRef,
    orderBy('createdAt', 'desc'),
    limit(safeLimit)
  )

  const snapshot = await getDocs(calloutQuery)

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }))
}

export function watchLatestCallouts(callback, onError) {
  const calloutQuery = query(
    calloutsRef,
    orderBy('createdAt', 'desc'),
    limit(30)
  )

  return onSnapshot(
    calloutQuery,
    snapshot => {
      callback(snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
      })))
    },
    onError
  )
}
