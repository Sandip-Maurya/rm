export interface PythonExceptionShortProps {
  enableAudio?: boolean;
  showSafeZone?: boolean;
}

export type HighlightKind = "normal" | "danger" | "warning" | "success" | "focus";

export interface ShortSnippet {
  filename: string;
  code: string;
  highlights?: Record<number, { kind: HighlightKind; badge?: string }>;
}
