import { useQuery } from '@tanstack/react-query'
import { fetchLeads } from '../api/lead.api'
import { LeadFilters } from '../types/filter.types'
import { leadKeys } from '../lib/queryKeys'

export function useLeads(filters: LeadFilters) {
  const query = useQuery({
    queryKey: leadKeys.list(filters),
    queryFn: () => fetchLeads(filters)
  })

  return {
    leads: query.data?.leads ?? [],
    totalCount: query.data?.totalCount ?? 0,
    totalPages: query.data?.totalPages ?? 1,
    currentPage: query.data?.currentPage ?? filters.page,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error
  }
}
