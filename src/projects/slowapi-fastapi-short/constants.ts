export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from pause midpoints in:
 * - public/audio/slowapi-fastapi-short/part1.wav (52.09s = 1563f @ 30fps)
 * - public/audio/slowapi-fastapi-short/part2.wav (70.33s = 2110f @ 30fps, starts at 1569f)
 *
 * Part 1:
 * - Scene 1 (Problem):      0 ..  476 (476f / 15.87s) — Hook + zero rate-limit flood & AI credit burn
 * - Scene 2 (Solution):   476 ..  852 (376f / 12.53s) — SlowAPI shield + 429 responses
 * - Scene 3 (Setup):      852 .. 1569 (717f / 23.90s) — pip install + Limiter + @limiter.limit + request: Request
 *
 * Part 2 (starts at frame 1569):
 * - Scene 4 (Keys):      1569 .. 2192 (623f / 20.77s) — Per-route limits, @limiter.exempt, custom key_func
 * - Scene 5 (Headers):   2192 .. 2557 (365f / 12.17s) — Redis URI + Retry-After & X-RateLimit headers
 * - Scene 6 (TradeOffs): 2557 .. 3230 (673f / 22.43s) — Multi-worker trap (3×5=15) vs Redis + Python DDoS layer
 * - Scene 7 (Verdict):   3230 .. 3694 (464f / 15.47s) — SlowAPI quotas vs Cloudflare/NGINX edge + CTA (with 15f tail hold)
 */
export const PART1_FRAMES = 1563;
export const PART2_START_FRAME = 1569;

export const SCENE_DURATIONS = {
  problem: 476,
  solution: 376,
  installSetup: 717,
  featuresKeys: 623,
  redisHeaders: 365,
  tradeOffs: 673,
  verdictCta: 464,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.problem +
  SCENE_DURATIONS.solution +
  SCENE_DURATIONS.installSetup +
  SCENE_DURATIONS.featuresKeys +
  SCENE_DURATIONS.redisHeaders +
  SCENE_DURATIONS.tradeOffs +
  SCENE_DURATIONS.verdictCta; // 3694 frames (123.13s)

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
  border: "rgba(148, 163, 184, 0.28)",
  gridDot: "rgba(148, 163, 184, 0.14)",
  text: "#F8FAFC",
  textSecondary: "#CBD5E1",
  sky: "#38BDF8",
  skyLight: "#7DD3FC",
  indigo: "#818CF8",
  emerald: "#10B981",
  emeraldLight: "#6EE7B7",
  coral: "#F43F5E",
  coralLight: "#FDA4AF",
  amber: "#F59E0B",
  amberLight: "#FDE68A",
} as const;

export const FONT = {
  sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
} as const;
