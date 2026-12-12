import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import { COLORS, SCENE_DURATIONS } from "./constants";
import {
  Scene01Problem,
  Scene02Solution,
  Scene03InstallSetup,
  Scene04FeaturesKeys,
  Scene05RedisHeaders,
  Scene06TradeOffs,
  Scene07VerdictCta,
} from "./scenes";
import type { SlowApiShortProps } from "./types";

export const SlowApiFastApiShort: React.FC<SlowApiShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.problem}>
          <Scene01Problem />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.solution}>
          <Scene02Solution />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.installSetup}>
          <Scene03InstallSetup />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.featuresKeys}>
          <Scene04FeaturesKeys />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.redisHeaders}>
          <Scene05RedisHeaders />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.tradeOffs}>
          <Scene06TradeOffs />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.verdictCta}>
          <Scene07VerdictCta />
        </Series.Sequence>
      </Series>

      {enableAudio && <AudioTrack />}
      {showSafeZone && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
