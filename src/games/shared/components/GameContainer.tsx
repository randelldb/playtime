import type { ReactNode } from "react";

export type GameContainerProps = {
  children: ReactNode;
  className?: string;
  width?: number;
  height?: number;
  scale?: number;
};

export function GameContainer({
  children,
  className,
  width = 390,
  height = 844,
  scale = 1,
}: GameContainerProps) {
  return (
    <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden">
      {/* Fixed internal canvas with transform scaling gives predictable touch math per game. */}
      <div
        className={[
          "relative origin-center transform-gpu overflow-hidden rounded-[var(--radius-xl)]",
          "bg-white shadow-[var(--shadow-soft)]",
          "motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out",
          "will-change-transform",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          contain: "layout paint size style",
        }}
      >
        {children}
      </div>
    </div>
  );
}
