import React, { createContext, useContext, useState, useEffect } from 'react'
import * as authApi from '../api/auth.api'
import { setAuthToken } from '../api/axiosInstance'
type AuthState = { user: any | null; token: string | null }
const AuthContext = createContext<any>(null)
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, token: null })
  useEffect(() => {
    if (state.token) setAuthToken(state.token)
  }, [state.token])
  async function login(values: { email: string; password: string }) {
    const data = await authApi.login(values)
    setState({ user: data.user, token: data.token })
    return data
  }
  async function register(values: { name: string; email: string; password: string }) {
    const data = await authApi.register(values)
    setState({ user: data.user, token: data.token })
    return data
  }
  async function loadMe() {
    try {
      const user = await authApi.me()
      setState((s) => ({ ...s, user }))
      return user
    } catch {
      setState({ user: null, token: null })
      return null
    }
  }
  function logout() {
    setState({ user: null, token: null })
    setAuthToken(null)
  }
  return <AuthContext.Provider value={{ ...state, login, register, logout, loadMe }}>{children}</AuthContext.Provider>
}
export function useAuthContext() {
  return useContext(AuthContext)
}
