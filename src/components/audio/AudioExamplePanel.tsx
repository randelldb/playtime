"use client";

import { useAudio } from "@/components/audio/useAudio";

export function AudioExamplePanel() {
  const audio = useAudio();

  return (
    <section className="mt-4 rounded-[var(--radius-lg)] bg-white/90 p-3 shadow-[var(--shadow-card)]">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-bold text-[var(--color-slate-900)]">Audio Demo</p>
        <button
          type="button"
          onClick={() => {
            audio.toggleMuted();
          }}
          className="rounded-full bg-[var(--color-sky-100)] px-3 py-2 text-sm font-semibold text-[var(--color-slate-900)]"
        >
          {audio.muted ? "Unmute" : "Mute"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="rounded-[var(--radius-md)] bg-[var(--color-sky-100)] px-3 py-3 text-sm font-semibold"
          onClick={() => {
            void audio.play("ui.tap");
          }}
        >
          UI Tap
        </button>

        <button
          type="button"
          className="rounded-[var(--radius-md)] bg-[var(--color-green-400)] px-3 py-3 text-sm font-semibold text-[var(--color-slate-900)]"
          onClick={() => {
            void audio.play("game.success");
          }}
        >
          Success
        </button>

        <button
          type="button"
          className="rounded-[var(--radius-md)] bg-[var(--color-coral-400)] px-3 py-3 text-sm font-semibold text-white"
          onClick={() => {
            void audio.play("game.retry");
          }}
        >
          Retry
        </button>

        <button
          type="button"
          className="rounded-[var(--radius-md)] bg-[var(--color-yellow-300)] px-3 py-3 text-sm font-semibold"
          onClick={() => {
            void audio.play("game.celebration");
          }}
        >
          Celebrate
        </button>
      </div>

      <button
        type="button"
        className="mt-2 w-full rounded-[var(--radius-md)] bg-[var(--color-blue-600)] px-3 py-3 text-sm font-semibold text-white"
        onClick={() => {
          void audio.play("voice.prompt.welcome", { locale: "en" });
        }}
      >
        Voice Prompt
      </button>

      <label className="mt-3 block text-sm text-[var(--color-slate-700)]">
        Volume: {Math.round(audio.volume * 100)}%
        <input
          aria-label="Audio volume"
          className="mt-2 w-full"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={audio.volume}
          onChange={(event) => {
            audio.setVolume(Number(event.target.value));
          }}
        />
      </label>

      <p className="mt-2 text-xs text-[var(--color-slate-700)]">
        Engine: {audio.engine} | Unlocked: {audio.unlocked ? "yes" : "no"}
      </p>
    </section>
  );
}
