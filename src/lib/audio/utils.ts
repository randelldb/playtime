import type { RegisteredSound } from "@/lib/audio/types";

export const clamp = (value: number, min: number, max: number): number => {
  if (value < min) {
    return min;
  }

  if (value > max) {
    return max;
  }

  return value;
};

export const getSoundKey = (sound: RegisteredSound): string => {
  return sound.locale ? `${sound.id}::${sound.locale}` : sound.id;
};

export const resolveLocalizedSound = (
  registry: ReadonlyMap<string, RegisteredSound>,
  soundId: string,
  locale?: string,
): RegisteredSound | null => {
  if (locale) {
    const exact = registry.get(`${soundId}::${locale}`);
    if (exact) {
      return exact;
    }

    const languageOnly = locale.split("-")[0];
    if (languageOnly) {
      const fallback = registry.get(`${soundId}::${languageOnly}`);
      if (fallback) {
        return fallback;
      }
    }
  }

  return registry.get(soundId) ?? null;
};
