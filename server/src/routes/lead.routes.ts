import express from 'express'
import * as leadController from '../controllers/lead.controller'
import { authenticate } from '../middleware/authenticate'
import { authorize } from '../middleware/authorize'
const router = express.Router()
router.get('/stats', authenticate, leadController.dashboardStats)
router.get('/', authenticate, leadController.listLeads)
router.post('/', authenticate, leadController.createLead)
router.get('/export', authenticate, authorize(['admin']), leadController.exportLeads)
router.get('/:id', authenticate, leadController.getLead)
router.put('/:id', authenticate, authorize(['admin']), leadController.updateLead)
router.delete('/:id', authenticate, authorize(['admin']), leadController.deleteLead)
export default router
