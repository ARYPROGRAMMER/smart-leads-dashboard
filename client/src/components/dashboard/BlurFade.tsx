import React from 'react'

export function BlurFade({ children }: { children: React.ReactNode }) {
  return <div className="animate-fadeIn">{children}</div>
}
