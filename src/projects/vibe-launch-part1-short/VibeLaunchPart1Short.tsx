import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import { COLORS, SCENE_DURATIONS } from "./constants";
import {
  Scene01Hook,
  Scene02Mobile,
  Scene03ErrorPages,
  Scene04Branding,
  Scene05AnalyticsLegal,
  Scene06EnvSecrets,
  Scene07Outro,
} from "./scenes";
import type { VibeLaunchPart1ShortProps } from "./types";

export const VibeLaunchPart1Short: React.FC<VibeLaunchPart1ShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Scene01Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.mobile}>
          <Scene02Mobile />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.errorPages}>
          <Scene03ErrorPages />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.branding}>
          <Scene04Branding />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.analyticsLegal}>
          <Scene05AnalyticsLegal />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.envSecrets}>
          <Scene06EnvSecrets />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.outro}>
          <Scene07Outro />
        </Series.Sequence>
      </Series>

      {enableAudio && <AudioTrack />}
      {showSafeZone && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
