import express from 'express'
import * as leadController from '../controllers/lead.controller'
import { authenticate } from '../middleware/authenticate'
const router = express.Router()
router.get('/', authenticate, leadController.listLeads)
router.post('/', authenticate, leadController.createLead)
export default router
