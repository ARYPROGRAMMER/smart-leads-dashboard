export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'lost'
export type LeadSource = 'website' | 'instagram' | 'referral'

export interface Lead {
  id: string
  name: string
  email: string
  status: LeadStatus
  source: LeadSource
  createdAt: string
  updatedAt?: string
}

export interface LeadListResponse {
  leads: Lead[]
  totalCount: number
  totalPages: number
  currentPage: number
}

export interface LeadFormValues {
  name: string
  email: string
  status: LeadStatus
  source: LeadSource
}
