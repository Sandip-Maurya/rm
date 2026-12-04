export type TopGithubReposShortProps = {
  enableAudio?: boolean;
  showSafeZone?: boolean;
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
