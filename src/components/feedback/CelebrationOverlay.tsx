"use client";

import { AnimatePresence, motion } from "framer-motion";
import { celebrateTransition, cn } from "@/lib/ui";

type CelebrationOverlayProps = {
  active: boolean;
  message?: string;
  showStars?: boolean;
  showConfetti?: boolean;
  className?: string;
};

const confettiPieces = Array.from({ length: 10 }, (_, i) => i);

export function CelebrationOverlay({
  active,
  message = "Great job!",
  showStars = true,
  showConfetti = true,
  className,
}: CelebrationOverlayProps) {
  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className={cn(
            "pointer-events-none absolute inset-0 z-40 flex items-center justify-center overflow-hidden",
            className,
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-live="polite"
        >
          <motion.div
            className="rounded-[var(--radius-xl)] bg-white/95 px-6 py-4 text-xl font-black text-[var(--color-slate-900)] shadow-[var(--shadow-soft)]"
            initial={{ y: 10, scale: 0.95 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 8, scale: 0.97 }}
            transition={celebrateTransition}
          >
            {message}
          </motion.div>

          {showStars ? (
            <motion.div
              className="absolute left-1/2 top-1/2 text-4xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 0.45 }}
              aria-hidden
            >
              ⭐
            </motion.div>
          ) : null}

          {showConfetti
            ? confettiPieces.map((piece) => (
                <motion.span
                  key={piece}
                  className="absolute h-2 w-2 rounded-full bg-[var(--color-yellow-300)]"
                  style={{ left: `${10 + piece * 8}%`, top: "20%" }}
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ y: 140 + ((piece % 3) * 24), opacity: 0 }}
                  transition={{ duration: 0.7, delay: piece * 0.03 }}
                  aria-hidden
                />
              ))
            : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
