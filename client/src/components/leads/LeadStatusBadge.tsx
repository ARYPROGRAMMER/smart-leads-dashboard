import React from 'react'
import { Badge } from '../ui/badge'
import { getStatusColor } from '../../utils/getStatusColor'
import { LeadStatus } from '../../types/lead.types'

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return <Badge className={getStatusColor(status)}>{status}</Badge>
}
