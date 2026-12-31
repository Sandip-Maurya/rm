export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const FPS = 30;

// Measured ffprobe WAV durations (30 FPS) + breathing buffers
export const SCENE_DURATIONS = {
  hook: 960, // scene01_hook.wav (30.76s / 923f)
  cwiAbc: 980, // scene02_cwi_abc.wav (31.46s / 944f)
  walledGarden: 880, // scene03_walled_garden.wav (28.16s / 845f)
  amoebaGap: 1090, // scene04_amoeba_gap.wav (35.10s / 1053f)
  christmas1989: 1055, // scene05_christmas_1989.wav (33.98s / 1019f)
  bridgeClarityC: 1120, // scene06_bridge_clarity_c.wav (36.08s / 1082f)
  safetyLaunch1991: 995, // scene07_safety_launch_1991.wav (31.93s / 958f)
  payoffLesson: 850, // scene08_payoff_lesson.wav (26.52s / 796f)
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.cwiAbc +
  SCENE_DURATIONS.walledGarden +
  SCENE_DURATIONS.amoebaGap +
  SCENE_DURATIONS.christmas1989 +
  SCENE_DURATIONS.bridgeClarityC +
  SCENE_DURATIONS.safetyLaunch1991 +
  SCENE_DURATIONS.payoffLesson; // 7930f (264.33s = 4:24)

export const SAFE_16X9 = {
  top: 72,
  bottom: 72,
  left: 96,
  right: 96,
} as const;

export const FONT_SANS =
  '"Segoe UI", Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
export const FONT_MONO =
  '"Cascadia Code", "JetBrains Mono", Consolas, ui-monospace, SFMono-Regular, Menlo, monospace';

export const THEME = {
  bg: "#090D16",
  bgStudioA: "#0F172A",
  bgStudioB: "#131722",
  bgEditorialC: "#121417",
  cardBg: "rgba(15, 23, 42, 0.88)",
  cardBorder: "rgba(148, 163, 184, 0.24)",
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#94A3B8",
  cyan: "#38BDF8",
  cyanText: "#7DD3FC",
  amber: "#F59E0B",
  amberText: "#FDE68A",
  coral: "#F43F5E",
  coralText: "#FDA4AF",
  emerald: "#10B981",
  emeraldText: "#6EE7B7",
  teal: "#2DD4BF",
  yellowHighlight: "rgba(253, 224, 71, 0.36)",
  yellowSolid: "#FDE047",
} as const;

export const SFX = {
  whoosh: "audio/autobrief/sfx/whoosh.wav",
  chime: "audio/autobrief/sfx/chime.wav",
  pop: "audio/pulseflow/sfx/pop.wav",
} as const;
