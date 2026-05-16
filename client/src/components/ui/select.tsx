import React from 'react'
import { cn } from '../../lib/utils'

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn('h-10 w-full rounded-xl border border-[rgb(var(--border))] bg-transparent px-3 text-sm outline-none transition focus:border-[rgb(var(--primary))]', className)} {...props}>
      {children}
    </select>
  )
}
