import type { FocusRect } from "./types";

export const lerpRect = (a: FocusRect, b: FocusRect, t: number): FocusRect => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  w: a.w + (b.w - a.w) * t,
  h: a.h + (b.h - a.h) * t,
  color: t < 0.5 ? a.color : b.color,
});
