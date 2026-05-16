"use client";

import { motion } from "framer-motion";
import { cn, focusRingClass } from "@/lib/ui";
import type { ColorDefinition } from "@/games/color-tap/types";

type ColorBalloonProps = {
  color: ColorDefinition;
  isCorrect: boolean;
  isSelected: boolean;
  isRetrying: boolean;
  disabled?: boolean;
  onSelect: (colorId: ColorDefinition["id"]) => void;
};

export function ColorBalloon({
  color,
  isCorrect,
  isSelected,
  isRetrying,
  disabled = false,
  onSelect,
}: ColorBalloonProps) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      aria-label={`${color.label} balloon`}
      className={cn(
        "relative h-36 w-28 touch-manipulation rounded-[999px] border-4 border-white",
        "after:absolute after:-bottom-5 after:left-1/2 after:h-8 after:w-0.5 after:-translate-x-1/2 after:bg-white/70",
        "transition-transform duration-150",
        color.fillClassName,
        color.glowClassName,
        focusRingClass,
        disabled && "opacity-85",
      )}
      onClick={() => {
        onSelect(color.id);
      }}
      animate={
        isCorrect && isSelected
          ? { y: [0, -12, 0], scale: [1, 1.06, 1], rotate: [0, -1, 1, 0] }
          : isRetrying && isSelected
            ? { x: [0, -8, 8, -6, 6, 0] }
            : { y: [0, -4, 0] }
      }
      transition={
        isCorrect && isSelected
          ? { duration: 0.45 }
          : isRetrying && isSelected
            ? { duration: 0.35 }
            : { duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
      }
      {...(disabled ? {} : { whileTap: { scale: 0.96 } })}
    />
  );
}
