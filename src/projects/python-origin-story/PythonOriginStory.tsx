import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SceneAudio } from "./audio/SceneAudio";
import { SCENE_DURATIONS, SFX, THEME } from "./constants";
import {
  Scene01Hook,
  Scene02CwiAbc,
  Scene03WalledGarden,
  Scene04AmoebaGap,
  Scene05Christmas1989,
  Scene06BridgeClarityC,
  Scene07SafetyLaunch1991,
  Scene08PayoffLesson,
} from "./scenes";
import type { PythonOriginStoryProps } from "./types";

export const PythonOriginPart01Hook: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene01Hook />
    <SceneAudio
      voFile="scene01_hook.wav"
      enableAudio={enableAudio}
      includeEntryWhoosh={false}
      sfxCues={[
        { from: 148, src: SFX.whoosh, durationInFrames: 16, volume: 0.14 },
        { from: 706, src: SFX.chime, durationInFrames: 24, volume: 0.12 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginPart02CwiAbc: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene02CwiAbc />
    <SceneAudio
      voFile="scene02_cwi_abc.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 66, src: SFX.pop, durationInFrames: 12, volume: 0.1 },
        { from: 348, src: SFX.chime, durationInFrames: 24, volume: 0.11 },
        { from: 842, src: SFX.chime, durationInFrames: 24, volume: 0.13 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginPart03WalledGarden: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene03WalledGarden />
    <SceneAudio
      voFile="scene03_walled_garden.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 162, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
        { from: 248, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
        { from: 342, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginPart04AmoebaGap: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene04AmoebaGap />
    <SceneAudio
      voFile="scene04_amoeba_gap.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 438, src: SFX.whoosh, durationInFrames: 16, volume: 0.16 },
        { from: 570, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
        { from: 726, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginPart05Christmas1989: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene05Christmas1989 />
    <SceneAudio
      voFile="scene05_christmas_1989.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 650, src: SFX.pop, durationInFrames: 12, volume: 0.14 },
        { from: 902, src: SFX.chime, durationInFrames: 24, volume: 0.13 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginPart06BridgeClarityC: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene06BridgeClarityC />
    <SceneAudio
      voFile="scene06_bridge_clarity_c.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 342, src: SFX.pop, durationInFrames: 12, volume: 0.12 },
        { from: 552, src: SFX.chime, durationInFrames: 24, volume: 0.12 },
        { from: 780, src: SFX.pop, durationInFrames: 12, volume: 0.13 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginPart07SafetyLaunch1991: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene07SafetyLaunch1991 />
    <SceneAudio
      voFile="scene07_safety_launch_1991.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 70, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
        { from: 138, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
        { from: 204, src: SFX.pop, durationInFrames: 12, volume: 0.11 },
        { from: 404, src: SFX.whoosh, durationInFrames: 16, volume: 0.15 },
        { from: 690, src: SFX.chime, durationInFrames: 24, volume: 0.14 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginPart08Payoff: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Scene08PayoffLesson />
    <SceneAudio
      voFile="scene08_payoff_lesson.wav"
      enableAudio={enableAudio}
      sfxCues={[
        { from: 282, src: SFX.chime, durationInFrames: 24, volume: 0.12 },
        { from: 486, src: SFX.chime, durationInFrames: 24, volume: 0.15 },
      ]}
    />
  </AbsoluteFill>
);

export const PythonOriginStory: React.FC<PythonOriginStoryProps> = ({
  enableAudio = true,
}) => (
  <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
    <Series>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.hook}>
        <PythonOriginPart01Hook enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.cwiAbc}>
        <PythonOriginPart02CwiAbc enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.walledGarden}>
        <PythonOriginPart03WalledGarden enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.amoebaGap}>
        <PythonOriginPart04AmoebaGap enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.christmas1989}>
        <PythonOriginPart05Christmas1989 enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.bridgeClarityC}>
        <PythonOriginPart06BridgeClarityC enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.safetyLaunch1991}>
        <PythonOriginPart07SafetyLaunch1991 enableAudio={enableAudio} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={SCENE_DURATIONS.payoffLesson}>
        <PythonOriginPart08Payoff enableAudio={enableAudio} />
      </Series.Sequence>
    </Series>
  </AbsoluteFill>
);
