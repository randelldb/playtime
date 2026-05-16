"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn, focusRingClass, toddlerTouchTarget } from "@/lib/ui";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: ReactNode;
  label: string;
};

export function IconButton({ icon, label, className, disabled, ...props }: IconButtonProps) {
  return (
    <button
      type={props.type ?? "button"}
      aria-label={label}
      disabled={disabled}
      className={cn(
        "inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-[var(--color-slate-900)] shadow-[var(--shadow-card)]",
        "touch-manipulation select-none transition-transform duration-150 active:scale-95 active:translate-y-px",
        toddlerTouchTarget,
        focusRingClass,
        "disabled:opacity-55 disabled:active:scale-100 disabled:active:translate-y-0",
        className,
      )}
      {...props}
    >
      <span aria-hidden>{icon}</span>
    </button>
  );
}
