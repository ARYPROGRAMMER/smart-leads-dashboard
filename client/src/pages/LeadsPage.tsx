import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchLeads } from '../api/lead.api'
import LeadTable from '../components/leads/LeadTable'
import { useAuth } from '../hooks/useAuth'
export default function LeadsPage() {
  const auth = useAuth()
  const { data, isLoading } = useQuery<{ leads: any[] }>(
    { queryKey: ['leads', {}], queryFn: () => fetchLeads({ page: 1, limit: 10 }) }
  )
  if (isLoading) return <div>Loading...</div>
  const leads = data?.leads ?? []
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Leads</h2>
        <div>
          {auth.user ? <span>{auth.user.name} ({auth.user.role})</span> : null}
        </div>
      </div>
      <LeadTable leads={leads} />
    </div>
  )
}
