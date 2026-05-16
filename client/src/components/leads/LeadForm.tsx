import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, LeadInput } from '../../lib/zodSchemas'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Select } from '../ui/select'
import { Sheet } from '../ui/sheet'
import { leadSources, leadStatuses } from '../../constants/leadConstants'
import { Lead } from '../../types/lead.types'
import { useLeadMutations } from '../../hooks/useLeadMutations'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'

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
      <Form {...form}>
        <form className="space-y-5" onSubmit={form.handleSubmit(handleSubmit)}>
          <FormField
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Lead name" />
                </FormControl>
                <FormMessage message={form.formState.errors.name?.message} />
              </FormItem>
            )}
          />
          <FormField
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Lead email" />
                </FormControl>
                <FormMessage message={form.formState.errors.email?.message} />
              </FormItem>
            )}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <FormControl>
                    <Select {...field}>
                      {leadStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </Select>
                  </FormControl>
                  <FormMessage message={form.formState.errors.status?.message} />
                </FormItem>
              )}
            />
            <FormField
              name="source"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source</FormLabel>
                  <FormControl>
                    <Select {...field}>
                      {leadSources.map((source) => <option key={source} value={source}>{source}</option>)}
                    </Select>
                  </FormControl>
                  <FormMessage message={form.formState.errors.source?.message} />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isCreating || isUpdating}>{isCreating || isUpdating ? 'Saving…' : 'Save lead'}</Button>
        </form>
      </Form>
    </Sheet>
  )
}
