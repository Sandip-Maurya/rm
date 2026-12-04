import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import { SCENE_DURATIONS, THEME } from "./constants";
import {
  Scene01Hook,
  Scene02Rea,
  Scene03OpenClaw,
  Scene04Remotion,
  Scene05BrowserUse,
  Scene06MarkItDown,
  Scene07Cta,
} from "./scenes";
import type { TopGithubReposShortProps } from "./types";

export const TopGithubReposShort: React.FC<TopGithubReposShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Scene01Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.rea}>
          <Scene02Rea />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.openclaw}>
          <Scene03OpenClaw />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.remotion}>
          <Scene04Remotion />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.browserUse}>
          <Scene05BrowserUse />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.markitdown}>
          <Scene06MarkItDown />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <Scene07Cta />
        </Series.Sequence>
      </Series>

      {enableAudio && <AudioTrack />}
      {showSafeZone && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
