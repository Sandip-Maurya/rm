export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;
export const TOTAL_DURATION_IN_FRAMES = 480; // 16.0s @ 30fps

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

export const BEATS = {
  // Beat 1: God App + God DB inside 1 Shared Fate boundary
  godTrap: { start: 0, end: 105 },
  // Beat 2: 1 bug in Emails brings down Auth, Orders, and God DB
  dominoCrash: { start: 105, end: 210 },
  // Beat 3: Progressive split into 3 isolated boundaries (Auth, Orders, Async Emails)
  splitBoundaries: { start: 210, end: 360 },
  // Beat 4: Emails fails again, trapped inside its own boundary; Auth & Orders stay green
  crashContained: { start: 360, end: 480 },
} as const;

// Phase A geometry (Beats 1 & 2, centered inside SAFE_ZONE at x = 502)
export const PHASE_A = {
  users: { x: 502, y: 390, w: 330, h: 108 },
  boundary: { x: 112, y: 550, w: 780, h: 605 },
  godApp: { x: 502, y: 715, w: 680, h: 235 },
  godDb: { x: 502, y: 1045, w: 460, h: 124 },
  // Chip centers inside God App (used for FocusBorder targeting Emails chip)
  emailsChip: { x: 616, y: 722, w: 196, h: 74 },
} as const;

// Phase B geometry (Beats 3 & 4: 3 columns fit inside 907px safe width: x=66..938)
export const PHASE_B = {
  users: { x: 502, y: 355, w: 310, h: 100 },
  gateway: { x: 502, y: 535, w: 400, h: 104 },
  colX: {
    auth: 202,
    orders: 502,
    emails: 802,
  },
  boundaryW: 272,
  boundaryY: 695,
  boundaryH: 455,
  nodeW: 236,
  nodeH: 108,
  topRowY: 810,
  bottomRowY: 1040,
} as const;
