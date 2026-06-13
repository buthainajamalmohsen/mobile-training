// Firebase initialization for MoviePicker
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyD5evQSbwQ5_ZsJMbvW5wRCPCIVvIY96aY",
  authDomain: "mobile-training-with-tareq.firebaseapp.com",
  projectId: "mobile-training-with-tareq",
  storageBucket: "mobile-training-with-tareq.firebasestorage.app",
  messagingSenderId: "616408470833",
  appId: "1:616408470833:web:35d31b3d47728dfca2cc10",
  measurementId: "G-Y7LB3MD7T4"
}

// Initialize Firebase app
let app
try {
  app = initializeApp(firebaseConfig)
  // On web, you may enable analytics if desired. Skip on native.
} catch (e) {
  // app already initialized or error
  // console.warn('Firebase init error', e)
}

// Initialize services (guarded for non-web environments)
let auth
let db
let storage

if (typeof window !== 'undefined') {
  try {
    auth = getAuth(app)
    db = getFirestore(app)
    storage = getStorage(app)
  } catch (e) {
    // console.warn('Firebase services error', e)
  }
}

export { app, auth, db, storage }
