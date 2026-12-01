import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export interface SceneSfxCue {
  from: number;
  src: string;
  durationInFrames: number;
  volume: number;
}

interface SceneAudioProps {
  voFile: string;
  enableAudio?: boolean;
  includeEntryWhoosh?: boolean;
  sfxCues?: SceneSfxCue[];
}

export const SceneAudio: React.FC<SceneAudioProps> = ({
  voFile,
  enableAudio = true,
  includeEntryWhoosh = true,
  sfxCues = [],
}) => {
  if (!enableAudio) {
    return null;
  }

  return (
    <>
      <Sequence from={0}>
        <Audio src={staticFile(`audio/exception-handling/${voFile}`)} volume={1} />
      </Sequence>

      {includeEntryWhoosh && (
        <Sequence from={0} durationInFrames={14}>
          <Audio src={staticFile("audio/autobrief/sfx/whoosh.wav")} volume={0.2} />
        </Sequence>
      )}

      {sfxCues.map((cue, idx) => (
        <Sequence key={idx} from={cue.from} durationInFrames={cue.durationInFrames}>
          <Audio src={staticFile(cue.src)} volume={cue.volume} />
        </Sequence>
      ))}
    </>
  );
};
