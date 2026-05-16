export type RewardLevel = "small" | "big";

export type RewardResult = {
  level: RewardLevel;
  message: string;
};

export class RewardSystem {
  getReward(comboCount: number): RewardResult {
    if (comboCount >= 3) {
      return { level: "big", message: "Amazing!" };
    }

    return { level: "small", message: "Great job!" };
  }
}
