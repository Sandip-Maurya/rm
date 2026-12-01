import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { SceneTimings } from "../constants";

interface AudioTrackProps {
  timings: SceneTimings;
}

export const AudioTrack: React.FC<AudioTrackProps> = ({ timings }) => {
  return (
    <>
      <Sequence from={0}>
        <Audio src={staticFile("audio/autobrief/voiceover.wav")} volume={1} />
      </Sequence>

      <Sequence from={timings.intro - 4} durationInFrames={14}>
        <Audio src={staticFile("audio/autobrief/sfx/whoosh.wav")} volume={0.32} />
      </Sequence>

      <Sequence from={timings.intro + timings.trend - 4} durationInFrames={14}>
        <Audio src={staticFile("audio/autobrief/sfx/whoosh.wav")} volume={0.32} />
      </Sequence>

      <Sequence from={timings.intro + timings.trend + 16} durationInFrames={24}>
        <Audio src={staticFile("audio/autobrief/sfx/chime.wav")} volume={0.36} />
      </Sequence>
    </>
  );
};
