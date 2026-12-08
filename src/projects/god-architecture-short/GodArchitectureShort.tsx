import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import { COLORS, SCENE_DURATIONS } from "./constants";
import {
  Scene01Hook,
  Scene02DominoCrash,
  Scene03SyncBoundaries,
  Scene04AsyncQueue,
  Scene05CrashContained,
  Scene06SummaryCta,
} from "./scenes";
import type { GodArchitectureShortProps } from "./types";

export const GodArchitectureShort: React.FC<GodArchitectureShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Scene01Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.dominoCrash}>
          <Scene02DominoCrash />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.syncBoundaries}>
          <Scene03SyncBoundaries />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.asyncQueue}>
          <Scene04AsyncQueue />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.crashContained}>
          <Scene05CrashContained />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.summaryCta}>
          <Scene06SummaryCta />
        </Series.Sequence>
      </Series>

      {enableAudio && <AudioTrack />}
      {showSafeZone && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
