import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import LeadsPage from './pages/LeadsPage'
import { useAuthContext } from './context/AuthContext'
function Protected({ children }: { children: JSX.Element }) {
  const ctx = useAuthContext()
  if (!ctx?.token) return <Navigate to="/login" replace />
  return children
}
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/leads" element={<Protected><LeadsPage /></Protected>} />
      <Route path="/" element={<Navigate to="/leads" replace />} />
    </Routes>
  )
}
