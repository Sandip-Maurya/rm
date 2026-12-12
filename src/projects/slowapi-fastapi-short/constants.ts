export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const FPS = 30;

/**
 * Exact scene cut boundaries derived from pause midpoints in Roger's voiceover:
 * - public/audio/slowapi-fastapi-short/part1.wav (46.44s = 1393f @ 30fps)
 * - public/audio/slowapi-fastapi-short/part2.wav (62.93s = 1888f @ 30fps, starts at 1399f)
 *
 * Part 1:
 * - Scene 1 (Problem):      0 ..  475 (475f / 15.83s) — Hook + zero rate-limit flood & AI credit burn
 * - Scene 2 (Solution):   475 ..  840 (365f / 12.17s) — SlowAPI shield + 429 responses
 * - Scene 3 (Setup):      840 .. 1399 (559f / 18.63s) — pip install + Limiter + @limiter.limit + request: Request
 *
 * Part 2 (starts at frame 1399):
 * - Scene 4 (Keys):      1399 .. 2050 (651f / 21.70s) — Per-route limits, @limiter.exempt, custom key_func
 * - Scene 5 (Headers):   2050 .. 2408 (358f / 11.93s) — Redis URI + Retry-After & X-RateLimit headers
 * - Scene 6 (TradeOffs): 2408 .. 2984 (576f / 19.20s) — Multi-worker trap (3×5=15) vs Redis + Python DDoS layer
 * - Scene 7 (Verdict):   2984 .. 3302 (318f / 10.60s) — SlowAPI quotas vs Cloudflare/NGINX edge + CTA (with 15f tail hold)
 */
export const PART1_FRAMES = 1393;
export const PART2_START_FRAME = 1399;

export const SCENE_DURATIONS = {
  problem: 475,
  solution: 365,
  installSetup: 559,
  featuresKeys: 651,
  redisHeaders: 358,
  tradeOffs: 576,
  verdictCta: 318,
} as const;

export const TOTAL_DURATION_IN_FRAMES =
  SCENE_DURATIONS.problem +
  SCENE_DURATIONS.solution +
  SCENE_DURATIONS.installSetup +
  SCENE_DURATIONS.featuresKeys +
  SCENE_DURATIONS.redisHeaders +
  SCENE_DURATIONS.tradeOffs +
  SCENE_DURATIONS.verdictCta; // 3302 frames (110.07s)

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
