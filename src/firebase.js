
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDHeCDqq6YHZ_Hbzom_vI_H5-WN53aajPs",
  authDomain: "pulsedeck-62d16.firebaseapp.com",
  projectId: "pulsedeck-62d16",
  storageBucket: "pulsedeck-62d16.firebasestorage.app",
  messagingSenderId: "517530949949",
  appId: "1:517530949949:web:776304c8bbe8deb23b4d54"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)

export default app
