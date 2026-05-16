import axiosInstance from './axiosInstance'
import { ApiResponse } from '../types/api.types'
import { Lead, LeadDashboardStats, LeadFormValues, LeadListResponse, LeadSource, LeadStatus } from '../types/lead.types'
import { LeadFilters } from '../types/filter.types'

interface LeadDocument {
  _id: string
  name: string
  email: string
  status: LeadStatus
  source: LeadSource
  createdAt: string
  updatedAt?: string
}

interface LeadListPayload {
  leads: LeadDocument[]
  totalCount: number
  totalPages: number
  currentPage: number
}

function mapLead(document: LeadDocument): Lead {
  return {
    id: document._id,
    name: document.name,
    email: document.email,
    status: document.status,
    source: document.source,
    createdAt: document.createdAt,
    updatedAt: document.updatedAt
  }
}

export async function fetchLeads(filters: LeadFilters): Promise<LeadListResponse> {
  const response = await axiosInstance.get<ApiResponse<LeadListPayload>>('/leads', {
    params: {
      status: filters.status || undefined,
      source: filters.source || undefined,
      search: filters.search || undefined,
      sort: filters.sort,
      page: filters.page,
      limit: filters.limit
    }
  })

  if (!response.data.success) throw new Error(response.data.message)

  return {
    ...response.data.data,
    leads: response.data.data.leads.map(mapLead)
  }
}

export async function fetchLead(id: string): Promise<Lead> {
  const response = await axiosInstance.get<ApiResponse<LeadDocument>>(`/leads/${id}`)
  if (!response.data.success) throw new Error(response.data.message)
  return mapLead(response.data.data)
}

export async function createLead(payload: LeadFormValues): Promise<Lead> {
  const response = await axiosInstance.post<ApiResponse<LeadDocument>>('/leads', payload)
  if (!response.data.success) throw new Error(response.data.message)
  return mapLead(response.data.data)
}

export async function updateLead(id: string, payload: LeadFormValues): Promise<Lead> {
  const response = await axiosInstance.put<ApiResponse<LeadDocument>>(`/leads/${id}`, payload)
  if (!response.data.success) throw new Error(response.data.message)
  return mapLead(response.data.data)
}

export async function deleteLead(id: string): Promise<Lead> {
  const response = await axiosInstance.delete<ApiResponse<LeadDocument>>(`/leads/${id}`)
  if (!response.data.success) throw new Error(response.data.message)
  return mapLead(response.data.data)
}

export async function exportLeads(filters: LeadFilters): Promise<string> {
  const response = await axiosInstance.get<Blob>('/leads/export', {
    params: {
      status: filters.status || undefined,
      source: filters.source || undefined,
      search: filters.search || undefined,
      sort: filters.sort
    },
    responseType: 'blob'
  })

  return await response.data.text()
}

export async function fetchLeadStats(): Promise<LeadDashboardStats> {
  const response = await axiosInstance.get<ApiResponse<LeadDashboardStats>>('/leads/stats')
  if (!response.data.success) throw new Error(response.data.message)
  return response.data.data
}
