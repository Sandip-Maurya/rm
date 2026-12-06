import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { AudioTrack } from "./audio/AudioTrack";
import { SafeZoneGuide } from "./components/SafeZoneGuide";
import { SCENE_DURATIONS, THEME } from "./constants";
import {
  Scene01Hook,
  Scene02GitDiagram,
  Scene03Crawl4AI,
  Scene04FastMCP,
  Scene05Tldraw,
  Scene06Marimo,
  Scene07Cta,
} from "./scenes";
import type { TopGithubReposPart2ShortProps } from "./types";

export const TopGithubReposPart2Short: React.FC<TopGithubReposPart2ShortProps> = ({
  enableAudio = true,
  showSafeZone = false,
  fastMcpVariant = "plugin-bus",
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Scene01Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.gitDiagram}>
          <Scene02GitDiagram />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.crawl4ai}>
          <Scene03Crawl4AI />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.fastmcp}>
          <Scene04FastMCP diagramVariant={fastMcpVariant} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.tldraw}>
          <Scene05Tldraw />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.marimo}>
          <Scene06Marimo />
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
