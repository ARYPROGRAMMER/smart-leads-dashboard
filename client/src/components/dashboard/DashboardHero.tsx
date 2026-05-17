import React from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

export function DashboardHero({ onCreateLead }: { onCreateLead: () => void }) {
  return (
    <Card className="relative overflow-hidden border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-soft">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.03),transparent)]" />
      <div className="relative p-8 lg:p-10">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--background))] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
            Smart lead operations
          </div>
          <h1 className="text-3xl font-semibold tracking-tight lg:text-5xl">
            Close more leads with a dashboard built for clarity.
          </h1>
          <p className="max-w-xl text-sm text-slate-600 dark:text-slate-300 lg:text-base">
            Track, filter, create, and manage your leads with a clean workflow
            that stays responsive on desktop and mobile.
          </p>
          <Button onClick={onCreateLead}>Create lead</Button>
        </div>
      </div>
    </Card>
  );
}
