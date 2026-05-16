import React, { useMemo } from 'react'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable
} from '@tanstack/react-table'
import { Lead } from '../../types/lead.types'
import { createLeadColumns } from './LeadTableColumns'
import { Button } from '../ui/button'

interface LeadTableProps {
  leads: Lead[]
  totalPages: number
  currentPage: number
  totalCount: number
  onPageChange: (page: number) => void
  onView: (lead: Lead) => void
  onEdit: (lead: Lead) => void
  onDelete: (lead: Lead) => void
  canManage: boolean
}

export function LeadTable({ leads, totalPages, currentPage, totalCount, onPageChange, onView, onEdit, onDelete, canManage }: LeadTableProps) {
  const columns = useMemo<ColumnDef<Lead>[]>(() => createLeadColumns({ onView, onEdit, onDelete, canManage }), [onView, onEdit, onDelete, canManage])
  const table = useReactTable({
    data: leads,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: totalPages
  })

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-soft">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[rgba(148,163,184,0.06)] text-slate-500 dark:text-slate-400">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-4 font-medium">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t border-[rgb(var(--border))]">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-4 align-middle">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-500 dark:text-slate-400">{totalCount} total leads</div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage <= 1}>Previous</Button>
          <div className="min-w-28 text-center text-sm text-slate-500 dark:text-slate-400">Page {currentPage} of {totalPages}</div>
          <Button variant="outline" onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage >= totalPages}>Next</Button>
        </div>
      </div>
    </div>
  )
}
