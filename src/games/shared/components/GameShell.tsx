"use client";

import type { ReactNode } from "react";
import { BackgroundLayer } from "@/games/shared/components/BackgroundLayer";
import { GameContainer } from "@/games/shared/components/GameContainer";
import { UIOverlay } from "@/games/shared/components/UIOverlay";
import {
  safeAreaPaddingClasses,
  type SupportedOrientation,
  useGameLayoutMetrics,
} from "@/games/shared/utils/layout";

export type GameShellProps = {
  children: ReactNode;
  background?: ReactNode;
  overlay?: ReactNode;
  orientationWarning?: ReactNode;
  className?: string;
  containerClassName?: string;
  supportedOrientation?: SupportedOrientation;
  gameWidth?: number;
  gameHeight?: number;
  minScale?: number;
  maxScale?: number;
  ariaLabel?: string;
};

export function GameShell({
  children,
  background,
  overlay,
  orientationWarning,
  className,
  containerClassName,
  supportedOrientation = "both",
  gameWidth = 390,
  gameHeight = 844,
  minScale,
  maxScale,
  ariaLabel = "Game screen",
}: GameShellProps) {
  const layoutOptions = {
    targetWidth: gameWidth,
    targetHeight: gameHeight,
    supportedOrientation,
    ...(minScale !== undefined ? { minScale } : {}),
    ...(maxScale !== undefined ? { maxScale } : {}),
  };

  const metrics = useGameLayoutMetrics({
    ...layoutOptions,
  });

  return (
    <section
      aria-label={ariaLabel}
      className={[
        "relative isolate h-dvh w-full overflow-hidden",
        "select-none touch-manipulation",
        safeAreaPaddingClasses,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-orientation={metrics.orientation}
      data-orientation-supported={metrics.isOrientationSupported}
    >
      <BackgroundLayer>{background}</BackgroundLayer>

      <GameContainer
        {...(containerClassName ? { className: containerClassName } : {})}
        width={gameWidth}
        height={gameHeight}
        scale={metrics.scale}
      >
        {children}
      </GameContainer>

      <UIOverlay>
        {overlay}
        {!metrics.isOrientationSupported && orientationWarning ? orientationWarning : null}
      </UIOverlay>
    </section>
  );
}
