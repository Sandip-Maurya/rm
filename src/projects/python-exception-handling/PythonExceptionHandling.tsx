import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SCENE_DURATIONS, THEME } from "./constants";
import { SceneAudio } from "./audio/SceneAudio";
import {
  Scene01Hook,
  Scene02Hierarchy,
  Scene03SpecificVsGeneral,
  Scene04ElseBlock,
  Scene05FinallyBlock,
  Scene06RaiseAndChain,
  Scene07ChecklistOutro,
} from "./scenes";
import type { ExceptionHandlingProps } from "./types";

const CHIME = "audio/autobrief/sfx/chime.wav";

export const Part01Hook: React.FC<ExceptionHandlingProps> = ({ enableAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene01Hook />
    <SceneAudio
      voFile="scene01_hook.wav"
      enableAudio={enableAudio}
      includeEntryWhoosh={false}
      sfxCues={[
        { from: 360, src: CHIME, durationInFrames: 24, volume: 0.16 },
        { from: 915, src: CHIME, durationInFrames: 24, volume: 0.18 },
      ]}
    />
  </AbsoluteFill>
);

export const Part02Hierarchy: React.FC<ExceptionHandlingProps> = ({ enableAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene02Hierarchy />
    <SceneAudio
      voFile="scene02_hierarchy.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 375, src: CHIME, durationInFrames: 24, volume: 0.16 },
        { from: 595, src: CHIME, durationInFrames: 24, volume: 0.18 },
      ]}
    />
  </AbsoluteFill>
);

export const Part03Specific: React.FC<ExceptionHandlingProps> = ({ enableAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene03SpecificVsGeneral />
    <SceneAudio
      voFile="scene03_specific_vs_general.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 525, src: CHIME, durationInFrames: 24, volume: 0.15 },
        { from: 905, src: CHIME, durationInFrames: 24, volume: 0.18 },
      ]}
    />
  </AbsoluteFill>
);

export const Part04Else: React.FC<ExceptionHandlingProps> = ({ enableAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene04ElseBlock />
    <SceneAudio
      voFile="scene04_else_block.wav"
      enableAudio={enableAudio}
      sfxCues={[{ from: 396, src: CHIME, durationInFrames: 24, volume: 0.18 }]}
    />
  </AbsoluteFill>
);

export const Part05Finally: React.FC<ExceptionHandlingProps> = ({ enableAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene05FinallyBlock />
    <SceneAudio
      voFile="scene05_finally_block.wav"
      enableAudio={enableAudio}
      sfxCues={[{ from: 510, src: CHIME, durationInFrames: 24, volume: 0.18 }]}
    />
  </AbsoluteFill>
);

export const Part06Raise: React.FC<ExceptionHandlingProps> = ({ enableAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene06RaiseAndChain />
    <SceneAudio
      voFile="scene06_raise_and_chain.wav"
      enableAudio={enableAudio}
      sfxCues={[{ from: 540, src: CHIME, durationInFrames: 24, volume: 0.18 }]}
    />
  </AbsoluteFill>
);

export const Part07Outro: React.FC<ExceptionHandlingProps> = ({ enableAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene07ChecklistOutro />
    <SceneAudio
      voFile="scene07_outro.wav"
      enableAudio={enableAudio}
      sfxCues={[{ from: 540, src: CHIME, durationInFrames: 24, volume: 0.2 }]}
    />
  </AbsoluteFill>
);

export const PythonExceptionHandling: React.FC<ExceptionHandlingProps> = ({
  enableAudio = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <Part01Hook enableAudio={enableAudio} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.hierarchy}>
          <Part02Hierarchy enableAudio={enableAudio} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.specificVsGeneral}>
          <Part03Specific enableAudio={enableAudio} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.elseBlock}>
          <Part04Else enableAudio={enableAudio} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.finallyBlock}>
          <Part05Finally enableAudio={enableAudio} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.raiseAndChain}>
          <Part06Raise enableAudio={enableAudio} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.checklistOutro}>
          <Part07Outro enableAudio={enableAudio} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
