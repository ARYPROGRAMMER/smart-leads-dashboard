import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from '../lib/zodSchemas'
import { useAuth } from '../hooks/useAuth'
export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit } = useForm({ resolver: zodResolver(loginSchema) })
  async function onSubmit(values: any) {
    await login(values)
    navigate('/leads')
  }
  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input placeholder="Email" {...register('email')} />
        </div>
        <div>
          <input placeholder="Password" type="password" {...register('password')} />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
