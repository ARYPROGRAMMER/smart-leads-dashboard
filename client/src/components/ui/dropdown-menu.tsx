import React, { useState } from 'react'

interface DropdownMenuProps {
  trigger: React.ReactNode
  children: React.ReactNode
}

export function DropdownMenu({ trigger, children }: DropdownMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative inline-block text-left">
      <button type="button" onClick={() => setOpen((value) => !value)}>{trigger}</button>
      {open ? (
        <>
          <button type="button" className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-30 mt-2 w-44 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-2 shadow-soft">
            <div onClick={() => setOpen(false)}>{children}</div>
          </div>
        </>
      ) : null}
    </div>
  )
}

export function DropdownItem({ children, onSelect, destructive }: { children: React.ReactNode; onSelect: () => void; destructive?: boolean }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-sm ${destructive ? 'text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-950/50' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
    >
      {children}
    </button>
  )
}
