import express from 'express'
import * as leadController from '../controllers/lead.controller'
import { authenticate } from '../middleware/authenticate'
import { authorize } from '../middleware/authorize'
import { validateRequest } from '../middleware/validateRequest'
const router = express.Router()
router.get('/stats', authenticate, leadController.dashboardStats)
router.get('/', authenticate, validateRequest({ query: leadController.listSchema }), leadController.listLeads)
router.post('/', authenticate, validateRequest({ body: leadController.createSchema }), leadController.createLead)
router.get('/export', authenticate, authorize(['admin']), validateRequest({ query: leadController.listSchema }), leadController.exportLeads)
router.get('/:id', authenticate, validateRequest({ params: leadController.idParam }), leadController.getLead)
router.put('/:id', authenticate, authorize(['admin']), validateRequest({ params: leadController.idParam, body: leadController.createSchema.partial() }), leadController.updateLead)
router.delete('/:id', authenticate, authorize(['admin']), validateRequest({ params: leadController.idParam }), leadController.deleteLead)
export default router
