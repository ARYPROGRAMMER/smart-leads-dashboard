import React from 'react'
import { Skeleton } from '../ui/skeleton'

export function SkeletonTable({ rows = 6 }: { rows?: number }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-4">
      <div className="grid grid-cols-5 gap-4 pb-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
        <div>Name</div>
        <div>Email</div>
        <div>Status</div>
        <div>Source</div>
        <div>Created</div>
      </div>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="grid grid-cols-5 gap-4">
            <Skeleton className="h-5" />
            <Skeleton className="h-5" />
            <Skeleton className="h-5" />
            <Skeleton className="h-5" />
            <Skeleton className="h-5" />
          </div>
        ))}
      </div>
    </div>
  )
}
