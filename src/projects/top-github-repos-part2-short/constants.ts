export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from pause midpoints in
 * public/audio/top-github-repos-part2-short/voiceover.wav
 * (53.37s / 1601 frames @ 30 FPS + 24f tail hold = 1625 frames = 54.17s):
 * - Scene 1 (Hook):        0 ..  133 (4.43s) — "Loved Part One? ... five more GitHub gems!"
 * - Scene 2 (GitDiagram):133 ..  431 (9.93s) — "First: Git Diagram ... interactive map."
 * - Scene 3 (Crawl4AI):  431 ..  712 (9.37s) — "Second: Crawl for AI ... actually use."
 * - Scene 4 (FastMCP):   712 ..  947 (7.83s) — "Third: Fast MCP ... assistants can call."
 * - Scene 5 (tldraw):    947 .. 1236 (9.63s) — "Fourth: TL Draw ... using React."
 * - Scene 6 (Marimo):   1236 .. 1490 (8.47s) — "And fifth: Marimo ... update live!"
 * - Scene 7 (CTA):      1490 .. 1625 (4.50s) — "Which one ... Comment one to five!"
 */
export const SCENE_DURATIONS = {
  hook: 133,
  gitDiagram: 298,
  crawl4ai: 281,
  fastmcp: 235,
  tldraw: 289,
  marimo: 254,
  cta: 135,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.gitDiagram +
  SCENE_DURATIONS.crawl4ai +
  SCENE_DURATIONS.fastmcp +
  SCENE_DURATIONS.tldraw +
  SCENE_DURATIONS.marimo +
  SCENE_DURATIONS.cta; // 1625 frames (54.17s)

export const SAFE_ZONE = {
  top: 120,
  bottom: 330,
  left: 48,
  right: 125,
  contentWidth: 907,
} as const;

/** Upgraded phone-first typography scale over Part 1 */
export const TYPE_SCALE = {
  heroTitle: 84,
  sceneBadge: 30,
  repoHandle: 32,
  starsBadge: 28,
  code: 33,
  cardTitle: 34,
  cardBody: 28,
  microBadge: 24,
} as const;

export const THEME = {
  bg: "#090D16",
  bgElevated: "#0F172A",
  surface: "rgba(15, 23, 42, 0.94)",
  border: "rgba(148, 163, 184, 0.22)",
  borderBright: "rgba(148, 163, 184, 0.4)",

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
