"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cardHover, cn, focusRingClass } from "@/lib/ui";
import type { AgeBadge, ProgressState } from "@/lib/ui";

type GameCardProps = {
  title: string;
  description?: string;
  href?: string;
  disabled?: boolean;
  thumbnail?: ReactNode;
  ageBadge?: AgeBadge;
  progress?: ProgressState;
  onPress?: () => void;
};

const toProgressPercent = (progress: ProgressState): number => {
  if (progress.total <= 0) {
    return 0;
  }

  return Math.min(100, Math.max(0, (progress.current / progress.total) * 100));
};

export function GameCard({
  title,
  description,
  href,
  disabled = false,
  thumbnail,
  ageBadge,
  progress,
  onPress,
}: GameCardProps) {
  const content = (
    <motion.article
      className={cn(
        "relative flex min-h-40 w-full flex-col gap-3 rounded-[var(--radius-lg)] bg-white p-4 text-left shadow-[var(--shadow-card)]",
        "select-none touch-manipulation",
        disabled && "opacity-75",
      )}
      {...(disabled ? {} : cardHover)}
    >
      {thumbnail ? (
        <div className="h-24 w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-sky-100)]">
          {thumbnail}
        </div>
      ) : null}

      <div className="flex items-start justify-between gap-3">
        <h2 className="text-2xl font-black text-[var(--color-slate-900)]">{title}</h2>
        {ageBadge ? (
          <span className="shrink-0 rounded-full bg-[var(--color-yellow-300)] px-3 py-1 text-sm font-bold text-[var(--color-slate-900)]">
            {ageBadge.label}
          </span>
        ) : null}
      </div>

      {description ? <p className="text-base text-[var(--color-slate-700)]">{description}</p> : null}

      {progress ? (
        <div className="mt-auto">
          <p className="mb-1 text-xs font-semibold text-[var(--color-slate-700)]">
            Progress: {progress.current}/{progress.total}
          </p>
          <div className="h-2.5 w-full rounded-full bg-[var(--color-sky-100)]">
            <div
              className="h-full rounded-full bg-[var(--color-green-400)] transition-[width] duration-300"
              style={{ width: `${toProgressPercent(progress)}%` }}
            />
          </div>
        </div>
      ) : null}

      {disabled ? (
        <span className="mt-1 inline-flex w-fit rounded-full bg-[var(--color-coral-400)] px-3 py-1 text-sm font-bold text-white">
          Coming soon
        </span>
      ) : null}
    </motion.article>
  );

  if (disabled) {
    return content;
  }

  if (href) {
    return (
      <Link href={href} className={cn("block", focusRingClass, "rounded-[var(--radius-lg)]")}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onPress}
      className={cn("block w-full rounded-[var(--radius-lg)] text-left", focusRingClass)}
      aria-label={`Open ${title}`}
    >
      {content}
    </button>
  );
}
