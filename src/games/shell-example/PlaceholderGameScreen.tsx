"use client";

import { motion } from "framer-motion";
import { GameShell } from "@/games/shared/components";

export function PlaceholderGameScreen() {
  return (
    <GameShell
      ariaLabel="Example game shell"
      supportedOrientation="both"
      gameWidth={390}
      gameHeight={844}
      overlay={
        <div className="flex h-full w-full flex-col justify-between p-3">
          <div className="flex items-start justify-between">
            <button
              type="button"
              className="rounded-full bg-white/90 px-4 py-3 text-base font-bold text-[var(--color-slate-900)] shadow-[var(--shadow-card)]"
            >
              Home
            </button>
            <button
              type="button"
              className="rounded-full bg-white/90 px-4 py-3 text-base font-bold text-[var(--color-slate-900)] shadow-[var(--shadow-card)]"
            >
              Sound
            </button>
          </div>

          <div className="mx-auto w-full max-w-xs rounded-[var(--radius-lg)] bg-white/90 p-3 text-center shadow-[var(--shadow-card)]">
            <p className="text-lg font-black text-[var(--color-slate-900)]">Tap The Star</p>
            <p className="text-sm text-[var(--color-slate-700)]">Placeholder screen for future gameplay</p>
          </div>
        </div>
      }
      orientationWarning={
        <div className="flex h-full w-full items-center justify-center bg-[rgba(15,23,42,0.35)] p-5 text-center">
          <p className="max-w-xs rounded-[var(--radius-lg)] bg-white px-4 py-3 text-base font-bold text-[var(--color-slate-900)] shadow-[var(--shadow-card)]">
            Rotate your tablet for the best experience.
          </p>
        </div>
      }
    >
      <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#d6f0ff_0%,#f0fbff_100%)]">
        <div className="absolute -left-8 top-20 h-24 w-24 rounded-full bg-[rgba(250,204,21,0.35)] blur-lg" />
        <div className="absolute -right-10 bottom-28 h-32 w-32 rounded-full bg-[rgba(74,222,128,0.3)] blur-lg" />

        <motion.button
          type="button"
          className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-yellow-300)] text-6xl shadow-[var(--shadow-soft)]"
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          aria-label="Star button placeholder"
        >
          ⭐
        </motion.button>
      </div>
    </GameShell>
  );
}
