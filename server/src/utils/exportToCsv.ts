import { ILead } from '../types/lead.types'
export function exportToCsv(leads: Array<Partial<ILead>>): string {
  const headers = ['Name', 'Email', 'Status', 'Source', 'Created At']
  const rows = leads.map((l) => {
    const name = l.name ?? ''
    const email = l.email ?? ''
    const status = (l.status as string) ?? ''
    const source = (l.source as string) ?? ''
    const createdAt = l.createdAt ? new Date(l.createdAt).toISOString() : ''
    return [name, email, status, source, createdAt]
      .map((cell) => {
        const s = String(cell).replace(/"/g, '""')
        return `"${s}"`
      })
      .join(',')
  })
  return [headers.join(','), ...rows].join('\n')
}
