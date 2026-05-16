import Lead from '../models/Lead'
import { buildLeadQuery, LeadQueryParams } from '../utils/buildLeadQuery'
export async function getLeads(params: LeadQueryParams & { page?: number; limit?: number }) {
  const page = Math.max(1, params.page ?? 1)
  const limit = Math.max(1, params.limit ?? 10)
  const { query, sort } = buildLeadQuery(params)
  const skip = (page - 1) * limit
  const [leads, totalCount] = await Promise.all([
    Lead.find(query).sort(sort as any).skip(skip).limit(limit).lean(),
    Lead.countDocuments(query)
  ])
  const totalPages = Math.max(1, Math.ceil(totalCount / limit))
  return { leads, totalCount, totalPages, currentPage: page }
}
