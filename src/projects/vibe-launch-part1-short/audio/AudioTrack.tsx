import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.hook; // 198
  const s3 = s2 + SCENE_DURATIONS.mobile; // 675
  const s4 = s3 + SCENE_DURATIONS.errorPages; // 1087
  const s5 = s4 + SCENE_DURATIONS.branding; // 1508
  const s6 = s5 + SCENE_DURATIONS.analyticsLegal; // 1908
  const s7 = s6 + SCENE_DURATIONS.envSecrets; // 2397

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4, s6 - 4, s7 - 4];

  const chimes = [
    s2 + 313, // Check 1: Mobile fixed
    s3 + 232, // Check 2: Custom 404 reveal
    s4 + 312, // Check 3: Rich OG card
    s5 + 315, // Check 4: Analytics & legal ready
    s6 + 375, // Check 5: 0 secrets exposed
  ];

  const pops = [
    72, // Scene 1: Hold up stamp
    112, // Scene 1: Checklist reveal
    s2 + 188, // Scene 2: Phone shrink
    s3 + 145, // Scene 3: Blank white crash
    s4 + 132, // Scene 4: Custom domain
    s4 + 242, // Scene 4: OG preview card
    s5 + 218, // Scene 5: Privacy check
    s5 + 258, // Scene 5: Terms check
    s7 + 104, // Scene 7: Part 2 teaser
  ];

  return (
    <>
      <Sequence from={0}>
        <Audio
          src={staticFile("audio/vibe-launch-part1-short/voiceover.wav")}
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
