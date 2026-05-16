import type { ColorDefinition, ColorId, ColorRound } from "@/games/color-tap/types";

export const COLORS: readonly ColorDefinition[] = [
  {
    id: "red",
    label: "Red",
    fillClassName: "bg-[#ff5a5f]",
    glowClassName: "shadow-[0_14px_30px_rgba(255,90,95,0.35)]",
    voiceSoundId: "voice.prompt.color.red",
  },
  {
    id: "blue",
    label: "Blue",
    fillClassName: "bg-[#3b82f6]",
    glowClassName: "shadow-[0_14px_30px_rgba(59,130,246,0.35)]",
    voiceSoundId: "voice.prompt.color.blue",
  },
  {
    id: "green",
    label: "Green",
    fillClassName: "bg-[#22c55e]",
    glowClassName: "shadow-[0_14px_30px_rgba(34,197,94,0.35)]",
    voiceSoundId: "voice.prompt.color.green",
  },
  {
    id: "yellow",
    label: "Yellow",
    fillClassName: "bg-[#facc15]",
    glowClassName: "shadow-[0_14px_30px_rgba(250,204,21,0.35)]",
    voiceSoundId: "voice.prompt.color.yellow",
  },
] as const;

export const COLOR_MAP: Record<ColorId, ColorDefinition> = {
  red: COLORS[0]!,
  blue: COLORS[1]!,
  green: COLORS[2]!,
  yellow: COLORS[3]!,
};

const shuffle = <T>(items: readonly T[]): T[] => {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const value = next[index]!;
    next[index] = next[swapIndex]!;
    next[swapIndex] = value;
  }

  return next;
};

export const generateRound = (size: 3 | 4, previousTarget?: ColorId): ColorRound => {
  const pool = shuffle(COLORS.map((color) => color.id));
  const choices = pool.slice(0, size);

  const nextTargetPool = previousTarget
    ? choices.filter((choice) => choice !== previousTarget)
    : choices;

  const target = nextTargetPool[Math.floor(Math.random() * nextTargetPool.length)] ?? choices[0]!;

  return {
    target,
    choices: shuffle(choices),
  };
};

export const getPromptLabel = (colorId: ColorId): string => {
  return COLOR_MAP[colorId].label;
};
