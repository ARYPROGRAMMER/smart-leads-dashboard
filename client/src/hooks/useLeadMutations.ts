import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createLead, deleteLead, updateLead } from '../api/lead.api'
import { LeadFormValues } from '../types/lead.types'
import { leadKeys } from '../lib/queryKeys'
import { useToast } from '../components/ui/toast'

export function useLeadMutations() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  const createMutation = useMutation({
    mutationFn: createLead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
      toast({ title: 'Lead created' })
    },
    onError: (error: Error) => toast({ title: 'Create failed', description: error.message, variant: 'destructive' })
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: LeadFormValues }) => updateLead(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
      toast({ title: 'Lead updated' })
    },
    onError: (error: Error) => toast({ title: 'Update failed', description: error.message, variant: 'destructive' })
  })

  const deleteMutation = useMutation({
    mutationFn: deleteLead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
      toast({ title: 'Lead deleted' })
    },
    onError: (error: Error) => toast({ title: 'Delete failed', description: error.message, variant: 'destructive' })
  })

  return {
    createLead: createMutation.mutateAsync,
    updateLead: updateMutation.mutateAsync,
    deleteLead: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending
  }
}
