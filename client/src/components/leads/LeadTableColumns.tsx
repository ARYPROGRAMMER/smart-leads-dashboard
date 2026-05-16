import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Lead } from '../../types/lead.types'
import { LeadStatusBadge } from './LeadStatusBadge'
import { formatDate } from '../../utils/formatDate'
import { Button } from '../ui/button'

export function createLeadColumns({ onView, onEdit, onDelete, canManage }: { onView: (lead: Lead) => void; onEdit: (lead: Lead) => void; onDelete: (lead: Lead) => void; canManage: boolean }): ColumnDef<Lead>[] {
  return [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'email', header: 'Email' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => <LeadStatusBadge status={row.original.status} />
    },
    { accessorKey: 'source', header: 'Source' },
    {
      accessorKey: 'createdAt',
      header: 'Created At',
      cell: ({ row }) => formatDate(row.original.createdAt)
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => onView(row.original)}>View</Button>
          {canManage ? <Button variant="outline" size="sm" onClick={() => onEdit(row.original)}>Edit</Button> : null}
          {canManage ? <Button variant="destructive" size="sm" onClick={() => onDelete(row.original)}>Delete</Button> : null}
        </div>
      )
    }
  ]
}
