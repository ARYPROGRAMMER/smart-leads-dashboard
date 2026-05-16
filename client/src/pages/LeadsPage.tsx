import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useLeadFilters } from '../hooks/useLeadFilters'
import { useLeads } from '../hooks/useLeads'
import { LeadTable } from '../components/leads/LeadTable'
import { LeadFilters } from '../components/leads/LeadFilters'
import { LeadForm } from '../components/leads/LeadForm'
import { LeadDetailsSheet } from '../components/leads/LeadDetailsSheet'
import { DeleteLeadDialog } from '../components/leads/DeleteLeadDialog'
import { EmptyState } from '../components/shared/EmptyState'
import { PageError } from '../components/shared/PageError'
import { SkeletonTable } from '../components/shared/SkeletonTable'
import { Button } from '../components/ui/button'
import { Lead } from '../types/lead.types'
import { BlurFade } from '../components/dashboard/BlurFade'
import { useLeadMutations } from '../hooks/useLeadMutations'

export default function LeadsPage() {
  const { user } = useAuth()
  const { filters, setSearch, setSource, setStatus, setSort, setPage, resetFilters, hasFilters } = useLeadFilters()
  const { leads, totalCount, totalPages, currentPage, isLoading, isError, error } = useLeads(filters)
  const { deleteLead } = useLeadMutations()
  const [activeLead, setActiveLead] = useState<Lead | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  const canManage = user?.role === 'admin'

  function openCreateForm() {
    setIsDetailsOpen(false)
    setIsDeleteOpen(false)
    setActiveLead(null)
    setIsFormOpen(true)
  }

  function openEditForm(lead: Lead) {
    setIsDetailsOpen(false)
    setActiveLead(lead)
    setIsFormOpen(true)
  }

  function openDetails(lead: Lead) {
    setIsFormOpen(false)
    setIsDeleteOpen(false)
    setActiveLead(lead)
    setIsDetailsOpen(true)
  }

  function openDelete(lead: Lead) {
    setIsFormOpen(false)
    setIsDetailsOpen(false)
    setActiveLead(lead)
    setIsDeleteOpen(true)
  }

  async function handleDelete() {
    if (!activeLead) return
    await deleteLead(activeLead.id)
    setIsDeleteOpen(false)
    setActiveLead(null)
  }

  return (
    <BlurFade>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-3xl font-semibold">Leads</div>
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{totalCount} records available</div>
          </div>
          <Button onClick={openCreateForm}>Create lead</Button>
        </div>

        <LeadFilters
          filters={filters}
          hasFilters={hasFilters}
          setSearch={setSearch}
          setSource={setSource}
          setStatus={setStatus}
          setSort={setSort}
          resetFilters={resetFilters}
          canExport={canManage}
        />

        {isError ? <PageError message={error instanceof Error ? error.message : 'Unable to load leads'} onRetry={() => setPage(currentPage)} /> : null}
        {!isError && isLoading ? <SkeletonTable rows={10} /> : null}
        {!isError && !isLoading && leads.length === 0 ? <EmptyState title="No leads found" description="Try changing the filters or create a new lead." actionLabel="Clear filters" onAction={resetFilters} /> : null}
        {!isError && !isLoading && leads.length > 0 ? (
          <LeadTable
            leads={leads}
            totalPages={totalPages}
            currentPage={currentPage}
            totalCount={totalCount}
            onPageChange={setPage}
            onView={openDetails}
            onEdit={openEditForm}
            onDelete={openDelete}
            canManage={canManage}
          />
        ) : null}
      </div>

      <LeadForm open={isFormOpen} onOpenChange={setIsFormOpen} lead={activeLead} />
      <LeadDetailsSheet open={isDetailsOpen} onOpenChange={setIsDetailsOpen} lead={activeLead} canEdit={canManage} onEdit={openEditForm} />
      <DeleteLeadDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen} lead={activeLead} onDelete={handleDelete} />
    </BlurFade>
  )
}
