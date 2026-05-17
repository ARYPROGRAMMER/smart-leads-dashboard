import React from "react";

export function MagicCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-4 shadow-soft">
      {children}
    </div>
  );
}
