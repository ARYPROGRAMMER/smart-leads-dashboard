import axios, { setAuthToken } from './axiosInstance'
type User = { id: string; name: string; email: string; role: string }
export async function register(payload: { name: string; email: string; password: string; role?: string }) {
  const res = await axios.post('/auth/register', payload)
  setAuthToken(res.data.data.token)
  return res.data.data
}
export async function login(payload: { email: string; password: string }) {
  const res = await axios.post('/auth/login', payload)
  setAuthToken(res.data.data.token)
  return res.data.data
}
export async function me() {
  const res = await axios.get('/auth/me')
  return res.data.data as User
}
