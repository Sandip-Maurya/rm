export type NodeStatus = "idle" | "active" | "ok" | "error" | "dimmed";

export type EdgeKind = "sync" | "async" | "blocked";

export interface FocusRect {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

export interface SystemDesignProps {
  title?: string;
  showSafeZone?: boolean;
}
