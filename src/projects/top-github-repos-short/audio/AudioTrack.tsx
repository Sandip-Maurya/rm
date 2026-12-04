import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.hook; // 231
  const s3 = s2 + SCENE_DURATIONS.rea; // 561
  const s4 = s3 + SCENE_DURATIONS.openclaw; // 861
  const s5 = s4 + SCENE_DURATIONS.remotion; // 1219
  const s6 = s5 + SCENE_DURATIONS.browserUse; // 1511
  const s7 = s6 + SCENE_DURATIONS.markitdown; // 1818

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4, s6 - 4, s7 - 4];
  const chimes = [
    76, // Hook: "WAIT—"
    s2 + 127, // REA: "Zero source code?"
    s3 + 225, // OpenClaw: "writes its own skills"
    s4 + 168, // Remotion: "Even wilder?"
    s5 + 203, // Browser Use: "killing brittle scrapers"
    s6 + 177, // MarkItDown: "one command turns all of it..."
    s7 + 12, // CTA recap
  ];
  const pops = [s6 + 83, s6 + 116, s6 + 145, s7 + 80];

  return (
    <>
      <Sequence from={0}>
        <Audio
          src={staticFile("audio/top-github-repos-short/voiceover.wav")}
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
            volume={0.14}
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
