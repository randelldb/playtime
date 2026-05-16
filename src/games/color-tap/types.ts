import type { GameState } from "@/games/shared/types/game-state";

export type ColorId = "red" | "blue" | "green" | "yellow";

export type ColorDefinition = {
  id: ColorId;
  label: string;
  fillClassName: string;
  glowClassName: string;
  voiceSoundId: string;
};

export type ColorRound = {
  target: ColorId;
  choices: readonly ColorId[];
};

export type ColorsGameStatus = Exclude<GameState, GameState.Intro | GameState.Completed>;
