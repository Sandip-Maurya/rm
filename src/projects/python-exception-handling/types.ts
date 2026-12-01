export interface ExceptionHandlingProps {
  enableAudio?: boolean;
  showSubtitles?: boolean;
}

export type HighlightKind = "normal" | "danger" | "warning" | "success" | "focus";

export interface CodeLineMeta {
  lineNumber: number;
  kind?: HighlightKind;
  badge?: string;
}

export interface CodeSnippet {
  filename: string;
  code: string;
  highlights?: Record<number, { kind: HighlightKind; badge?: string }>;
}
