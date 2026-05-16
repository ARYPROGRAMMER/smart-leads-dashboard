import axios from 'axios'
const baseURL = (import.meta as any).env?.VITE_API_BASE_URL ?? '/api'
const instance = axios.create({ baseURL })
export function setAuthToken(token: string | null) {
  if (token) instance.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete instance.defaults.headers.common['Authorization']
}
export default instance
