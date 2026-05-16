"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/ui";

type ProgressDotsProps = {
  total: number;
  current: number;
  className?: string;
  ariaLabel?: string;
};

export function ProgressDots({
  total,
  current,
  className,
  ariaLabel = "Progress",
}: ProgressDotsProps) {
  const safeTotal = Math.max(1, total);
  const clampedCurrent = Math.max(0, Math.min(current, safeTotal));

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeTotal}
      aria-valuenow={clampedCurrent}
    >
      {Array.from({ length: safeTotal }, (_, index) => {
        const isActive = index < clampedCurrent;

        return (
          <motion.span
            key={index}
            className={cn(
              "h-3 w-3 rounded-full",
              isActive ? "bg-[var(--color-blue-600)]" : "bg-[var(--color-sky-100)]",
            )}
            animate={isActive ? { scale: 1.1 } : { scale: 1 }}
            transition={{ duration: 0.2 }}
          />
        );
      })}
    </div>
  );
}
