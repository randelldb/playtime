import type { UITone } from "@/lib/ui/types";

export const buttonToneClasses: Record<UITone, string> = {
  primary:
    "bg-[var(--color-blue-600)] text-white shadow-[var(--shadow-soft)] hover:bg-[color-mix(in_srgb,var(--color-blue-600)_90%,white)]",
  secondary:
    "bg-white text-[var(--color-slate-900)] shadow-[var(--shadow-card)] hover:bg-[color-mix(in_srgb,white_92%,var(--color-sky-100))]",
  success:
    "bg-[var(--color-green-400)] text-[var(--color-slate-900)] shadow-[var(--shadow-soft)] hover:bg-[color-mix(in_srgb,var(--color-green-400)_90%,white)]",
  warning:
    "bg-[var(--color-yellow-300)] text-[var(--color-slate-900)] shadow-[var(--shadow-soft)] hover:bg-[color-mix(in_srgb,var(--color-yellow-300)_90%,white)]",
};

export const focusRingClass =
  "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-blue-600)]";
