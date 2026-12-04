export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from pause gaps in
 * public/audio/python-underscore-short/voiceover.wav
 * (59.05s / 1772 frames @ 30 FPS + 24f tail hold = 1796 frames = 59.87s):
 * - Scene 1 (Hook):        0 ..  216 ( 7.20s) — ends after "FIVE secret jobs!"
 * - Scene 2 (Throwaway): 216 ..  475 ( 8.63s) — "First: throwaway values! ... skip the middle!"
 * - Scene 3 (Numbers):   475 ..  776 (10.03s) — "Second: readable numbers! ... way easier to read."
 * - Scene 4 (REPL):      776 .. 1006 ( 7.67s) — "Third ... grabs your very last result!"
 * - Scene 5 (Match):    1006 .. 1266 ( 8.67s) — "Fourth: match-case wildcard! ... nothing else matches."
 * - Scene 6 (Naming):   1266 .. 1604 (11.27s) — "And fifth: naming signals! ... dunder magic!"
 * - Scene 7 (CTA):      1604 .. 1796 ( 6.40s) — "Which one surprised you most? ... Python tips!"
 */
export const SCENE_DURATIONS = {
  hook: 216,
  throwaway: 259,
  numbers: 301,
  repl: 230,
  matchCase: 260,
  naming: 338,
  cta: 192,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.throwaway +
  SCENE_DURATIONS.numbers +
  SCENE_DURATIONS.repl +
  SCENE_DURATIONS.matchCase +
  SCENE_DURATIONS.naming +
  SCENE_DURATIONS.cta; // 1796 frames (59.87s)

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
