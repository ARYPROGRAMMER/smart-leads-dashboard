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
