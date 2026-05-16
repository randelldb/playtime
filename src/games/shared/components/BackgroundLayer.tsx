import type { ReactNode } from "react";

type BackgroundLayerProps = {
  children?: ReactNode;
  className?: string;
};

export function BackgroundLayer({ children, className }: BackgroundLayerProps) {
  return (
    <div
      aria-hidden
      className={[
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        "bg-[radial-gradient(circle_at_18%_20%,rgba(56,189,248,0.28),transparent_40%),radial-gradient(circle_at_84%_14%,rgba(250,204,21,0.24),transparent_35%),radial-gradient(circle_at_50%_84%,rgba(74,222,128,0.18),transparent_44%)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
