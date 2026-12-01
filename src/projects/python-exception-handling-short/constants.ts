export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from public/audio/exception-handling-short/voiceover.wav
 * (56.73s / 1702 frames @ 30 FPS + 28f tail hold = 1730 frames):
 * - Scene 1 (Hook):          0 ..  512 (17.07s) — ends after "Fix it with three quick habits."
 * - Scene 2 (Specific):    512 ..  896 (12.80s) — "First... save except Exception for the very bottom."
 * - Scene 3 (Else):        896 .. 1257 (12.03s) — "Second... never hide behind a file error."
 * - Scene 4 (Finally/Err):1257 .. 1640 (12.77s) — "Third... raise ConfigError from error."
 * - Scene 5 (CTA):        1640 .. 1730 ( 3.00s) — "Full example is right below."
 */
export const SCENE_DURATIONS = {
  hook: 512,
  specific: 384,
  elseBlock: 361,
  finallyRaise: 383,
  cta: 90,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.specific +
  SCENE_DURATIONS.elseBlock +
  SCENE_DURATIONS.finallyRaise +
  SCENE_DURATIONS.cta; // 1730 frames (57.67s)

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
  surface: "rgba(15, 23, 42, 0.9)",
  border: "rgba(148, 163, 184, 0.2)",
  borderBright: "rgba(148, 163, 184, 0.36)",

  text: "#F8FAFC",
  textSecondary: "#CBD5E1",
  muted: "#94A3B8",
  dim: "#64748B",

  pythonBlue: "#38BDF8",
  pythonYellow: "#FACC15",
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
