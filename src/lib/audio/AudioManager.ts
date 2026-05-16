import { clamp, getSoundKey, resolveLocalizedSound } from "@/lib/audio/utils";
import type {
  AudioEngine,
  AudioPlaybackHandle,
  AudioPlayOptions,
  AudioPreloadReport,
  AudioSnapshot,
  RegisteredSound,
  SoundId,
} from "@/lib/audio/types";

type ActivePlayback = {
  soundId: SoundId;
  stop: () => void;
};

export class AudioManager {
  private static instance: AudioManager | null = null;

  private readonly registry = new Map<string, RegisteredSound>();
  private readonly decodedBuffers = new Map<string, AudioBuffer>();
  private readonly activePlaybacks = new Map<number, ActivePlayback>();
  private readonly stateListeners = new Set<() => void>();

  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;
  private volume = 1;
  private unlocked = false;
  private handleCounter = 0;
  private snapshot: AudioSnapshot = {
    muted: false,
    volume: 1,
    unlocked: false,
    activeCount: 0,
  };

  private constructor() {}

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }

    return AudioManager.instance;
  }

  subscribe = (listener: () => void): (() => void) => {
    this.stateListeners.add(listener);

    return () => {
      this.stateListeners.delete(listener);
    };
  };

  getSnapshot = (): AudioSnapshot => this.snapshot;

  registerSounds(sounds: readonly RegisteredSound[]): void {
    for (const sound of sounds) {
      this.registry.set(getSoundKey(sound), sound);
    }
  }

  async preload(soundIds?: readonly SoundId[], locale?: string): Promise<AudioPreloadReport> {
    const report: AudioPreloadReport = { loaded: [], failed: [] };
    const targetSounds = this.getSoundsToPreload(soundIds, locale);

    await Promise.all(
      targetSounds.map(async (sound) => {
        try {
          await this.loadBuffer(sound.src);
          report.loaded.push(sound.id);
        } catch {
          try {
            await this.preloadWithHtmlAudio(sound.src);
            report.loaded.push(sound.id);
          } catch {
            report.failed.push(sound.id);
          }
        }
      }),
    );

    return report;
  }

  async unlock(): Promise<boolean> {
    if (typeof window === "undefined") {
      return false;
    }

    const context = this.ensureAudioContext();
    if (!context) {
      this.unlocked = true;
      this.emit();
      return true;
    }

    try {
      if (context.state !== "running") {
        await context.resume();
      }

      // Mobile browsers gate audio until user gesture; short silent buffer finalizes unlock.
      const buffer = context.createBuffer(1, 1, 22050);
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(this.ensureMasterGain(context));
      source.start(0);

      this.unlocked = true;
      this.emit();
      return true;
    } catch {
      return false;
    }
  }

  getEngine(): AudioEngine {
    if (typeof window === "undefined") {
      return "none";
    }

    return this.hasWebAudioSupport() ? "webaudio" : "html-audio";
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;

    if (this.masterGain) {
      this.masterGain.gain.value = muted ? 0 : this.volume;
    }

    if (muted) {
      this.stopAll();
    }

    this.emit();
  }

  toggleMuted(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setVolume(volume: number): void {
    this.volume = clamp(volume, 0, 1);

    if (this.masterGain && !this.muted) {
      this.masterGain.gain.value = this.volume;
    }

    this.emit();
  }

  getVolume(): number {
    return this.volume;
  }

  async play(soundId: SoundId, options: AudioPlayOptions = {}): Promise<AudioPlaybackHandle | null> {
    if (this.muted || typeof window === "undefined") {
      return null;
    }

    const sound = resolveLocalizedSound(this.registry, soundId, options.locale);
    if (!sound) {
      return null;
    }

    const allowOverlap = options.allowOverlap ?? sound.allowOverlap ?? true;
    if (!allowOverlap) {
      this.stop(soundId);
    }

    const baseVolume = sound.volume ?? 1;
    const outputVolume = clamp((options.volume ?? 1) * baseVolume, 0, 1);
    const playbackRate = options.playbackRate ?? 1;

    try {
      if (this.hasWebAudioSupport()) {
        return await this.playWithWebAudio(soundId, sound.src, outputVolume, playbackRate);
      }
    } catch {
      // Fallback to HTMLAudioElement when decoding or WebAudio graph setup fails.
    }

    try {
      return await this.playWithHtmlAudio(soundId, sound.src, outputVolume, playbackRate);
    } catch {
      return null;
    }
  }

  stop(soundId?: SoundId): void {
    for (const [handleId, playback] of this.activePlaybacks) {
      if (!soundId || playback.soundId === soundId) {
        playback.stop();
        this.activePlaybacks.delete(handleId);
      }
    }

    this.emit();
  }

  stopAll(): void {
    this.stop();
  }

  dispose(): void {
    this.stopAll();

    if (this.audioContext) {
      void this.audioContext.close();
      this.audioContext = null;
      this.masterGain = null;
    }

    this.decodedBuffers.clear();
    this.registry.clear();
    this.unlocked = false;
    this.emit();
  }

  private emit(): void {
    this.snapshot = {
      muted: this.muted,
      volume: this.volume,
      unlocked: this.unlocked,
      activeCount: this.activePlaybacks.size,
    };

    for (const listener of this.stateListeners) {
      listener();
    }
  }

  private getSoundsToPreload(soundIds?: readonly SoundId[], locale?: string): RegisteredSound[] {
    const allSounds = [...this.registry.values()];

    if (soundIds && soundIds.length > 0) {
      const selected: RegisteredSound[] = [];

      for (const soundId of soundIds) {
        const resolved = resolveLocalizedSound(this.registry, soundId, locale);
        if (resolved) {
          selected.push(resolved);
        }
      }

      return selected;
    }

    return allSounds.filter((sound) => sound.preload !== false);
  }

  private hasWebAudioSupport(): boolean {
    if (typeof window === "undefined") {
      return false;
    }

    return typeof window.AudioContext !== "undefined";
  }

  private ensureAudioContext(): AudioContext | null {
    if (!this.hasWebAudioSupport()) {
      return null;
    }

    if (!this.audioContext) {
      this.audioContext = new window.AudioContext();
    }

    return this.audioContext;
  }

  private ensureMasterGain(context: AudioContext): GainNode {
    if (!this.masterGain) {
      const gain = context.createGain();
      gain.gain.value = this.muted ? 0 : this.volume;
      gain.connect(context.destination);
      this.masterGain = gain;
    }

    return this.masterGain;
  }

  private async loadBuffer(src: string): Promise<AudioBuffer> {
    const cached = this.decodedBuffers.get(src);
    if (cached) {
      return cached;
    }

    const context = this.ensureAudioContext();
    if (!context) {
      throw new Error("WebAudio unsupported");
    }

    const response = await fetch(src);
    if (!response.ok) {
      throw new Error(`Audio fetch failed: ${src}`);
    }

    const data = await response.arrayBuffer();
    const decoded = await context.decodeAudioData(data);
    this.decodedBuffers.set(src, decoded);
    return decoded;
  }

  private async playWithWebAudio(
    soundId: SoundId,
    src: string,
    volume: number,
    playbackRate: number,
  ): Promise<AudioPlaybackHandle> {
    const context = this.ensureAudioContext();
    if (!context) {
      throw new Error("WebAudio unsupported");
    }

    if (context.state !== "running") {
      await context.resume();
    }

    const buffer = await this.loadBuffer(src);
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = playbackRate;

    const gainNode = context.createGain();
    gainNode.gain.value = volume;

    source.connect(gainNode);
    gainNode.connect(this.ensureMasterGain(context));

    const handleId = ++this.handleCounter;
    const stop = () => {
      try {
        source.stop();
      } catch {
        // Ignore stop race when source already ended.
      }
      source.disconnect();
      gainNode.disconnect();
      this.activePlaybacks.delete(handleId);
      this.emit();
    };

    source.onended = () => {
      this.activePlaybacks.delete(handleId);
      this.emit();
    };

    this.activePlaybacks.set(handleId, { soundId, stop });
    source.start(0);
    this.emit();

    return { id: handleId, soundId, stop };
  }

  private async playWithHtmlAudio(
    soundId: SoundId,
    src: string,
    volume: number,
    playbackRate: number,
  ): Promise<AudioPlaybackHandle> {
    const audio = new Audio(src);
    audio.preload = "auto";
    audio.volume = volume * (this.muted ? 0 : this.volume);
    audio.playbackRate = playbackRate;

    const handleId = ++this.handleCounter;
    const cleanup = () => {
      audio.onended = null;
      audio.onerror = null;
      this.activePlaybacks.delete(handleId);
      this.emit();
    };

    const stop = () => {
      audio.pause();
      audio.currentTime = 0;
      cleanup();
    };

    audio.onended = cleanup;
    audio.onerror = cleanup;

    this.activePlaybacks.set(handleId, { soundId, stop });
    await audio.play();
    this.emit();

    return { id: handleId, soundId, stop };
  }

  private preloadWithHtmlAudio(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const audio = new Audio();
      audio.preload = "auto";
      audio.src = src;

      const onCanPlayThrough = () => {
        cleanup();
        resolve();
      };

      const onError = () => {
        cleanup();
        reject(new Error(`Audio preload failed: ${src}`));
      };

      const cleanup = () => {
        audio.removeEventListener("canplaythrough", onCanPlayThrough);
        audio.removeEventListener("error", onError);
      };

      audio.addEventListener("canplaythrough", onCanPlayThrough, { once: true });
      audio.addEventListener("error", onError, { once: true });
      audio.load();
    });
  }
}
