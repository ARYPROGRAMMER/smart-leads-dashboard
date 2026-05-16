import React, { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { fetchLeads } from '../api/lead.api'
import { useAuth } from '../hooks/useAuth'
import { DashboardHero } from '../components/dashboard/DashboardHero'
import { BlurFade } from '../components/dashboard/BlurFade'
import { CardHoverEffect } from '../components/dashboard/CardHoverEffect'
import { StatCard } from '../components/dashboard/StatCard'
import { LeadSourceChart } from '../components/dashboard/LeadSourceChart'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { formatDate } from '../utils/formatDate'
import { Button } from '../components/ui/button'
import { Lead } from '../types/lead.types'
import { LeadFilters } from '../types/filter.types'

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [filters] = useState<LeadFilters>({ status: '', source: '', search: '', sort: 'latest', page: 1, limit: 1000 })
  const { data, isLoading } = useQuery({ queryKey: ['dashboard', 'leads'], queryFn: () => fetchLeads(filters) })
  const leads = data?.leads ?? []

  const stats = useMemo(() => {
    const totalLeads = leads.length
    const newLeads = leads.filter((lead) => lead.status === 'new').length
    const qualifiedLeads = leads.filter((lead) => lead.status === 'qualified').length
    const website = leads.filter((lead) => lead.source === 'website').length
    const instagram = leads.filter((lead) => lead.source === 'instagram').length
    const referral = leads.filter((lead) => lead.source === 'referral').length
    const recentLeads = [...leads].sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()).slice(0, 5)
    return { totalLeads, newLeads, qualifiedLeads, website, instagram, referral, recentLeads }
  }, [leads])

  return (
    <BlurFade>
      <div className="space-y-8">
        <DashboardHero onCreateLead={() => navigate('/leads')} />
        <CardHoverEffect>
          <StatCard title="Total leads" value={stats.totalLeads} description="Current records in the system" />
          <StatCard title="New leads" value={stats.newLeads} description="Leads waiting for first contact" />
          <StatCard title="Qualified leads" value={stats.qualifiedLeads} description="Leads ready for next action" />
        </CardHoverEffect>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <LeadSourceChart website={stats.website} instagram={stats.instagram} referral={stats.referral} />
          <Card>
            <CardHeader>
              <CardTitle>Recent leads</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-sm text-slate-500 dark:text-slate-400">Loading recent leads…</div>
              ) : (
                <div className="space-y-3">
                  {stats.recentLeads.map((lead) => <RecentLeadRow key={lead.id} lead={lead} />)}
                  {stats.recentLeads.length === 0 ? <div className="text-sm text-slate-500 dark:text-slate-400">No leads yet</div> : null}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-lg font-semibold">Welcome back{user ? `, ${user.name}` : ''}</div>
              <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">Last synced {stats.recentLeads[0] ? formatDate(stats.recentLeads[0].createdAt) : 'n/a'}</div>
            </div>
            <Button onClick={() => navigate('/leads')}>Open leads</Button>
          </div>
        </div>
      </div>
    </BlurFade>
  )
}

function RecentLeadRow({ lead }: { lead: Lead }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[rgb(var(--border))] px-4 py-3">
      <div>
        <div className="font-medium">{lead.name}</div>
        <div className="text-sm text-slate-500 dark:text-slate-400">{lead.email}</div>
      </div>
      <div className="text-sm text-slate-500 dark:text-slate-400">{formatDate(lead.createdAt)}</div>
    </div>
  )
}
