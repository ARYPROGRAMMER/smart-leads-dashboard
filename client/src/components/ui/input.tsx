import React from 'react'
import { cn } from '../../lib/utils'

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn('h-10 w-full rounded-xl border border-[rgb(var(--border))] bg-transparent px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[rgb(var(--primary))]', className)} {...props} />
}
