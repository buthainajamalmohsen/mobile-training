import { createContext, useContext, useState } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../lib/firebase'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)

  async function register(email, password) {
    const res = await createUserWithEmailAndPassword(auth, email, password)
    setUser(res.user)
  }

  async function login(email, password) {
    const res = await signInWithEmailAndPassword(auth, email, password)
    setUser(res.user)
  }

  return (
    <UserContext.Provider value={{ user, register, login }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUser must be used inside UserProvider')
  return context
}
