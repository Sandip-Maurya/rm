import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SceneAudio } from "./audio/SceneAudio";
import { SCENE_DURATIONS, SFX, THEME } from "./constants";
import {
  Scene01Hook,
  Scene02WarshipBlame,
  Scene03SimpleIdea,
  Scene04ShutdownRejection,
  Scene05Blessing,
  Scene06QuietRipple,
  Scene07YearNobodySaw,
  Scene08NoRegrets2050,
} from "./scenes";
import type { SqliteOriginStoryProps } from "./types";

export const SqliteOriginPart01Hook: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene01Hook />
    <SceneAudio
      voFile="scene01_hook.wav"
      enableAudio={enableAudio}
      includeEntryWhoosh={false}
      sfxCues={[
        { from: 200, src: SFX.whoosh, durationInFrames: 16, volume: 0.13 },
        { from: 355, src: SFX.chime, durationInFrames: 24, volume: 0.12 },
        { from: 532, src: SFX.whoosh, durationInFrames: 16, volume: 0.12 },
        { from: 690, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
        { from: 780, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginPart02WarshipBlame: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene02WarshipBlame />
    <SceneAudio
      voFile="scene02_warship_blame.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 184, src: SFX.whoosh, durationInFrames: 16, volume: 0.13 },
        { from: 596, src: SFX.pop, durationInFrames: 12, volume: 0.15 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginPart03SimpleIdea: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene03SimpleIdea />
    <SceneAudio
      voFile="scene03_simple_idea.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 268, src: SFX.whoosh, durationInFrames: 16, volume: 0.13 },
        { from: 396, src: SFX.chime, durationInFrames: 24, volume: 0.13 },
        { from: 618, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
        { from: 672, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginPart04ShutdownRejection: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene04ShutdownRejection />
    <SceneAudio
      voFile="scene04_shutdown_rejection.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 756, src: SFX.chime, durationInFrames: 24, volume: 0.13 },
        { from: 932, src: SFX.pop, durationInFrames: 12, volume: 0.15 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginPart05Blessing: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene05Blessing />
    <SceneAudio
      voFile="scene05_blessing.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 332, src: SFX.whoosh, durationInFrames: 16, volume: 0.12 },
        { from: 645, src: SFX.chime, durationInFrames: 24, volume: 0.13 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginPart06QuietRipple: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene06QuietRipple />
    <SceneAudio
      voFile="scene06_quiet_ripple.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 320, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
        { from: 382, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
        { from: 496, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
        { from: 584, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
        { from: 734, src: SFX.chime, durationInFrames: 24, volume: 0.13 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginPart07YearNobodySaw: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene07YearNobodySaw />
    <SceneAudio
      voFile="scene07_year_nobody_saw.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 136, src: SFX.pop, durationInFrames: 12, volume: 0.1 },
        { from: 174, src: SFX.pop, durationInFrames: 12, volume: 0.1 },
        { from: 212, src: SFX.pop, durationInFrames: 12, volume: 0.1 },
        { from: 946, src: SFX.chime, durationInFrames: 24, volume: 0.15 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginPart08NoRegrets2050: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene08NoRegrets2050 />
    <SceneAudio
      voFile="scene08_no_regrets_2050.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 354, src: SFX.chime, durationInFrames: 24, volume: 0.12 },
        { from: 634, src: SFX.whoosh, durationInFrames: 16, volume: 0.12 },
        { from: 874, src: SFX.chime, durationInFrames: 24, volume: 0.14 },
      ]}
    />
  </AbsoluteFill>
);

export const SqliteOriginStory: React.FC<SqliteOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Series>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
        <SqliteOriginPart01Hook enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.warshipBlame}>
        <SqliteOriginPart02WarshipBlame enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.simpleIdea}>
        <SqliteOriginPart03SimpleIdea enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.shutdownRejection}>
        <SqliteOriginPart04ShutdownRejection enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.blessing}>
        <SqliteOriginPart05Blessing enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.quietRipple}>
        <SqliteOriginPart06QuietRipple enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.yearNobodySaw}>
        <SqliteOriginPart07YearNobodySaw enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.noRegrets2050}>
        <SqliteOriginPart08NoRegrets2050 enableAudio={enableAudio} />
      </Series.Sequence>
    </Series>
  </AbsoluteFill>
);
