import { LeadStatus } from "../types/lead.types";

export function getStatusColor(status: LeadStatus): string {
  switch (status) {
    case "new":
      return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
    case "contacted":
      return "bg-amber-500/15 text-amber-700 dark:text-amber-300";
    case "qualified":
      return "bg-teal-500/15 text-teal-700 dark:text-teal-300";
    case "lost":
      return "bg-rose-500/15 text-rose-700 dark:text-rose-300";
  }
}
