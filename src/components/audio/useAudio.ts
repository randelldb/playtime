"use client";

import { useContext, useSyncExternalStore } from "react";
import { AudioContext } from "@/components/audio/AudioProvider";

export function useAudio() {
  const manager = useContext(AudioContext);
  if (!manager) {
    throw new Error("useAudio must be used within AudioProvider");
  }

  const state = useSyncExternalStore(manager.subscribe, manager.getSnapshot, manager.getSnapshot);

  return {
    ...state,
    engine: manager.getEngine(),
    unlock: manager.unlock.bind(manager),
    preload: manager.preload.bind(manager),
    play: manager.play.bind(manager),
    stop: manager.stop.bind(manager),
    stopAll: manager.stopAll.bind(manager),
    setMuted: manager.setMuted.bind(manager),
    toggleMuted: manager.toggleMuted.bind(manager),
    setVolume: manager.setVolume.bind(manager),
  };
}
