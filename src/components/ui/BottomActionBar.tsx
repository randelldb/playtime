import type { ReactNode } from "react";
import { cn, safeAreaInsetPadding } from "@/lib/ui";

type BottomActionBarProps = {
  children: ReactNode;
  className?: string;
};

export function BottomActionBar({ children, className }: BottomActionBarProps) {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30",
        "bg-[color-mix(in_srgb,var(--color-sky-50)_80%,white)]/95 backdrop-blur-sm",
        safeAreaInsetPadding,
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-2xl items-center gap-3">{children}</div>
    </div>
  );
}
