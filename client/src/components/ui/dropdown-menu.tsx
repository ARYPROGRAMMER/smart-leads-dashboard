import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface DropdownMenuProps {
  trigger: React.ReactElement;
  children: React.ReactNode;
}

export function DropdownMenu({ trigger, children }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, minWidth: 0 });
  const triggerWrapRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open || !triggerWrapRef.current) return;

    const rect = triggerWrapRef.current.getBoundingClientRect();
    setPosition({
      top: rect.bottom + 8,
      left: Math.max(8, rect.right - 176),
      minWidth: rect.width,
    });
  }, [open]);

  const triggerElement = React.isValidElement(trigger)
    ? React.cloneElement(
        trigger as React.ReactElement<{ onClick?: React.MouseEventHandler }>,
        {
          onClick: (event: React.MouseEvent) => {
            trigger.props.onClick?.(event);
            if (!event.defaultPrevented) {
              setOpen((value) => !value);
            }
          },
          "aria-expanded": open,
          "aria-haspopup": "menu",
        },
      )
    : trigger;

  const menu = open
    ? createPortal(
        <>
          <button
            type="button"
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div
            className="fixed z-50 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-2 shadow-soft"
            style={{
              top: position.top,
              left: position.left,
              minWidth: position.minWidth,
            }}
          >
            <div onClick={() => setOpen(false)}>{children}</div>
          </div>
        </>,
        document.body,
      )
    : null;

  return (
    <span ref={triggerWrapRef} className="relative inline-flex text-left">
      {triggerElement}
      {menu}
    </span>
  );
}

export function DropdownItem({
  children,
  onSelect,
  destructive,
}: {
  children: React.ReactNode;
  onSelect: () => void;
  destructive?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-sm ${destructive ? "text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-950/50" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}
    >
      {children}
    </button>
  );
}
