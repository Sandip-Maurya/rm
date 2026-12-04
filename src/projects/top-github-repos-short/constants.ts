export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from pause gaps in
 * public/audio/top-github-repos-short/voiceover.wav
 * (64.01s / 1920 frames @ 30 FPS + 24f tail hold = 1944 frames = 64.80s):
 * - Scene 1 (Hook):        0 ..  231 ( 7.70s) — ends after "...feel unfair!"
 * - Scene 2 (REA):       231 ..  561 (11.00s) — "First: REA ... in minutes!"
 * - Scene 3 (OpenClaw):  561 ..  861 (10.00s) — "Second: Open Claw ... own skills!"
 * - Scene 4 (Remotion):  861 .. 1219 (11.93s) — "Third: Remotion ... built with it!"
 * - Scene 5 (Browser):  1219 .. 1511 ( 9.73s) — "Fourth: Browser Use ... brittle scrapers!"
 * - Scene 6 (MarkItDn): 1511 .. 1818 (10.23s) — "And fifth: Mark It Down ... AI Markdown!"
 * - Scene 7 (CTA):      1818 .. 1944 ( 4.20s) — "Which one ... Comment below!"
 */
export const SCENE_DURATIONS = {
  hook: 231,
  rea: 330,
  openclaw: 300,
  remotion: 358,
  browserUse: 292,
  markitdown: 307,
  cta: 126,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.rea +
  SCENE_DURATIONS.openclaw +
  SCENE_DURATIONS.remotion +
  SCENE_DURATIONS.browserUse +
  SCENE_DURATIONS.markitdown +
  SCENE_DURATIONS.cta; // 1944 frames (64.80s)

export const SAFE_ZONE = {
  top: 120,
  bottom: 330,
  left: 48,
  right: 125,
  contentWidth: 907,
} as const;

export const THEME = {
  bg: "#090D16",
  bgElevated: "#0F172A",
  surface: "rgba(15, 23, 42, 0.92)",
  border: "rgba(148, 163, 184, 0.2)",
  borderBright: "rgba(148, 163, 184, 0.36)",

  text: "#F8FAFC",
  textSecondary: "#CBD5E1",
  muted: "#94A3B8",
  dim: "#64748B",

  cyan: "#38BDF8",
  gold: "#FACC15",
  emerald: "#10B981",
  coral: "#F43F5E",
  amber: "#F59E0B",
  violet: "#A855F7",

  kw: "#C084FC",
  str: "#4ADE80",
  num: "#FB923C",
  type: "#38BDF8",
  comment: "#64748B",
} as const;

export const FONT = {
  sans: "Inter, system-ui, -apple-system, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
} as const;
