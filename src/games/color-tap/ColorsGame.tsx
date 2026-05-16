"use client";

import { CelebrationOverlay } from "@/components/feedback/CelebrationOverlay";
import { GameTitle, IconButton, ProgressDots } from "@/components/ui";
import { ColorBalloon } from "@/games/color-tap/ColorBalloon";
import { COLOR_MAP } from "@/games/color-tap/rounds";
import { useColorsGame } from "@/games/color-tap/useColorsGame";
import { GameState } from "@/games/shared/types/game-state";
import { GameShell } from "@/games/shared/components";

export function ColorsGame() {
  const { status, round, roundStep, selectedColor, promptText, onBalloonTap, replayPrompt, muted, toggleMuted } =
    useColorsGame();

  return (
    <GameShell
      ariaLabel="Colors game"
      overlay={
        <div className="flex w-full items-start justify-between p-3">
          <IconButton label="Hear prompt again" icon="🗣" onClick={replayPrompt} />
          <IconButton
            label={muted ? "Unmute sounds" : "Mute sounds"}
            icon={muted ? "🔇" : "🔊"}
            onClick={() => {
              toggleMuted();
            }}
          />
        </div>
      }
    >
      <div className="relative flex h-full w-full flex-col bg-[linear-gradient(180deg,#d6f0ff_0%,#eef9ff_100%)] px-4 py-5">
        <CelebrationOverlay active={status === GameState.Success} showConfetti showStars />

        <GameTitle title="Color Tap" subtitle={promptText} className="pt-2" />

        <div className="mt-3 flex justify-center">
          <ProgressDots total={4} current={roundStep} ariaLabel="Round progress" />
        </div>

        <div className="mt-8 grid flex-1 grid-cols-2 place-items-center gap-5 pb-8">
          {round.choices.map((colorId) => {
            const color = COLOR_MAP[colorId];

            return (
              <ColorBalloon
                key={color.id}
                color={color}
                isCorrect={color.id === round.target}
                isSelected={selectedColor === color.id}
                isRetrying={status === GameState.Retry}
                disabled={status === GameState.Success}
                onSelect={onBalloonTap}
              />
            );
          })}
        </div>

        <p className="pb-1 text-center text-base font-semibold text-[var(--color-slate-700)]">
          {status === GameState.Retry ? "Try another balloon" : "Tap the color you hear"}
        </p>
      </div>
    </GameShell>
  );
}
