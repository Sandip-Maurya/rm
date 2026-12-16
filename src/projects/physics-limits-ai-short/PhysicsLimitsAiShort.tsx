import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import { COLORS, SCENE_DURATIONS } from "./constants";
import {
  Scene01Hook,
  Scene02WallsOverview,
  Scene03Tunneling,
  Scene04MemoryWall,
  Scene05HeatWall,
  Scene06Landauer,
  Scene07LightBlackHole,
  Scene08BrainTwist,
} from "./scenes";
import type { PhysicsLimitsAiShortProps } from "./types";

export const PhysicsLimitsAiShort: React.FC<PhysicsLimitsAiShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Scene01Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.wallsOverview}>
          <Scene02WallsOverview />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.tunneling}>
          <Scene03Tunneling />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.memoryWall}>
          <Scene04MemoryWall />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.heatWall}>
          <Scene05HeatWall />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.landauer}>
          <Scene06Landauer />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.lightBlackHole}>
          <Scene07LightBlackHole />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.brainTwist}>
          <Scene08BrainTwist />
        </Series.Sequence>
      </Series>

      {enableAudio && <AudioTrack />}
      {showSafeZone && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
