import React from 'react'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

export function DashboardHero({ onCreateLead }: { onCreateLead: () => void }) {
  return (
    <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 text-white shadow-soft">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.25),_transparent_30%)]" />
      <div className="relative p-8 lg:p-10">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">Smart lead operations</div>
          <h1 className="text-3xl font-semibold lg:text-5xl">Close more leads with a dashboard built for speed.</h1>
          <p className="max-w-xl text-sm text-white/85 lg:text-base">Track, filter, create, and manage your leads with a clean workflow that stays responsive on desktop and mobile.</p>
          <Button variant="secondary" onClick={onCreateLead}>Create lead</Button>
        </div>
      </div>
    </Card>
  )
}
