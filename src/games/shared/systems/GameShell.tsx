import type { ReactNode } from "react";
import { GameShell as SharedGameShell } from "@/games/shared/components/GameShell";
import type { GameState } from "@/games/shared/types/game-state";

type LegacyGameShellProps = {
  title?: string;
  state?: GameState;
  children: ReactNode;
};

/**
 * Backward-compatible wrapper while the project migrates to shared/components/GameShell.
 */
export function GameShell({ children }: LegacyGameShellProps) {
  return <SharedGameShell>{children}</SharedGameShell>;
}
