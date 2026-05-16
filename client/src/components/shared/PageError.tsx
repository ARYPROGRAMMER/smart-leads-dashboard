import React from 'react'
import { Button } from '../ui/button'

export function PageError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex min-h-[18rem] flex-col items-center justify-center rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-8 text-center">
      <div className="text-xl font-semibold">Something went wrong</div>
      <div className="mt-2 text-sm text-slate-500 dark:text-slate-400">{message}</div>
      <Button className="mt-6" onClick={onRetry}>Retry</Button>
    </div>
  )
}
