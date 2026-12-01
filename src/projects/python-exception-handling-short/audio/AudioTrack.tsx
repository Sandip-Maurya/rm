import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.hook;
  const s3 = s2 + SCENE_DURATIONS.specific;
  const s4 = s3 + SCENE_DURATIONS.elseBlock;
  const s5 = s4 + SCENE_DURATIONS.finallyRaise;

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4];
  const chimes = [377, s2 + 271, s3 + 170, s4 + 115, s4 + 285, s5 + 18];

  return (
    <>
      <Sequence from={0}>
        <Audio src={staticFile("audio/exception-handling-short/voiceover.wav")} volume={1} />
      </Sequence>

      {whooshes.map((from) => (
        <Sequence key={`w-${from}`} from={from} durationInFrames={14}>
          <Audio src={staticFile("audio/autobrief/sfx/whoosh.wav")} volume={0.22} />
        </Sequence>
      ))}

      {chimes.map((from) => (
        <Sequence key={`c-${from}`} from={from} durationInFrames={24}>
          <Audio src={staticFile("audio/autobrief/sfx/chime.wav")} volume={0.16} />
        </Sequence>
      ))}
    </>
  );
};
