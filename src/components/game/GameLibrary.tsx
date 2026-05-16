"use client";

import { GameCard } from "@/components/ui/GameCard";

export type PlannedGame = {
  title: string;
  description: string;
  href: string;
  disabled?: boolean;
};

type GameLibraryProps = {
  games: readonly PlannedGame[];
};

export function GameLibrary({ games }: GameLibraryProps) {
  return (
    <section className="mt-6 grid gap-4">
      {games.map((game) => (
        <GameCard
          key={game.title}
          title={game.title}
          description={game.description}
          href={game.href}
          {...(game.disabled !== undefined ? { disabled: game.disabled } : {})}
        />
      ))}
    </section>
  );
}
