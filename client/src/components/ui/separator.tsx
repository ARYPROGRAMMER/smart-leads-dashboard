import React from 'react'

export function Separator({ className }: { className?: string }) {
  return <div className={className ?? 'h-px w-full bg-[rgb(var(--border))]'} />
}
