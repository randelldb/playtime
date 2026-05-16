# Playtime

Educational toddler minigame app (ages 2-5), built with Next.js App Router, TypeScript, TailwindCSS, and Framer Motion.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run format
npm run format:check
```

## Architecture

- `src/components`: reusable UI/layout/feedback/audio components
- `src/games`: isolated game modules and shared game systems
- `src/games/shared/systems`: `GameShell`, `AudioManager`, `RewardSystem`
- `src/styles`: design tokens and global styling
- `src/lib`: shared typed utilities and constants

## Example shared component usage

```tsx
import { FullscreenLayout } from "@/components/layout/FullscreenLayout";
import { GameShell } from "@/games/shared/systems/GameShell";
import { GameState } from "@/games/shared/types/game-state";

export default function ExampleGamePage() {
  return (
    <FullscreenLayout>
      <GameShell title="Example" state={GameState.Playing}>
        <p>Game content</p>
      </GameShell>
    </FullscreenLayout>
  );
}
```
