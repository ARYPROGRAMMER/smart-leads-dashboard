import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, LeadInput } from '../../lib/zodSchemas'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select } from '../ui/select'
import { Sheet } from '../ui/sheet'
import { leadSources, leadStatuses } from '../../constants/leadConstants'
import { Lead } from '../../types/lead.types'
import { useLeadMutations } from '../../hooks/useLeadMutations'

interface LeadFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: Lead | null
}

export function LeadForm({ open, onOpenChange, lead }: LeadFormProps) {
  const { createLead, updateLead, isCreating, isUpdating } = useLeadMutations()
  const form = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      email: '',
      status: 'new',
      source: 'website'
    }
  })

  useEffect(() => {
    if (!lead) {
      form.reset({ name: '', email: '', status: 'new', source: 'website' })
      return
    }
    form.reset({
      name: lead.name,
      email: lead.email,
      status: lead.status,
      source: lead.source
    })
  }, [lead, form])

  async function handleSubmit(values: LeadInput) {
    if (lead) {
      await updateLead({ id: lead.id, values })
    } else {
      await createLead(values)
    }
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange} title={lead ? 'Edit lead' : 'Create lead'}>
      <form className="space-y-5" onSubmit={form.handleSubmit(handleSubmit)}>
        <div className="space-y-2">
          <Label>Name</Label>
          <Input {...form.register('name')} placeholder="Lead name" />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input {...form.register('email')} placeholder="Lead email" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select {...form.register('status')}>
              {leadStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Source</Label>
            <Select {...form.register('source')}>
              {leadSources.map((source) => <option key={source} value={source}>{source}</option>)}
            </Select>
          </div>
        </div>
        <Button type="submit" disabled={isCreating || isUpdating}>{isCreating || isUpdating ? 'Saving…' : 'Save lead'}</Button>
      </form>
    </Sheet>
  )
}
