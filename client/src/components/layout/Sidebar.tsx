import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  cn(
    "block rounded-2xl px-4 py-3 text-sm font-medium transition",
    isActive
      ? "bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))]"
      : "text-[rgb(var(--foreground))] hover:bg-[rgba(148,163,184,0.12)]",
  );

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 shrink-0 border-r border-[rgb(var(--border))] glass p-4 lg:block">
      <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] px-4 py-5">
        <div className="text-lg font-semibold tracking-tight">Smart Leads</div>
        <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Lead management workspace
        </div>
      </div>
      <nav className="mt-6 space-y-2">
        <NavLink to="/dashboard" className={linkClassName}>
          Dashboard
        </NavLink>
        <NavLink to="/leads" className={linkClassName}>
          Leads
        </NavLink>
      </nav>
    </aside>
  );
}
