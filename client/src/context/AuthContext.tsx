import React, { createContext, useContext, useMemo, useState } from 'react'
import * as authApi from '../api/auth.api'
import { setAuthToken } from '../api/axiosInstance'
import { User } from '../types/user.types'

interface AuthContextValue {
  user: User | null
  token: string | null
  login: (values: { email: string; password: string }) => Promise<void>
  register: (values: { name: string; email: string; password: string }) => Promise<void>
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)

  async function login(values: { email: string; password: string }) {
    const data = await authApi.login(values)
    setUser(data.user)
    setToken(data.token)
    setAuthToken(data.token)
  }

  async function register(values: { name: string; email: string; password: string }) {
    const data = await authApi.register(values)
    setUser(data.user)
    setToken(data.token)
    setAuthToken(data.token)
  }

  async function refreshUser() {
    if (!token) return
    const currentUser = await authApi.me()
    setUser(currentUser)
  }

  function logout() {
    setUser(null)
    setToken(null)
    setAuthToken(null)
  }

  const value = useMemo(() => ({ user, token, login, register, logout, refreshUser }), [user, token])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }
  return context
}
