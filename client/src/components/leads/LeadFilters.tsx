import React from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select } from "../ui/select";
import {
  leadSources,
  leadSortOptions,
  leadStatuses,
} from "../../constants/leadConstants";
import { LeadFilters as LeadFiltersType } from "../../types/filter.types";
import { ExportButton } from "../shared/ExportButton";

export function LeadFilters({
  filters,
  hasFilters,
  setSearch,
  setSource,
  setStatus,
  setSort,
  resetFilters,
  canExport,
}: {
  filters: LeadFiltersType;
  hasFilters: boolean;
  setSearch: (value: string) => void;
  setSource: (value: LeadFiltersType["source"]) => void;
  setStatus: (value: LeadFiltersType["status"]) => void;
  setSort: (value: LeadFiltersType["sort"]) => void;
  resetFilters: () => void;
  canExport: boolean;
}) {
  return (
    <div className="space-y-4 rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-4 shadow-soft">
      <div className="grid gap-3 lg:grid-cols-[1.2fr_0.7fr_0.7fr_auto_auto]">
        <Input
          value={filters.search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search leads"
        />
        <Select
          value={filters.status}
          onChange={(event) =>
            setStatus(event.target.value as LeadFiltersType["status"])
          }
        >
          <option value="">All statuses</option>
          {leadStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </Select>
        <Select
          value={filters.source}
          onChange={(event) =>
            setSource(event.target.value as LeadFiltersType["source"])
          }
        >
          <option value="">All sources</option>
          {leadSources.map((source) => (
            <option key={source} value={source}>
              {source}
            </option>
          ))}
        </Select>
        <div className="flex gap-2">
          {leadSortOptions.map((sort) => (
            <Button
              key={sort}
              variant={filters.sort === sort ? "default" : "outline"}
              onClick={() => setSort(sort)}
            >
              {sort === "latest" ? "Latest" : "Oldest"}
            </Button>
          ))}
        </div>
        {canExport ? <ExportButton filters={filters} /> : null}
      </div>
      {hasFilters ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] px-4 py-3">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            Filters are active
          </div>
          <Button variant="outline" size="sm" onClick={resetFilters}>
            Clear all
          </Button>
        </div>
      ) : null}
    </div>
  );
}
