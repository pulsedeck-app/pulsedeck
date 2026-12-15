
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore'

import { db } from './firebase.js'

export async function createUserProfile(user) {
  if (!user?.uid) {
    throw new Error('A valid signed-in user is required')
  }

  const userRef = doc(db, 'users', user.uid)
  const existing = await getDoc(userRef)

  if (!existing.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email || '',
      walletAddress: null,
      username: '',
      bio: '',
      avatar: '',
      createdAt: serverTimestamp()
    })
  }

  return userRef
}

export async function getUserProfile(uid) {
  if (!uid) {
    throw new Error('User ID is required')
  }

  const userRef = doc(db, 'users', uid)
  const snapshot = await getDoc(userRef)

  return snapshot.exists() ? snapshot.data() : null
}
