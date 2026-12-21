import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore'

import { db } from './firebase.js'

export async function createUserProfile(user, referredBy) {
  if (!user?.uid) {
    throw new Error('A valid signed-in user is required')
  }

  const userRef = doc(db, 'users', user.uid)
  const existing = await getDoc(userRef)

  if (!existing.exists()) {
    const profileData = {
      uid: user.uid,
      email: user.email || '',
      walletAddress: null,
      username: '',
      bio: '',
      avatar: '',
      createdAt: serverTimestamp()
    }

    const validReferral =
      typeof referredBy === 'string' &&
      /^[A-Za-z0-9_-]{1,128}$/.test(referredBy) &&
      referredBy !== user.uid

    if (validReferral) {
      try {
        await setDoc(userRef, {
          ...profileData,
          referredBy
        })
      } catch {
        await setDoc(userRef, profileData)
      }
    } else {
      await setDoc(userRef, profileData)
    }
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
