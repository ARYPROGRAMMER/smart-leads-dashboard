import React from "react";
import { createPortal } from "react-dom";
import { Button } from "./button";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}

export function Sheet({ open, onOpenChange, title, children }: SheetProps) {
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex">
      <button
        className="absolute inset-0 z-0 bg-slate-950/55 backdrop-blur-[2px]"
        onClick={() => onOpenChange(false)}
        type="button"
      />
      <aside className="relative z-10 ml-auto flex h-full w-full max-w-2xl flex-col border-l border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-soft animate-fadeIn sm:w-[34rem]">
        <div className="flex items-center justify-between gap-4 border-b border-[rgb(var(--border))] px-6 py-4">
          <div>
            <div className="text-lg font-semibold">{title}</div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </aside>
    </div>,
    document.body,
  );
}
