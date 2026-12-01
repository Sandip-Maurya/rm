import type { AutoBriefProps } from "./schema";

export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const FPS = 30;

export const SURFACE = {
  bg: "#0B1120",
  card: "rgba(15, 23, 42, 0.88)",
  border: "rgba(148, 163, 184, 0.2)",
  text: "#F8FAFC",
  muted: "#94A3B8",
} as const;

export interface SceneTimings {
  intro: number;
  trend: number;
  highlights: number;
  total: number;
}

/**
 * Computes exact scene durations:
 * - When enableAudio is true (default Acme Cloud brief), locks to voiceover.wav pause frames.
 * - When enableAudio is false (arbitrary JSON payloads), scales highlights duration dynamically.
 */
export const computeSceneTimings = (props: AutoBriefProps): SceneTimings => {
  if (props.enableAudio !== false) {
    return {
      intro: 107,
      trend: 183,
      highlights: 215,
      total: 505,
    };
  }
  const intro = 90;
  const trend = 150;
  const highlights = 75 + props.highlights.length * 45;
  return {
    intro,
    trend,
    highlights,
    total: intro + trend + highlights,
  };
};
