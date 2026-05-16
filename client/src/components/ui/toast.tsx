import React, { createContext, useContext, useMemo, useState } from 'react'

type ToastVariant = 'default' | 'destructive'

interface ToastMessage {
  id: string
  title: string
  description?: string
  variant: ToastVariant
}

interface ToastInput {
  title: string
  description?: string
  variant?: ToastVariant
}

interface ToastContextValue {
  toast: (input: ToastInput) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ToastMessage[]>([])

  function toast(input: ToastInput) {
    const id = window.crypto.randomUUID()
    const message: ToastMessage = { id, title: input.title, description: input.description, variant: input.variant ?? 'default' }
    setMessages((current) => [...current, message])
    window.setTimeout(() => {
      setMessages((current) => current.filter((toastMessage) => toastMessage.id !== id))
    }, 3000)
  }

  const value = useMemo(() => ({ toast }), [])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`rounded-2xl border p-4 shadow-soft backdrop-blur ${message.variant === 'destructive' ? 'border-rose-300/60 bg-rose-50 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/80 dark:text-rose-50' : 'border-[rgb(var(--border))] bg-[rgb(var(--card))] text-[rgb(var(--card-foreground))]'}`}
          >
            <div className="text-sm font-semibold">{message.title}</div>
            {message.description ? <div className="mt-1 text-sm opacity-80">{message.description}</div> : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
