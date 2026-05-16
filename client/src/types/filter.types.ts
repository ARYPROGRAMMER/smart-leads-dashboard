import { LeadSource, LeadStatus } from './lead.types'

export interface LeadFilters {
  status: LeadStatus | ''
  source: LeadSource | ''
  search: string
  sort: 'latest' | 'oldest'
  page: number
  limit: number
}
