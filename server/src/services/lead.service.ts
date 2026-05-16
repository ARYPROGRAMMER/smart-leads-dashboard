import Lead from '../models/Lead'
import { buildLeadQuery, LeadQueryParams } from '../utils/buildLeadQuery'
import { LeadSource, LeadStatus } from '../types/lead.types'

interface RecentLeadItem {
  _id: string
  name: string
  email: string
  status: LeadStatus
  source: LeadSource
  createdAt: Date
}

export interface DashboardStats {
  totalLeads: number
  newLeads: number
  qualifiedLeads: number
  contactedLeads: number
  lostLeads: number
  websiteLeads: number
  instagramLeads: number
  referralLeads: number
  recentLeads: Array<{
    id: string
    name: string
    email: string
    status: LeadStatus
    source: LeadSource
    createdAt: string
  }>
}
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

export async function getLeadById(id: string) {
  const lead = await Lead.findById(id).lean()
  return lead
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

export async function getDashboardStats(): Promise<DashboardStats> {
  const [
    totalLeads,
    newLeads,
    qualifiedLeads,
    contactedLeads,
    lostLeads,
    websiteLeads,
    instagramLeads,
    referralLeads,
    recentLeads
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: 'new' }),
    Lead.countDocuments({ status: 'qualified' }),
    Lead.countDocuments({ status: 'contacted' }),
    Lead.countDocuments({ status: 'lost' }),
    Lead.countDocuments({ source: 'website' }),
    Lead.countDocuments({ source: 'instagram' }),
    Lead.countDocuments({ source: 'referral' }),
    Lead.find().sort({ createdAt: -1 }).limit(5).lean<RecentLeadItem[]>()
  ])

  return {
    totalLeads,
    newLeads,
    qualifiedLeads,
    contactedLeads,
    lostLeads,
    websiteLeads,
    instagramLeads,
    referralLeads,
    recentLeads: recentLeads.map((lead) => ({
      id: lead._id.toString(),
      name: lead.name,
      email: lead.email,
      status: lead.status,
      source: lead.source,
      createdAt: lead.createdAt.toISOString()
    }))
  }
}
