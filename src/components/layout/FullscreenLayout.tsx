import type { ReactNode } from "react";
import { cn, safeAreaInsetPadding } from "@/lib/ui";

type FullscreenLayoutProps = {
  children: ReactNode;
  className?: string;
  centered?: boolean;
  background?: ReactNode;
};

export function FullscreenLayout({
  children,
  className,
  centered = false,
  background,
}: FullscreenLayoutProps) {
  return (
    <main
      className={cn(
        "relative min-h-dvh w-full overflow-hidden",
        "touch-manipulation",
        safeAreaInsetPadding,
        className,
      )}
    >
      {background ? <div className="pointer-events-none absolute inset-0 -z-10">{background}</div> : null}
      <div className={cn("mx-auto flex w-full max-w-5xl flex-col", centered && "min-h-[70dvh] justify-center")}>
        {children}
      </div>
    </main>
  );
}
