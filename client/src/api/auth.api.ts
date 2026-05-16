import axiosInstance from './axiosInstance'
import { ApiResponse } from '../types/api.types'
import { LoginInput, RegisterInput } from '../lib/zodSchemas'
import { User } from '../types/user.types'

interface AuthPayload {
  token: string
  user: User
}

export async function register(payload: RegisterInput): Promise<AuthPayload> {
  const response = await axiosInstance.post<ApiResponse<AuthPayload>>('/auth/register', payload)
  if (!response.data.success) throw new Error(response.data.message)
  return response.data.data
}

export async function login(payload: LoginInput): Promise<AuthPayload> {
  const response = await axiosInstance.post<ApiResponse<AuthPayload>>('/auth/login', payload)
  if (!response.data.success) throw new Error(response.data.message)
  return response.data.data
}

export async function me(): Promise<User> {
  const response = await axiosInstance.get<ApiResponse<User>>('/auth/me')
  if (!response.data.success) throw new Error(response.data.message)
  return response.data.data
}
