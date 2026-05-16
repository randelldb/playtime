"use client";

import { useState } from "react";
import { CelebrationOverlay } from "@/components/feedback/CelebrationOverlay";
import { FullscreenLayout } from "@/components/layout/FullscreenLayout";
import { useAudio } from "@/components/audio/useAudio";
import {
  BottomActionBar,
  GameCard,
  GameTitle,
  IconButton,
  LargeButton,
  ProgressDots,
} from "@/components/ui";

export function UIShowcaseScreen() {
  const [celebrating, setCelebrating] = useState(false);
  const audio = useAudio();

  return (
    <FullscreenLayout
      className="pb-28"
      background={
        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_16%,rgba(56,189,248,0.28),transparent_40%),radial-gradient(circle_at_80%_12%,rgba(250,204,21,0.28),transparent_35%),linear-gradient(180deg,#eaf7ff_0%,#f8fcff_100%)]" />
      }
    >
      <CelebrationOverlay active={celebrating} />

      <div className="mx-auto flex w-full max-w-md flex-col gap-4 pt-2">
        <GameTitle title="UI Showcase" subtitle="Shared toddler-first components" />

        <ProgressDots total={5} current={3} />

        <LargeButton
          variant="primary"
          icon="▶"
          onAudioFeedback={() => {
            void audio.play("ui.tap");
          }}
          onClick={() => {
            void audio.play("game.success");
            setCelebrating(true);
            window.setTimeout(() => setCelebrating(false), 700);
          }}
        >
          Play Example
        </LargeButton>

        <div className="grid grid-cols-2 gap-3">
          <LargeButton
            variant="secondary"
            onAudioFeedback={() => {
              void audio.play("ui.tap");
            }}
          >
            Secondary
          </LargeButton>
          <LargeButton
            variant="success"
            onAudioFeedback={() => {
              void audio.play("game.success");
            }}
          >
            Success
          </LargeButton>
          <LargeButton
            variant="warning"
            onAudioFeedback={() => {
              void audio.play("game.retry");
            }}
          >
            Warning
          </LargeButton>
          <LargeButton disabled>Disabled</LargeButton>
        </div>

        <GameCard
          title="Shape Sort"
          description="Match shapes into the right slot."
          href="/games/shape-sort"
          ageBadge={{ label: "2-5" }}
          progress={{ current: 2, total: 5 }}
          thumbnail={<div className="h-full w-full bg-[linear-gradient(135deg,#fde047_0%,#38bdf8_100%)]" />}
        />

        <GameCard
          title="Color Tap"
          description="Tap the requested color bubble."
          disabled
          ageBadge={{ label: "2-5" }}
          thumbnail={<div className="h-full w-full bg-[linear-gradient(135deg,#4ade80_0%,#fb7185_100%)]" />}
        />

        <div className="flex items-center gap-3">
          <IconButton
            label="Home"
            icon="🏠"
            onClick={() => {
              void audio.play("ui.tap");
            }}
          />
          <IconButton
            label={audio.muted ? "Unmute" : "Mute"}
            icon={audio.muted ? "🔇" : "🔊"}
            onClick={() => {
              audio.toggleMuted();
            }}
          />
          <IconButton
            label="Voice prompt"
            icon="🗣"
            onClick={() => {
              void audio.play("voice.prompt.welcome", { locale: "en" });
            }}
          />
        </div>
      </div>

      <BottomActionBar>
        <LargeButton
          variant="success"
          onClick={() => {
            void audio.play("game.celebration");
            setCelebrating(true);
            window.setTimeout(() => setCelebrating(false), 700);
          }}
        >
          Complete
        </LargeButton>
        <IconButton
          label="Retry"
          icon="↺"
          onClick={() => {
            void audio.play("game.retry");
          }}
        />
      </BottomActionBar>
    </FullscreenLayout>
  );
}
