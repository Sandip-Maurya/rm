import type { FastMcpDiagramVariant } from "./scenes/Scene04FastMCP";

export type TopGithubReposPart2ShortProps = {
  enableAudio?: boolean;
  showSafeZone?: boolean;
  fastMcpVariant?: FastMcpDiagramVariant;
};

export type HighlightKind =
  | "normal"
  | "danger"
  | "warning"
  | "success"
  | "focus"
  | "purple";

export type RepoSnippet = {
  filename: string;
  label?: string;
  code: string;
  highlights?: Record<number, { kind: HighlightKind; badge?: string }>;
};
