export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const FPS = 30;

// Measured Qwen3-TTS WAV durations (30 FPS) + natural emotional breathing buffers
export const SCENE_DURATIONS = {
  hook: 915, // scene01_hook.wav (28.81s / 864f)
  warshipBlame: 980, // scene02_warship_blame.wav (30.93s / 928f)
  simpleIdea: 945, // scene03_simple_idea.wav (29.76s / 893f)
  shutdownRejection: 1045, // scene04_shutdown_rejection.wav (33.03s / 991f)
  blessing: 885, // scene05_blessing.wav (27.12s / 814f) + respectful blessing hold
  quietRipple: 930, // scene06_quiet_ripple.wav (29.31s / 879f)
  yearNobodySaw: 1065, // scene07_year_nobody_saw.wav (33.59s / 1008f) + earned calm hold
  noRegrets2050: 1110, // scene08_no_regrets_2050.wav (34.09s / 1023f) + sunrise resolve
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.warshipBlame +
  SCENE_DURATIONS.simpleIdea +
  SCENE_DURATIONS.shutdownRejection +
  SCENE_DURATIONS.blessing +
  SCENE_DURATIONS.quietRipple +
  SCENE_DURATIONS.yearNobodySaw +
  SCENE_DURATIONS.noRegrets2050; // 7875f (262.50s = 4:22.5)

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
export const FONT_SERIF =
  'Georgia, "Times New Roman", Cambria, "Liberation Serif", serif';

export const THEME = {
  bg: "#090D16",
  bgStudioA: "#0F172A",
  bgStudioB: "#131722",
  bgEditorialC: "#121417",
  cardBg: "rgba(15, 23, 42, 0.90)",
  cardBorder: "rgba(148, 163, 184, 0.26)",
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
  paper: "#F5F0E4",
  ink: "#1E293B",
} as const;

export const SFX = {
  whoosh: "audio/autobrief/sfx/whoosh.wav",
  chime: "audio/autobrief/sfx/chime.wav",
  pop: "audio/pulseflow/sfx/pop.wav",
} as const;
