import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SCENE_DURATIONS } from "../constants";

export const AudioTrack: React.FC = () => {
  const s2 = SCENE_DURATIONS.hook; // 133
  const s3 = s2 + SCENE_DURATIONS.gitDiagram; // 431
  const s4 = s3 + SCENE_DURATIONS.crawl4ai; // 712
  const s5 = s4 + SCENE_DURATIONS.fastmcp; // 947
  const s6 = s5 + SCENE_DURATIONS.tldraw; // 1236
  const s7 = s6 + SCENE_DURATIONS.marimo; // 1490

  const whooshes = [s2 - 4, s3 - 4, s4 - 4, s5 - 4, s6 - 4, s7 - 4];
  const chimes = [
    44, // Hook: "Wait!"
    s2 + 67, // GitDiagram: "Replace github.com..."
    s3 + 78, // Crawl4AI: "Turn messy websites..."
    s4 + 79, // FastMCP: "Expose your Python functions..."
    s5 + 86, // tldraw: "Build an infinite canvas..."
    s6 + 132, // Marimo: "Change one slider..."
    s7 + 12, // CTA recap
  ];
  const pops = [57, s2 + 181, s5 + 150, s6 + 75, s7 + 69];

  return (
    <>
      <Sequence from={0}>
        <Audio
          src={staticFile("audio/top-github-repos-part2-short/voiceover.wav")}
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
