import React from 'react'

export function AuroraBackground({ children }: { children: React.ReactNode }) {
  return <div className="relative overflow-hidden bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(14,165,233,0.08),transparent)]">{children}</div>
}
