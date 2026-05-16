import type { ReactNode } from "react";

export type UIChildren = {
  children?: ReactNode;
};

export type UITone = "primary" | "secondary" | "success" | "warning";

export type AudioFeedbackEvent = "tap" | "success";

export type AudioFeedbackHooks = {
  onAudioFeedback?: (event: AudioFeedbackEvent) => void;
};

export type AgeBadge = {
  label: string;
};

export type ProgressState = {
  current: number;
  total: number;
};
