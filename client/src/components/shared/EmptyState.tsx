import React from "react";
import { Button } from "../ui/button";

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="flex min-h-[22rem] flex-col items-center justify-center rounded-3xl border border-dashed border-[rgb(var(--border))] bg-[rgba(148,163,184,0.05)] p-8 text-center">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[rgba(15,23,42,0.08)] text-3xl">
        ✦
      </div>
      <div className="text-2xl font-semibold">{title}</div>
      <div className="mt-2 max-w-lg text-sm text-slate-500 dark:text-slate-400">
        {description}
      </div>
      <Button className="mt-6" onClick={onAction}>
        {actionLabel}
      </Button>
    </div>
  );
}
