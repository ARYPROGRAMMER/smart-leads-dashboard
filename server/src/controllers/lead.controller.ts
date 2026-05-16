import { Request, Response, NextFunction } from 'express'
import * as leadService from '../services/lead.service'
import { z } from 'zod'
const listSchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'lost']).optional(),
  source: z.enum(['website', 'instagram', 'referral']).optional(),
  search: z.string().optional(),
  sort: z.enum(['latest', 'oldest']).optional(),
  page: z.string().optional(),
  limit: z.string().optional()
})
export async function listLeads(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = listSchema.parse(req.query)
    const page = parsed.page ? parseInt(parsed.page, 10) : undefined
    const limit = parsed.limit ? parseInt(parsed.limit, 10) : undefined
    const result = await leadService.getLeads({ status: parsed.status as any, source: parsed.source as any, search: parsed.search, sort: parsed.sort as any, page, limit })
    return res.json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
}

export async function dashboardStats(req: Request, res: Response, next: NextFunction) {
  try {
    const stats = await leadService.getDashboardStats()
    return res.json({ success: true, data: stats })
  } catch (error) {
    next(error)
  }
}

export async function getLead(req: Request, res: Response, next: NextFunction) {
  try {
    const params = idParam.parse(req.params)
    const lead = await leadService.getLeadById(params.id)
    if (!lead) return res.status(404).json({ success: false, message: 'Not found' })
    return res.json({ success: true, data: lead })
  } catch (error) {
    next(error)
  }
}

const createSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  status: z.enum(['new', 'contacted', 'qualified', 'lost']).optional(),
  source: z.enum(['website', 'instagram', 'referral'])
})
export async function createLead(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createSchema.parse(req.body)
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' })
    const created = await (await import('../services/lead.service')).createLead({
      name: parsed.name,
      email: parsed.email,
      status: parsed.status ?? 'new',
      source: parsed.source,
      createdBy: req.user._id.toString()
    })
    return res.status(201).json({ success: true, data: created })
  } catch (error) {
    next(error)
  }
}

const idParam = z.object({ id: z.string().min(1) })
export async function updateLead(req: Request, res: Response, next: NextFunction) {
  try {
    const params = idParam.parse(req.params)
    const parsed = createSchema.partial().parse(req.body)
    const updated = await (await import('../services/lead.service')).updateLead(params.id, parsed as any)
    if (!updated) return res.status(404).json({ success: false, message: 'Not found' })
    return res.json({ success: true, data: updated })
  } catch (error) {
    next(error)
  }
}

export async function deleteLead(req: Request, res: Response, next: NextFunction) {
  try {
    const params = idParam.parse(req.params)
    const deleted = await (await import('../services/lead.service')).deleteLead(params.id)
    if (!deleted) return res.status(404).json({ success: false, message: 'Not found' })
    return res.json({ success: true, data: deleted })
  } catch (error) {
    next(error)
  }
}

export async function exportLeads(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = listSchema.parse(req.query)
    const leads = await (await import('../services/lead.service')).exportLeads({ status: parsed.status as any, source: parsed.source as any, search: parsed.search, sort: parsed.sort as any })
    const { exportToCsv } = await import('../utils/exportToCsv')
    const csv = exportToCsv(leads)
    res.setHeader('Content-Type', 'text/csv')
    res.setHeader('Content-Disposition', 'attachment; filename="leads-export.csv"')
    return res.send(csv)
  } catch (error) {
    next(error)
  }
}
