import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SFX } from "../constants";
import type { SfxCue } from "../types";

interface SceneAudioProps {
  voFile: string;
  enableAudio?: boolean;
  includeEntryWhoosh?: boolean;
  sfxCues?: SfxCue[];
}

export const SceneAudio: React.FC<SceneAudioProps> = ({
  voFile,
  enableAudio = true,
  includeEntryWhoosh = true,
  sfxCues = [],
}) => {
  if (!enableAudio) return null;

  return (
    <>
      {includeEntryWhoosh && (
        <Sequence from={0} durationInFrames={16}>
          <Audio src={staticFile(SFX.whoosh)} volume={0.13} />
        </Sequence>
      )}

      <Sequence from={8}>
        <Audio
          src={staticFile(`audio/sqlite-origin-story/${voFile}`)}
          volume={1}
        />
      </Sequence>

      {sfxCues.map((cue, index) => (
        <Sequence
          key={`${cue.src}-${cue.from}-${index}`}
          from={cue.from}
          durationInFrames={cue.durationInFrames}
        >
          <Audio src={staticFile(cue.src)} volume={cue.volume ?? 0.13} />
        </Sequence>
      ))}
    </>
  );
};
