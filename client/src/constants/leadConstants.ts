import { LeadSource, LeadStatus } from '../types/lead.types'

export const leadStatuses: LeadStatus[] = ['new', 'contacted', 'qualified', 'lost']
export const leadSources: LeadSource[] = ['website', 'instagram', 'referral']
export const leadSortOptions = ['latest', 'oldest'] as const
