import React from 'react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Button } from '../ui/button'
import { Avatar } from '../ui/avatar'
import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '../../hooks/useAuth'
import { Sheet } from '../ui/sheet'

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'block rounded-2xl bg-[rgb(var(--primary))] px-4 py-3 text-sm font-medium text-[rgb(var(--primary-foreground))]'
    : 'block rounded-2xl px-4 py-3 text-sm font-medium hover:bg-[rgba(148,163,184,0.12)]'

export function TopBar() {
  const { user, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="flex items-center justify-between gap-4 border-b border-[rgb(var(--border))] px-4 py-4 lg:px-8">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(true)}>☰</Button>
        <div>
        <div className="text-xl font-semibold">Smart Leads Dashboard</div>
        <div className="text-sm text-slate-500 dark:text-slate-400">Manage leads with speed and clarity</div>
      </div>
      </div>
      <div className="flex items-center gap-3">
        {user ? (
          <div className="hidden items-center gap-3 sm:flex">
            <Avatar>{user.name.slice(0, 1).toUpperCase()}</Avatar>
            <div>
              <div className="text-sm font-semibold">{user.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{user.role}</div>
            </div>
          </div>
        ) : null}
        <ThemeToggle />
        {user ? <Button variant="outline" onClick={logout}>Logout</Button> : null}
      </div>
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen} title="Navigate">
        <div className="space-y-3">
          <NavLink to="/dashboard" className={linkClassName} onClick={() => setIsMenuOpen(false)}>Dashboard</NavLink>
          <NavLink to="/leads" className={linkClassName} onClick={() => setIsMenuOpen(false)}>Leads</NavLink>
        </div>
      </Sheet>
    </header>
  )
}
