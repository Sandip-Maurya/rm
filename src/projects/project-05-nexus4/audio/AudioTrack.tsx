import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SCENE_STARTS } from "../constants";

export const AudioTrack: React.FC = () => {
  return (
    <>
      {/* Single-shot Dylan Keynote Voiceover */}
      <Sequence from={0}>
        <Audio src={staticFile("audio/nexus4/voiceover.wav")} volume={1} />
      </Sequence>

      {/* Intro Shimmer */}
      <Sequence from={4} durationInFrames={30}>
        <Audio src={staticFile("audio/nexus4/sfx/shimmer.wav")} volume={0.38} />
      </Sequence>

      {/* 3D Isometric Stage Shift */}
      <Sequence from={SCENE_STARTS.stageShift + 24} durationInFrames={18}>
        <Audio src={staticFile("audio/nexus4/sfx/stage_shift.wav")} volume={0.48} />
      </Sequence>

      {/* Transition Whooshes */}
      <Sequence from={SCENE_STARTS.extrudedBars - 3} durationInFrames={14}>
        <Audio src={staticFile("audio/nexus4/sfx/whoosh.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={SCENE_STARTS.parallaxOutro - 3} durationInFrames={14}>
        <Audio src={staticFile("audio/nexus4/sfx/whoosh.wav")} volume={0.32} />
      </Sequence>

      {/* Outro Shimmer */}
      <Sequence from={SCENE_STARTS.parallaxOutro + 6} durationInFrames={30}>
        <Audio src={staticFile("audio/nexus4/sfx/shimmer.wav")} volume={0.38} />
      </Sequence>
    </>
  );
};
