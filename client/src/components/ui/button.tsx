import React from "react";
import { cn } from "../../lib/utils";

type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";
type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] hover:opacity-90",
  secondary:
    "bg-[rgb(var(--muted))] text-[rgb(var(--foreground))] hover:bg-[rgba(148,163,184,0.22)]",
  outline:
    "border border-[rgb(var(--border))] bg-[rgb(var(--card))] hover:bg-[rgba(148,163,184,0.08)]",
  ghost: "bg-transparent hover:bg-[rgba(148,163,184,0.08)]",
  destructive:
    "bg-[rgb(var(--destructive))] text-[rgb(var(--destructive-foreground))] hover:opacity-90",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-base",
  icon: "h-10 w-10 p-0",
};

export function Button({
  className,
  variant = "default",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition disabled:cursor-not-allowed disabled:opacity-60",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
