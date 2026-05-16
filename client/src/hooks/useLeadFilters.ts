import { useMemo, useState } from 'react'
import { LeadFilters } from '../types/filter.types'
import { useDebounce } from './useDebounce'

const initialState: LeadFilters = {
  status: '',
  source: '',
  search: '',
  sort: 'latest',
  page: 1,
  limit: 10
}

export function useLeadFilters() {
  const [filters, setFilters] = useState<LeadFilters>(initialState)
  const debouncedSearch = useDebounce(filters.search, 400)

  const composedFilters = useMemo(() => ({ ...filters, search: debouncedSearch }), [filters, debouncedSearch])

  function setStatus(status: LeadFilters['status']) {
    setFilters((current) => ({ ...current, status, page: 1 }))
  }

  function setSource(source: LeadFilters['source']) {
    setFilters((current) => ({ ...current, source, page: 1 }))
  }

  function setSearch(search: string) {
    setFilters((current) => ({ ...current, search, page: 1 }))
  }

  function setSort(sort: LeadFilters['sort']) {
    setFilters((current) => ({ ...current, sort, page: 1 }))
  }

  function setPage(page: number) {
    setFilters((current) => ({ ...current, page }))
  }

  function resetFilters() {
    setFilters(initialState)
  }

  const hasFilters = composedFilters.status !== '' || composedFilters.source !== '' || composedFilters.search !== '' || composedFilters.sort !== 'latest'

  return {
    filters: composedFilters,
    rawFilters: filters,
    setStatus,
    setSource,
    setSearch,
    setSort,
    setPage,
    resetFilters,
    hasFilters
  }
}
