import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.hook; // 220
  const s3 = s2 + SCENE_DURATIONS.dominoCrash; // 608
  const s4 = s3 + SCENE_DURATIONS.syncBoundaries; // 1012
  const s5 = s4 + SCENE_DURATIONS.asyncQueue; // 1345
  const s6 = s5 + SCENE_DURATIONS.crashContained; // 1753

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4, s6 - 4];

  const chimes = [
    98, // Scene 1: Shared Fate boundary reveal
    s3 + 346, // Scene 3: Own Service + Own DB
    s4 + 182, // Scene 4: Gateway returns fast
    s5 + 314, // Scene 5: Blast radius contained
    s6 + 112, // Scene 6: Contained failures
  ];

  const pops = [
    18, // Scene 1: Emails bug focus
    s2 + 190, // Scene 2: Retries flood
    s2 + 315, // Scene 2: Full outage
    s3 + 214, // Scene 3: Auth boundary
    s3 + 270, // Scene 3: Orders boundary
    s4 + 114, // Scene 4: Queue focus
    s5 + 36, // Scene 5: Emails crash again
    s6 + 8, // Scene 6: Separate DBs
    s6 + 63, // Scene 6: Async queues
    s6 + 262, // Scene 6: Comment below
  ];

  return (
    <>
      <Sequence from={0}>
        <Audio
          src={staticFile("audio/god-architecture-short/voiceover.wav")}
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
