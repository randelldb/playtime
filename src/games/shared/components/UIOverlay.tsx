import type { ReactNode } from "react";

type UIOverlayProps = {
  children?: ReactNode;
  className?: string;
};

export function UIOverlay({ children, className }: UIOverlayProps) {
  if (!children) {
    return null;
  }

  return (
    <aside
      className={[
        "pointer-events-none absolute inset-0 z-20",
        "[&_*]:pointer-events-auto",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </aside>
  );
}
