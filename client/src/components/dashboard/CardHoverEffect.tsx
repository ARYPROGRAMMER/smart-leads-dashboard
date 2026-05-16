import React from 'react'

export function CardHoverEffect({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 lg:grid-cols-3">{children}</div>
}
