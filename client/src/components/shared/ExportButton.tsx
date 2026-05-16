import React, { useState } from 'react'
import { Button } from '../ui/button'
import { LeadFilters } from '../../types/filter.types'
import { exportLeads } from '../../api/lead.api'
import { downloadCsv } from '../../utils/downloadCsv'

export function ExportButton({ filters, disabled }: { filters: LeadFilters; disabled?: boolean }) {
  const [isExporting, setIsExporting] = useState(false)

  async function handleExport() {
    setIsExporting(true)
    try {
      const csv = await exportLeads(filters)
      downloadCsv(csv, 'leads-export.csv')
    } finally {
      setIsExporting(false)
    }
  }

  return <Button variant="outline" onClick={handleExport} disabled={disabled || isExporting}>{isExporting ? 'Exporting…' : 'Export CSV'}</Button>
}
