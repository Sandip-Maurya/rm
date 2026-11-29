export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const FPS = 30;

/**
 * Exact beat boundaries derived from public/audio/nexus4/voiceover.wav (647 frames @ 30fps):
 * - Scene 1 (Simplex Ribbons):   0..140
 * - Scene 2 (3D Isometric Stage): 140..260
 * - Scene 3 (3D Extruded Bars):   260..568
 * - Scene 4 (Parallax Outro):     568..690 (voice ends 647 + 43f hold)
 */
export const SCENE_STARTS = {
  ambientAi: 0,
  stageShift: 140,
  extrudedBars: 260,
  parallaxOutro: 568,
} as const;

export const SCENE_DURATIONS = {
  ambientAi: 140,
  stageShift: 120,
  extrudedBars: 308,
  parallaxOutro: 122,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.ambientAi +
  SCENE_DURATIONS.stageShift +
  SCENE_DURATIONS.extrudedBars +
  SCENE_DURATIONS.parallaxOutro; // 690 frames (23.0s)

export const KEYNOTE = {
  bg: "#050507",
  surface: "rgba(18, 18, 26, 0.86)",
  border: "rgba(255, 255, 255, 0.12)",
  text: "#FAFAFA",
  muted: "#A1A1AA",
  cyan: "#38BDF8",
  indigo: "#818CF8",
  violet: "#C084FC",
  emerald: "#10B981",
} as const;
