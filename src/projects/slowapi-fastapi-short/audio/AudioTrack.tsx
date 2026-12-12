import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { PART1_FRAMES, PART2_START_FRAME, SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.problem; // 476
  const s3 = s2 + SCENE_DURATIONS.solution; // 852
  const s4 = PART2_START_FRAME; // 1569
  const s5 = s4 + SCENE_DURATIONS.featuresKeys; // 2192
  const s6 = s5 + SCENE_DURATIONS.redisHeaders; // 2557
  const s7 = s6 + SCENE_DURATIONS.tradeOffs; // 3230

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4, s6 - 4, s7 - 4];

  const chimes = [
    s2 + 150, // Scene 2: SlowAPI shield snaps in
    s3 + 445, // Scene 3: @limiter.limit decorator
    s5 + 36, // Scene 5: 429 Headers card
    s6 + 285, // Scene 6: Redis unifies workers
    s7 + 120, // Scene 7: Layered verdict
  ];

  const pops = [
    223, // Scene 1: Flood & AI burn triggers
    s2 + 230, // Scene 2: 429 Too Many Requests toast
    s3 + 115, // Scene 3: pip install slowapi
    s3 + 220, // Scene 3: Limiter + app.state
    s3 + 595, // Scene 3: request: Request callout
    s4 + 100, // Scene 4: Per-route limit vs exempt
    s4 + 310, // Scene 4: Custom key_func switch
    s6 + 375, // Scene 6: DDoS hits Python layer
    s7 + 335, // Scene 7: Comment below CTA
  ];

  return (
    <>
      <Sequence from={0} durationInFrames={PART1_FRAMES}>
        <Audio src={staticFile("audio/slowapi-fastapi-short/part1.wav")} volume={1} />
      </Sequence>

      <Sequence from={PART2_START_FRAME}>
        <Audio src={staticFile("audio/slowapi-fastapi-short/part2.wav")} volume={1} />
      </Sequence>

      {whooshes.map((from) => (
        <Sequence key={`w-${from}`} from={from} durationInFrames={14}>
          <Audio src={staticFile("audio/pulseflow/sfx/whoosh.wav")} volume={0.18} />
        </Sequence>
      ))}

      {chimes.map((from) => (
        <Sequence key={`c-${from}`} from={from} durationInFrames={24}>
          <Audio src={staticFile("audio/pulseflow/sfx/chime.wav")} volume={0.14} />
        </Sequence>
      ))}

      {pops.map((from) => (
        <Sequence key={`p-${from}`} from={from} durationInFrames={12}>
          <Audio src={staticFile("audio/pulseflow/sfx/pop.wav")} volume={0.16} />
        </Sequence>
      ))}
    </>
  );
};
