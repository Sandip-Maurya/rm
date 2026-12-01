import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SCENE_DURATIONS, THEME } from "./constants";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import {
  Scene01Hook,
  Scene02Specific,
  Scene03Else,
  Scene04FinallyRaise,
  Scene05Cta,
} from "./scenes";
import type { PythonExceptionShortProps } from "./types";

export const PythonExceptionShort: React.FC<PythonExceptionShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Scene01Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.specific}>
          <Scene02Specific />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.elseBlock}>
          <Scene03Else />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.finallyRaise}>
          <Scene04FinallyRaise />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <Scene05Cta />
        </Series.Sequence>
      </Series>

      {enableAudio && <AudioTrack />}
      {showSafeZone && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
