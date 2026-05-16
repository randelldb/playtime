"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn, focusRingClass, buttonToneClasses, toddlerTouchTarget } from "@/lib/ui";
import type { AudioFeedbackHooks, UITone } from "@/lib/ui";

export type LargeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  AudioFeedbackHooks & {
    label?: string;
    icon?: ReactNode;
    variant?: UITone;
  };

export function LargeButton({
  label,
  icon,
  children,
  variant = "primary",
  className,
  disabled,
  onClick,
  onAudioFeedback,
  ...props
}: LargeButtonProps) {
  return (
    <button
      type={props.type ?? "button"}
      disabled={disabled}
      className={cn(
        "inline-flex w-full items-center justify-center gap-3 rounded-[var(--radius-xl)] px-6 py-4 text-xl font-black leading-none",
        "select-none touch-manipulation transition-transform duration-150 active:scale-[0.97] active:translate-y-px",
        toddlerTouchTarget,
        focusRingClass,
        buttonToneClasses[variant],
        "disabled:opacity-55 disabled:grayscale-[15%] disabled:active:scale-100 disabled:active:translate-y-0",
        className,
      )}
      onClick={(event) => {
        if (!disabled) {
          onAudioFeedback?.("tap");
        }
        onClick?.(event);
      }}
      {...props}
    >
      {icon ? <span aria-hidden>{icon}</span> : null}
      <span>{label ?? children}</span>
    </button>
  );
}
