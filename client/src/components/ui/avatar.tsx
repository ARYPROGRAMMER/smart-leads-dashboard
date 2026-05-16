import React from 'react'
import { cn } from '../../lib/utils'

export function Avatar({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[rgba(148,163,184,0.18)] text-sm font-semibold', className)}>{children}</div>
}
