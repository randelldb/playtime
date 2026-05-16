"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAudio } from "@/components/audio/useAudio";
import { GameState } from "@/games/shared/types/game-state";
import { COLOR_MAP, generateRound, getPromptLabel } from "@/games/color-tap/rounds";
import type { ColorId, ColorRound, ColorsGameStatus } from "@/games/color-tap/types";

const ROUND_SIZE: 3 | 4 = 4;
const SUCCESS_DELAY_MS = 700;
const RETRY_DELAY_MS = 450;

const firstRound = (): ColorRound => generateRound(ROUND_SIZE);

export function useColorsGame() {
  const audio = useAudio();
  const [status, setStatus] = useState<ColorsGameStatus>(GameState.Playing);
  const [round, setRound] = useState<ColorRound>(firstRound);
  const [roundStep, setRoundStep] = useState(1);
  const [selectedColor, setSelectedColor] = useState<ColorId | null>(null);
  const roundRef = useRef(round);
  const successTimeoutRef = useRef<number | null>(null);
  const retryTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    roundRef.current = round;
  }, [round]);

  const promptText = useMemo(() => `Tap the ${getPromptLabel(round.target)} balloon`, [round.target]);

  const speakPrompt = useCallback(async () => {
    const target = COLOR_MAP[roundRef.current.target];
    await audio.play(target.voiceSoundId, { locale: "en" });
  }, [audio]);

  const moveToNextRound = useCallback(() => {
    setRound((current) => generateRound(ROUND_SIZE, current.target));
    setRoundStep((current) => (current % 4) + 1);
    setSelectedColor(null);
    setStatus(GameState.Playing);
  }, []);

  const onBalloonTap = useCallback(
    (colorId: ColorId) => {
      if (status === GameState.Success || status === GameState.Retry) {
        return;
      }

      setSelectedColor(colorId);

      if (colorId === roundRef.current.target) {
        setStatus(GameState.Success);
        void audio.play("game.success");
        void audio.play("game.celebration");

        successTimeoutRef.current = window.setTimeout(() => {
          moveToNextRound();
          void speakPrompt();
        }, SUCCESS_DELAY_MS);

        return;
      }

      setStatus(GameState.Retry);
      void audio.play("game.retry");

      retryTimeoutRef.current = window.setTimeout(() => {
        setSelectedColor(null);
        setStatus(GameState.Playing);
        void speakPrompt();
      }, RETRY_DELAY_MS);
    },
    [audio, moveToNextRound, speakPrompt, status],
  );

  const replayPrompt = useCallback(() => {
    void speakPrompt();
  }, [speakPrompt]);

  useEffect(() => {
    void audio.preload([
      "ui.tap",
      "game.success",
      "game.retry",
      "game.celebration",
      "voice.prompt.color.red",
      "voice.prompt.color.blue",
      "voice.prompt.color.green",
      "voice.prompt.color.yellow",
    ]);
    void speakPrompt();
  }, [audio, speakPrompt]);

  useEffect(
    () => () => {
      if (successTimeoutRef.current !== null) {
        window.clearTimeout(successTimeoutRef.current);
      }

      if (retryTimeoutRef.current !== null) {
        window.clearTimeout(retryTimeoutRef.current);
      }
    },
    [],
  );

  return {
    status,
    round,
    roundStep,
    selectedColor,
    promptText,
    onBalloonTap,
    replayPrompt,
    muted: audio.muted,
    toggleMuted: audio.toggleMuted,
  };
}
