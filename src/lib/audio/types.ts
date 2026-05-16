export type AudioCategory =
  | "success"
  | "retry"
  | "uiTap"
  | "voicePrompt"
  | "celebration";

export type AudioPlaybackKind = "sfx" | "voice";

export type AudioEngine = "webaudio" | "html-audio" | "none";

export type SoundId = string;

export type RegisteredSound = {
  id: SoundId;
  category: AudioCategory;
  src: string;
  preload?: boolean;
  allowOverlap?: boolean;
  volume?: number;
  kind?: AudioPlaybackKind;
  locale?: string;
};

export type AudioPlayOptions = {
  volume?: number;
  playbackRate?: number;
  allowOverlap?: boolean;
  locale?: string;
};

export type AudioPreloadReport = {
  loaded: string[];
  failed: string[];
};

export type AudioSnapshot = {
  muted: boolean;
  volume: number;
  unlocked: boolean;
  activeCount: number;
};

export type AudioPlaybackHandle = {
  id: number;
  soundId: SoundId;
  stop: () => void;
};
