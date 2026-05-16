import React from 'react'

export function BackgroundBeams({ children }: { children: React.ReactNode }) {
  return <div className="relative overflow-hidden">{children}<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.14),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.12),_transparent_40%)]" /></div>
}
