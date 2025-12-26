import React, { createContext, useContext, useEffect, useState } from 'react'
import { api, setTokens, clearTokens, DEMO_MODE } from '../api/client'

type User = any

type AuthContextValue = {
  user: User | null
  login: (payload: { email: string; password: string }) => Promise<void>
  signup: (payload: { username: string; email: string; password: string }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const uid = localStorage.getItem('userId')
    if (DEMO_MODE) {
      // populate demo user for local demo mode
      const demo = { id: 1, name: 'Demo User', email: 'demo@example.com' }
      localStorage.setItem('userId', String(demo.id))
      setUser(demo)
      return
    }
    if (uid) {
      // attempt to fetch fresh user profile
      api.getUser(Number(uid)).then((u) => setUser(u)).catch(() => setUser(null))
    }
  }, [])

  async function login(payload: { email: string; password: string }) {
    const data = await api.login(payload)
    if (data?.user) {
      localStorage.setItem('userId', String(data.user?.id ?? ''))
      setUser(data.user)
    }
  }

  async function signup(payload: { username: string; email: string; password: string }) {
    const data = await api.signup(payload)
    if (data?.user) {
      localStorage.setItem('userId', String(data.user?.id ?? ''))
      setUser(data.user)
    }
  }

  async function logout() {
    const refreshToken = localStorage.getItem('refreshToken')
    try {
      if (refreshToken) await api.logout({ refreshToken })
    } catch (e) {
      // ignore server errors on logout
    }
    clearTokens()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export default AuthContext
