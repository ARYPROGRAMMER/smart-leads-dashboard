import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api'

const axiosInstance = axios.create({ baseURL })

export function setAuthToken(token: string | null) {
  if (token) {
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`
    return
  }

  delete axiosInstance.defaults.headers.common.Authorization
}

export default axiosInstance
