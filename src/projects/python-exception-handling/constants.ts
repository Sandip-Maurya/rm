export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const FPS = 30;

/**
 * Exact scene durations (@ 30 FPS) derived from finalized Qwen/Qwen3-TTS clips:
 * - scene01_hook.wav:                38.35s (1151f) + 10f = 1161f
 * - scene02_hierarchy.wav:           43.07s (1292f) + 10f = 1302f
 * - scene03_specific_vs_general.wav: 35.39s (1062f) + 10f = 1072f
 * - scene04_else_block.wav:          28.83s ( 865f) + 10f =  875f
 * - scene05_finally_block.wav:       35.15s (1055f) + 10f = 1065f
 * - scene06_raise_and_chain.wav:     32.91s ( 987f) + 10f =  997f
 * - scene07_outro.wav:               25.71s ( 771f) + 20f =  791f
 */
export const SCENE_DURATIONS = {
  hook: 1161,
  hierarchy: 1302,
  specificVsGeneral: 1072,
  elseBlock: 875,
  finallyBlock: 1065,
  raiseAndChain: 997,
  checklistOutro: 791,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.hierarchy +
  SCENE_DURATIONS.specificVsGeneral +
  SCENE_DURATIONS.elseBlock +
  SCENE_DURATIONS.finallyBlock +
  SCENE_DURATIONS.raiseAndChain +
  SCENE_DURATIONS.checklistOutro; // 7263 frames (242.10s / 4m02s)

export const THEME = {
  bg: "#090D16",
  bgElevated: "#0F172A",
  surface: "rgba(15, 23, 42, 0.9)",
  surfaceSoft: "rgba(30, 41, 59, 0.65)",
  border: "rgba(148, 163, 184, 0.18)",
  borderBright: "rgba(148, 163, 184, 0.34)",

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
  fn: "#FDE047",
  str: "#4ADE80",
  num: "#FB923C",
  type: "#38BDF8",
  comment: "#64748B",
} as const;

export const FONT = {
  sans: "Inter, system-ui, -apple-system, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
} as const;
