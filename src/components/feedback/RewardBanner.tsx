import type { RewardResult } from "@/games/shared/systems/RewardSystem";

type RewardBannerProps = {
  reward: RewardResult;
};

export function RewardBanner({ reward }: RewardBannerProps) {
  return (
    <div className="rounded-[var(--radius-md)] bg-[var(--color-green-400)] px-4 py-3 text-base font-semibold text-[var(--color-slate-900)]">
      {reward.message}
    </div>
  );
}
