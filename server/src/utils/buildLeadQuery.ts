import { FilterQuery } from 'mongoose'
import { ILead, LeadSource, LeadStatus } from '../types/lead.types'
export interface LeadQueryParams {
  status?: LeadStatus
  source?: LeadSource
  search?: string
  sort?: 'latest' | 'oldest'
}
export function buildLeadQuery(params: LeadQueryParams): { query: FilterQuery<ILead>; sort: { [key: string]: 1 | -1 } } {
  const query: FilterQuery<ILead> = {}
  if (params.status) query.status = params.status
  if (params.source) query.source = params.source
  if (params.search) {
    const regex = new RegExp(params.search, 'i')
    query.$or = [{ name: regex }, { email: regex }]
  }
  const sort: { [key: string]: 1 | -1 } = { createdAt: params.sort === 'oldest' ? 1 : -1 }
  return { query, sort }
}
