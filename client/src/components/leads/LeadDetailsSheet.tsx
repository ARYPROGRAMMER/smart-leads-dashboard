import React from 'react'
import { Lead } from '../../types/lead.types'
import { formatDate } from '../../utils/formatDate'
import { Sheet } from '../ui/sheet'
import { Button } from '../ui/button'
import { LeadStatusBadge } from './LeadStatusBadge'

interface LeadDetailsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead: Lead | null
  canEdit: boolean
  onEdit: (lead: Lead) => void
}

export function LeadDetailsSheet({ open, onOpenChange, lead, canEdit, onEdit }: LeadDetailsSheetProps) {
  if (!lead) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange} title="Lead details">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-2xl font-semibold">{lead.name}</div>
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{lead.email}</div>
          </div>
          <LeadStatusBadge status={lead.status} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoBlock label="Source" value={lead.source} />
          <InfoBlock label="Created" value={formatDate(lead.createdAt)} />
        </div>
        {canEdit ? <Button onClick={() => onEdit(lead)}>Edit</Button> : null}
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
