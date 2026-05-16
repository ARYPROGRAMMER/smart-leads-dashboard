export type UserRole = 'admin' | 'sales'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt?: string
}
