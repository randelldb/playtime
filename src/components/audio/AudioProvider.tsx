"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo } from "react";
import { AudioManager } from "@/lib/audio/AudioManager";
import { sharedSounds } from "@/lib/audio/sound-library";

export const AudioContext = createContext<AudioManager | null>(null);

type AudioProviderProps = {
  children: ReactNode;
};

export function AudioProvider({ children }: AudioProviderProps) {
  const audioManager = useMemo(() => AudioManager.getInstance(), []);

  useEffect(() => {
    audioManager.registerSounds(sharedSounds);
    void audioManager.preload();

    const unlock = () => {
      void audioManager.unlock();
    };

    // iOS/Android require first user interaction before audio output is allowed.
    window.addEventListener("pointerdown", unlock, { passive: true, once: true });
    window.addEventListener("touchstart", unlock, { passive: true, once: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [audioManager]);

  return <AudioContext.Provider value={audioManager}>{children}</AudioContext.Provider>;
}

export function useAudioManager(): AudioManager {
  const manager = useContext(AudioContext);
  if (!manager) {
    throw new Error("useAudioManager must be used within AudioProvider");
  }

  return manager;
}
