import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SCENE_DURATIONS, THEME } from "./constants";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import {
  Scene01Hook,
  Scene02Throwaway,
  Scene03Numbers,
  Scene04Repl,
  Scene05MatchCase,
  Scene06Naming,
  Scene07Cta,
} from "./scenes";
import type { PythonUnderscoreShortProps } from "./types";

export const PythonUnderscoreShort: React.FC<PythonUnderscoreShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Scene01Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.throwaway}>
          <Scene02Throwaway />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.numbers}>
          <Scene03Numbers />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.repl}>
          <Scene04Repl />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.matchCase}>
          <Scene05MatchCase />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.naming}>
          <Scene06Naming />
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
