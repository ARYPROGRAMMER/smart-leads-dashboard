import React from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { Lead } from '../../types/lead.types'
import { LeadStatusBadge } from './LeadStatusBadge'
import { formatDate } from '../../utils/formatDate'
import { Button } from '../ui/button'
import { DropdownItem, DropdownMenu } from '../ui/dropdown-menu'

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
        <DropdownMenu
          trigger={<Button variant="outline" size="sm">Actions</Button>}
        >
          <DropdownItem onSelect={() => onView(row.original)}>View</DropdownItem>
          {canManage ? <DropdownItem onSelect={() => onEdit(row.original)}>Edit</DropdownItem> : null}
          {canManage ? <DropdownItem destructive onSelect={() => onDelete(row.original)}>Delete</DropdownItem> : null}
        </DropdownMenu>
      )
    }
  ]
}
