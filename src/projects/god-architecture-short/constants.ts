export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from pause midpoints in
 * public/audio/god-architecture-short/voiceover.wav
 * (68.57s / 2057 frames @ 30 FPS + 24f tail hold = 2081 frames = 69.37s):
 * - Scene 1 (Hook):           0 ..  220 ( 7.33s) — "One tiny email bug ... happens every day."
 * - Scene 2 (DominoCrash):  220 ..  608 (12.93s) — "Here's why ... taking everything down."
 * - Scene 3 (SyncBounds):   608 .. 1012 (13.47s) — "The fix? ... each with its own database."
 * - Scene 4 (AsyncQueue):  1012 .. 1345 (11.10s) — "Next, never send ... in the background."
 * - Scene 5 (Contained):   1345 .. 1753 (13.60s) — "Now watch ... never crosses the boundary."
 * - Scene 6 (SummaryCta):  1753 .. 2081 (10.93s) — "Separate databases ... Comment below!"
 */
export const SCENE_DURATIONS = {
  hook: 220,
  dominoCrash: 388,
  syncBoundaries: 404,
  asyncQueue: 333,
  crashContained: 408,
  summaryCta: 328,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.dominoCrash +
  SCENE_DURATIONS.syncBoundaries +
  SCENE_DURATIONS.asyncQueue +
  SCENE_DURATIONS.crashContained +
  SCENE_DURATIONS.summaryCta; // 2081 frames (69.37s)

export const SAFE_ZONE = {
  top: 120,
  bottom: 330,
  left: 48,
  right: 125,
  contentWidth: 907,
  centerX: 502,
} as const;

export const COLORS = {
  bg: "#090D16",
  surface: "#0F172A",
  surfaceElevated: "#151F36",
  border: "rgba(148, 163, 184, 0.24)",
  gridDot: "rgba(148, 163, 184, 0.14)",
  text: "#F8FAFC",
  textMuted: "#94A3B8",
  sky: "#38BDF8",
  indigo: "#818CF8",
  violet: "#A855F7",
  emerald: "#10B981",
  coral: "#F43F5E",
  amber: "#F59E0B",
} as const;

export const FONT = {
  sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
} as const;

/** Monolith geometry (Scenes 1 & 2) — scaled up for 6-inch phone legibility */
export const MONOLITH = {
  users: { x: 502, y: 400, w: 380, h: 120 },
  boundary: { x: 72, y: 572, w: 860, h: 660 },
  godApp: { x: 502, y: 748, w: 780, h: 264 },
  godDb: { x: 502, y: 1110, w: 520, h: 136 },
  chips: {
    auth: { x: 130, y: 760, w: 232, h: 98 },
    orders: { x: 386, y: 760, w: 232, h: 98 },
    emails: { x: 642, y: 760, w: 238, h: 98 },
    allChips: { x: 124, y: 760, w: 756, h: 98 },
  },
} as const;

/** 2-Column split geometry (Scene 3) -> transitions smoothly to 3-Column (Scenes 4 & 5) */
export const SPLIT_2COL = {
  users: { x: 502, y: 375, w: 360, h: 114 },
  gateway: { x: 502, y: 560, w: 460, h: 118 },
  colX: {
    auth: 318,
    orders: 686,
  },
  boundaryW: 328,
  boundaryY: 725,
  boundaryH: 495,
  nodeW: 286,
  nodeH: 124,
  topRowY: 845,
  bottomRowY: 1095,
} as const;

export const SPLIT_3COL = {
  users: { x: 502, y: 375, w: 360, h: 114 },
  gateway: { x: 502, y: 560, w: 460, h: 118 },
  colX: {
    auth: 198,
    orders: 502,
    emails: 806,
  },
  boundaryW: 284,
  boundaryY: 725,
  boundaryH: 495,
  nodeW: 256,
  nodeH: 124,
  topRowY: 845,
  bottomRowY: 1095,
} as const;
