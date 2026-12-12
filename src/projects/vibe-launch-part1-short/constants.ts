export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from pause midpoints in
 * public/audio/vibe-launch-part1-short/voiceover.wav
 * (90.23s / 2707 frames @ 30 FPS + 15f tail hold = 2722 frames = 90.73s):
 * - Scene 1 (Hook):           0 ..  198 ( 6.60s) — "Launching a vibe-coded website tonight? ... five quick checks."
 * - Scene 2 (Mobile):       198 ..  675 (15.90s) — "First: mobile ... hanging off the screen."
 * - Scene 3 (ErrorPages):   675 .. 1087 (13.73s) — "Second: error pages ... website just gave up."
 * - Scene 4 (Branding):    1087 .. 1508 (14.03s) — "Third: your domain ... more than you think."
 * - Scene 5 (Legal):       1508 .. 1908 (13.33s) — "Fourth: analytics ... important ones."
 * - Scene 6 (EnvSecrets):  1908 .. 2397 (16.30s) — "And fifth: your environment ... exposed in the browser."
 * - Scene 7 (Outro):       2397 .. 2722 (10.83s) — "That's it ... Follow for Part Two!"
 */
export const SCENE_DURATIONS = {
  hook: 198,
  mobile: 477,
  errorPages: 412,
  branding: 421,
  analyticsLegal: 400,
  envSecrets: 489,
  outro: 325,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.mobile +
  SCENE_DURATIONS.errorPages +
  SCENE_DURATIONS.branding +
  SCENE_DURATIONS.analyticsLegal +
  SCENE_DURATIONS.envSecrets +
  SCENE_DURATIONS.outro; // 2722 frames (90.73s)

export const SAFE_ZONE = {
  top: 120,
  bottom: 330,
  left: 48,
  right: 125,
  contentWidth: 907, // 1080 - 48 - 125
  centerX: 502, // 48 + 907 / 2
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
