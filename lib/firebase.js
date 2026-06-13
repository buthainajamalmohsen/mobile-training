import { initializeApp, getApps, getApp } from 'firebase/app'
import { initializeAuth, getReactNativePersistence } from 'firebase/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'

const firebaseConfig = {
  apiKey: "AIzaSyD5evQSbwQ5_ZsJMbvW5wRCPCIVvIY96aY",
  authDomain: "mobile-training-with-tareq.firebaseapp.com",
  projectId: "mobile-training-with-tareq",
  storageBucket: "mobile-training-with-tareq.firebasestorage.app",
  messagingSenderId: "616408470833",
  appId: "1:616408470833:web:35d31b3d47728dfca2cc10",
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
})

export { app }
