import React from 'react'

export function MagicCard({ children }: { children: React.ReactNode }) {
  return <div className="rounded-3xl border border-[rgba(59,130,246,0.3)] bg-[rgba(59,130,246,0.06)] p-4 shadow-soft">{children}</div>
}
