import React from 'react'
import { Dialog } from '../ui/dialog'
import { Lead } from '../../types/lead.types'

interface DeleteLeadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead: Lead | null
  onDelete: () => Promise<void>
}

export function DeleteLeadDialog({ open, onOpenChange, lead, onDelete }: DeleteLeadDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={lead ? `Delete ${lead.name}?` : 'Delete lead?'}
      description="This action cannot be undone."
      destructive
      confirmLabel="Delete"
      onConfirm={onDelete}
    />
  )
}
