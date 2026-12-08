export type NodeStatus = "idle" | "active" | "ok" | "error" | "dimmed";

export type EdgeKind = "sync" | "async" | "blocked";

export interface FocusRect {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

export interface GodArchitectureShortProps {
  enableAudio?: boolean;
  showSafeZone?: boolean;
}

export type ThumbnailVariant =
  | "one-bug-all-down"
  | "god-app-trap"
  | "blast-radius";

export interface ShortThumbnailProps {
  variant?: ThumbnailVariant;
}
