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

export async function createLead(data: { name: string; email: string; status: any; source: any; createdBy: string }) {
  const lead = await Lead.create({
    name: data.name,
    email: data.email,
    status: data.status,
    source: data.source,
    createdBy: data.createdBy
  })
  return lead
}

export async function updateLead(id: string, updates: Partial<{ name: string; email: string; status: any; source: any }>) {
  const lead = await Lead.findByIdAndUpdate(id, updates, { new: true, runValidators: true })
  return lead
}

export async function deleteLead(id: string) {
  const lead = await Lead.findByIdAndDelete(id)
  return lead
}

export async function exportLeads(params: LeadQueryParams) {
  const { query, sort } = buildLeadQuery(params)
  const leads = await Lead.find(query).sort(sort as any).lean()
  return leads
}
