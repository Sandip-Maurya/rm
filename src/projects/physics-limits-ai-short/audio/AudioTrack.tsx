import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { PART1_TOTAL_FRAMES, SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.hook; // 581
  const s3 = s2 + SCENE_DURATIONS.wallsOverview; // 698
  const s4 = s3 + SCENE_DURATIONS.tunneling; // 1207
  const s5 = s4 + SCENE_DURATIONS.memoryWall; // 1746
  const s6 = PART1_TOTAL_FRAMES; // 2092
  const s7 = s6 + SCENE_DURATIONS.landauer; // 3165
  const s8 = s7 + SCENE_DURATIONS.lightBlackHole; // 3939

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4, s6 - 4, s7 - 4, s8 - 4];

  const pops = [
    185, // Scene 01: 256-bit bank app lock
    510, // Scene 01: 20 million Suns reveal
    s2 + 10, // Scene 02: Wall 01
    s2 + 24, // Scene 02: Wall 02 locked
    s2 + 38, // Scene 02: Wall 03 locked
    s2 + 52, // Scene 02: Wall 04 locked
    s2 + 66, // Scene 02: Wall 05 locked
    s3 + 310, // Scene 03: Switch OFF / Bulb ON
    s4 + 270, // Scene 04: 1000x energy bars
    s5 + 170, // Scene 05: 100 W/cm2 reactor core
    s6 + 150, // Scene 06: 1 -> 0 bit erase
    s6 + 610, // Scene 06: 3.5e54 vs 1.8e47
    s7 + 160, // Scene 07: 8-hour light delay
    s8 + 380, // Scene 08: Comment below CTA
  ];

  const chimes = [
    495, // Scene 01: 20M Suns payoff
    s6 + 980, // Scene 06: 20M Suns Landauer payoff
    s7 + 515, // Scene 07: Black hole collapse snap
    s8 + 185, // Scene 08: 20W brain twist
  ];

  return (
    <>
      <Sequence from={0}>
        <Audio
          src={staticFile("audio/physics-limits-ai-short/part1.wav")}
          volume={1}
        />
      </Sequence>

      <Sequence from={PART1_TOTAL_FRAMES}>
        <Audio
          src={staticFile("audio/physics-limits-ai-short/part2.wav")}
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
            volume={0.13}
          />
        </Sequence>
      ))}
    </>
  );
};
