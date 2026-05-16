import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema } from '../lib/zodSchemas'
import { useAuth } from '../hooks/useAuth'
export default function RegisterPage() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit } = useForm({ resolver: zodResolver(registerSchema) })
  async function onSubmit(values: any) {
    await registerUser(values)
    navigate('/leads')
  }
  return (
    <div style={{ padding: 20 }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input placeholder="Name" {...register('name')} />
        </div>
        <div>
          <input placeholder="Email" {...register('email')} />
        </div>
        <div>
          <input placeholder="Password" type="password" {...register('password')} />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}
