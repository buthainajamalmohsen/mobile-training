// Firebase initialization for MoviePicker
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: "AIzaSyD5evQSbwQ5_ZsJMbvW5wRCPCIVvIY96aY",
  authDomain: "mobile-training-with-tareq.firebaseapp.com",
  projectId: "mobile-training-with-tareq",
  storageBucket: "mobile-training-with-tareq.firebasestorage.app",
  messagingSenderId: "616408470833",
  appId: "1:616408470833:web:35d31b3d47728dfca2cc10",
  measurementId: "G-Y7LB3MD7T4"
}

// Initialize Firebase app (idempotent)
let app
if (!getApps().length) {
  app = initializeApp(firebaseConfig)
} else {
  app = getApp()
}

// Detect browser (web) runtime for analytics
const isBrowser = typeof window !== 'undefined' && typeof window.document !== 'undefined'

let auth = null
let db = null
let storage = null
let analytics = null

try {
  auth = getAuth(app)
  db = getFirestore(app)
  storage = getStorage(app)
  if (isBrowser) {
    try {
      analytics = getAnalytics(app)
    } catch (e) {
      // analytics may fail if environment not supported
    }
  }
} catch (e) {
  // initialization error
}

export { app, auth, db, storage, analytics }