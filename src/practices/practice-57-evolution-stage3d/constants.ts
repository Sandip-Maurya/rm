export const EVOLUTION3D_WIDTH = 1080;
export const EVOLUTION3D_HEIGHT = 1920;
export const EVOLUTION3D_FPS = 30;
export const EVOLUTION3D_FRAMES = 180;

export const SAFE_ZONE = {
  top: 120,
  bottom: 330,
  left: 48,
  right: 125,
  contentWidth: 907,
  centerX: 502,
} as const;

export const COLORS = {
  bg: "#070B14",
  bgInner: "#0F172A",
  gridLine: "#1E293B",
  gridMajor: "#334155",
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  surface: "#0F172A",
  surfaceElevated: "#151F36",
  border: "rgba(148, 163, 184, 0.28)",
  sky: "#38BDF8",
  skyLight: "#7DD3FC",
  emerald: "#10B981",
  emeraldLight: "#6EE7B7",
  coral: "#F43F5E",
  coralLight: "#FDA4AF",
  amber: "#F59E0B",
  amberLight: "#FDE68A",
  copper: "#D97706",
  gold: "#FBBF24",
  carbon: "#1B2433",
  carbonLight: "#283548",
  aluminum: "#94A3B8",
  aluminumDark: "#475569",
  pcb: "#0D241E",
  pcbDark: "#0A1C28",
  lipo: "#1E293B",
} as const;

export type AccentTone = "sky" | "emerald" | "coral" | "amber" | "neutral";

export const TONE_STYLES: Record<
  AccentTone,
  { border: string; bg: string; text: string; dot: string; hex: string }
> = {
  sky: {
    border: "rgba(56, 189, 248, 0.72)",
    bg: "rgba(12, 34, 54, 0.9)",
    text: COLORS.skyLight,
    dot: COLORS.sky,
    hex: COLORS.sky,
  },
  emerald: {
    border: "rgba(16, 185, 129, 0.72)",
    bg: "rgba(11, 41, 34, 0.9)",
    text: COLORS.emeraldLight,
    dot: COLORS.emerald,
    hex: COLORS.emerald,
  },
  coral: {
    border: "rgba(244, 63, 94, 0.78)",
    bg: "rgba(38, 14, 24, 0.9)",
    text: COLORS.coralLight,
    dot: COLORS.coral,
    hex: COLORS.coral,
  },
  amber: {
    border: "rgba(245, 158, 11, 0.75)",
    bg: "rgba(38, 28, 10, 0.9)",
    text: COLORS.amberLight,
    dot: COLORS.amber,
    hex: COLORS.amber,
  },
  neutral: {
    border: "rgba(148, 163, 184, 0.45)",
    bg: "rgba(15, 23, 42, 0.88)",
    text: COLORS.text,
    dot: COLORS.textMuted,
    hex: COLORS.textMuted,
  },
};
