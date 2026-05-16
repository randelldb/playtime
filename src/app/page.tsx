import dynamic from "next/dynamic";
import { AudioExamplePanel } from "@/components/audio/AudioExamplePanel";
import { FullscreenLayout } from "@/components/layout/FullscreenLayout";
import { LargeButton } from "@/components/ui/LargeButton";

const GameLibrary = dynamic(() =>
  import("@/components/game/GameLibrary").then((m) => m.GameLibrary),
);

const plannedGames = [
  {
    title: "Shape Sort",
    description: "Drag shapes into matching spots.",
    href: "/games/shape-sort",
    disabled: true,
  },
  {
    title: "Color Tap",
    description: "Tap the requested color bubble.",
    href: "/games/color-tap",
    disabled: false,
  },
] as const;

export default function HomePage() {
  return (
    <FullscreenLayout className="mx-auto w-full max-w-md justify-between">
      <section className="pt-2">
        <p className="inline-flex rounded-full bg-white px-3 py-1 text-sm font-semibold text-[var(--color-slate-700)] shadow-[var(--shadow-card)]">
          Ages 2-5
        </p>
        <h1 className="mt-3 text-4xl font-black leading-tight text-[var(--color-slate-900)]">
          Playtime
        </h1>
        <p className="mt-2 text-lg text-[var(--color-slate-700)]">
          Friendly learning games for little hands.
        </p>
      </section>

      <GameLibrary games={plannedGames} />
      <AudioExamplePanel />

      <section className="mt-6 pb-2">
        <LargeButton variant="secondary" disabled>
          Parent Zone (Soon)
        </LargeButton>
      </section>
    </FullscreenLayout>
  );
}
