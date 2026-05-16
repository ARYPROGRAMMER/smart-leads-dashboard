import React from 'react'

export function LeadSourceChart({ website, instagram, referral }: { website: number; instagram: number; referral: number }) {
  const total = Math.max(website + instagram + referral, 1)
  return (
    <div className="space-y-3 rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-5 shadow-soft">
      <div className="text-lg font-semibold">Lead sources</div>
      {[
        ['Website', website],
        ['Instagram', instagram],
        ['Referral', referral]
      ].map(([label, count]) => (
        <div key={label} className="space-y-2">
          <div className="flex items-center justify-between text-sm"><span>{label}</span><span>{count as number}</span></div>
          <div className="h-2 rounded-full bg-[rgba(148,163,184,0.12)]"><div className="h-2 rounded-full bg-[rgb(var(--primary))]" style={{ width: `${((count as number) / total) * 100}%` }} /></div>
        </div>
      ))}
    </div>
  )
}
