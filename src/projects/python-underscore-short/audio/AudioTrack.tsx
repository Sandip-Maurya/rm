import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.hook; // 216
  const s3 = s2 + SCENE_DURATIONS.throwaway; // 475
  const s4 = s3 + SCENE_DURATIONS.numbers; // 776
  const s5 = s4 + SCENE_DURATIONS.repl; // 1006
  const s6 = s5 + SCENE_DURATIONS.matchCase; // 1266
  const s7 = s6 + SCENE_DURATIONS.naming; // 1604

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4, s6 - 4, s7 - 4];
  const chimes = [
    115, // Hook: "5 Secret Jobs!"
    s2 + 160, // Job 01: *_ unpacking diagram
    s3 + 165, // Job 02: 1000000 vs 1_000_000 comparison
    s4 + 160, // Job 03: REPL outputs 500
    s5 + 100, // Job 04: case _ fallback card
    s6 + 215, // Job 05: __init__ dunder magic peak
    s7 + 32, // CTA card
  ];
  const pops = [s6 + 65, s6 + 135, s7 + 2];

  return (
    <>
      <Sequence from={0}>
        <Audio
          src={staticFile("audio/python-underscore-short/voiceover.wav")}
          volume={1}
        />
      </Sequence>

      {whooshes.map((from) => (
        <Sequence key={`w-${from}`} from={from} durationInFrames={14}>
          <Audio
            src={staticFile("audio/autobrief/sfx/whoosh.wav")}
            volume={0.18}
          />
        </Sequence>
      ))}

      {chimes.map((from) => (
        <Sequence key={`c-${from}`} from={from} durationInFrames={24}>
          <Audio
            src={staticFile("audio/autobrief/sfx/chime.wav")}
            volume={0.15}
          />
        </Sequence>
      ))}

      {pops.map((from) => (
        <Sequence key={`p-${from}`} from={from} durationInFrames={12}>
          <Audio
            src={staticFile("audio/pulseflow/sfx/pop.wav")}
            volume={0.14}
          />
        </Sequence>
      ))}
    </>
  );
};
