import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Lead } from '../../types/lead.types'
import { formatDate } from '../../utils/formatDate'
import { Sheet } from '../ui/sheet'
import { Button } from '../ui/button'
import { LeadStatusBadge } from './LeadStatusBadge'
import { fetchLead } from '../../api/lead.api'

interface LeadDetailsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead: Lead | null
  canEdit: boolean
  onEdit: (lead: Lead) => void
}

export function LeadDetailsSheet({ open, onOpenChange, lead, canEdit, onEdit }: LeadDetailsSheetProps) {
  const { data: detailedLead, isLoading } = useQuery({
    queryKey: ['leads', 'detail', lead?.id],
    queryFn: () => fetchLead(lead?.id ?? ''),
    enabled: open && Boolean(lead?.id)
  })

  if (!lead) return null

  const currentLead = detailedLead ?? lead

  return (
    <Sheet open={open} onOpenChange={onOpenChange} title="Lead details">
      <div className="space-y-5">
        {isLoading ? <div className="text-sm text-slate-500 dark:text-slate-400">Loading lead details…</div> : null}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-2xl font-semibold">{currentLead.name}</div>
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{currentLead.email}</div>
          </div>
          <LeadStatusBadge status={currentLead.status} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoBlock label="Source" value={currentLead.source} />
          <InfoBlock label="Created" value={formatDate(currentLead.createdAt)} />
        </div>
        {canEdit ? <Button onClick={() => onEdit(currentLead)}>Edit</Button> : null}
      </div>
    </Sheet>
  )
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(148,163,184,0.06)] p-4">
      <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</div>
      <div className="mt-2 text-sm font-medium">{value}</div>
    </div>
  )
}
