import { useEffect } from 'react'
import { useAuthContext } from '../context/AuthContext'
export function useAuth() {
  const ctx = useAuthContext()
  useEffect(() => { if (ctx.token && !ctx.user) ctx.loadMe() }, [])
  return ctx
}
