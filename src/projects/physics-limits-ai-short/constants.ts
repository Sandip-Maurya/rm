export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene boundaries derived from ffprobe + ffmpeg silencedetect on:
 * - public/audio/physics-limits-ai-short/part1.wav (69.52s = 2086f -> slot 2092f)
 * - public/audio/physics-limits-ai-short/part2.wav (75.84s = 2275f -> slot 2310f)
 *
 * Part 1 cuts:
 * - Scene 01 (Hook):          0 ..  581 (19.37s) — "...20 million Suns."
 * - Scene 02 (WallsOverview): 581 ..  698 ( 3.90s) — "Here are the 5 physics walls..."
 * - Scene 03 (Tunneling):     698 .. 1207 (16.97s) — "Wall 1: quantum tunneling... bulb stays on."
 * - Scene 04 (MemoryWall):   1207 .. 1746 (17.97s) — "Wall 2: the memory wall... math itself."
 * - Scene 05 (HeatWall):     1746 .. 2092 (11.53s) — "Wall 3: the heat wall... silicon melts."
 *
 * Part 2 cuts (starts at frame 2092):
 * - Scene 06 (Landauer):       2092 .. 3165 (35.77s) — "Wall 4: Landauer's limit... just to count."
 * - Scene 07 (LightBlackHole): 3165 .. 3939 (25.80s) — "Wall 5: speed of light... 10^-16s."
 * - Scene 08 (BrainTwist):     3939 .. 4402 (15.43s) — "20W light bulb... Comment below."
 */
export const SCENE_DURATIONS = {
  hook: 581,
  wallsOverview: 117,
  tunneling: 509,
  memoryWall: 539,
  heatWall: 346,
  landauer: 1073,
  lightBlackHole: 774,
  brainTwist: 463,
} as const;

export const PART1_TOTAL_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.wallsOverview +
  SCENE_DURATIONS.tunneling +
  SCENE_DURATIONS.memoryWall +
  SCENE_DURATIONS.heatWall; // 2092 frames (69.73s)

export const TOTAL_DURATION_IN_FRAMES =
  PART1_TOTAL_FRAMES +
  SCENE_DURATIONS.landauer +
  SCENE_DURATIONS.lightBlackHole +
  SCENE_DURATIONS.brainTwist; // 4402 frames (146.73s)

export const SAFE_ZONE = {
  top: 120,
  bottom: 330,
  left: 48,
  right: 125,
  contentWidth: 907,
  centerX: 502,
} as const;

export const COLORS = {
  bg: "#060B18",
  surface: "#0F172A",
  surfaceElevated: "#151F36",
  border: "rgba(148, 163, 184, 0.24)",
  gridDot: "rgba(148, 163, 184, 0.14)",
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  sky: "#38BDF8",
  skyLight: "#7DD3FC",
  indigo: "#818CF8",
  violet: "#A855F7",
  emerald: "#10B981",
  emeraldLight: "#6EE7B7",
  coral: "#F43F5E",
  coralLight: "#FDA4AF",
  amber: "#F59E0B",
  amberLight: "#FDE68A",
} as const;

export const FONT = {
  sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
} as const;
