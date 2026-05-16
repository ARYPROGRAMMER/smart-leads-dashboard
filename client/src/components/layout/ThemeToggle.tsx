import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button'

function applyTheme(theme: 'light' | 'dark') {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('theme') as 'light' | 'dark' | null
    const initialTheme = storedTheme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    setTheme(initialTheme)
    applyTheme(initialTheme)
  }, [])

  function toggleTheme() {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'
      window.localStorage.setItem('theme', nextTheme)
      applyTheme(nextTheme)
      return nextTheme
    })
  }

  return <Button variant="outline" size="icon" onClick={toggleTheme}>{theme === 'dark' ? '☀' : '☾'}</Button>
}
