import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, THEME } from "../constants";
import type { CodeSnippet, HighlightKind } from "../types";

interface CodePanelProps {
  snippet: CodeSnippet;
  enterDelay?: number;
  activeLines?: number[];
  fontSize?: number;
}

const PYTHON_KEYWORDS = new Set([
  "def",
  "try",
  "except",
  "else",
  "finally",
  "raise",
  "from",
  "as",
  "with",
  "return",
  "if",
  "not",
  "pass",
  "class",
  "open",
  "int",
  "print",
]);

const PYTHON_TYPES = new Set([
  "BaseException",
  "Exception",
  "FileNotFoundError",
  "JSONDecodeError",
  "KeyError",
  "ValueError",
  "NameError",
  "TypeError",
  "ConfigError",
  "KeyboardInterrupt",
  "SystemExit",
  "dict",
]);

const HIGHLIGHT_STYLES: Record<
  HighlightKind,
  { bg: string; border: string; badgeBg: string; badgeColor: string }
> = {
  normal: {
    bg: "transparent",
    border: "transparent",
    badgeBg: "transparent",
    badgeColor: THEME.muted,
  },
  danger: {
    bg: "rgba(244, 63, 94, 0.14)",
    border: THEME.coral,
    badgeBg: "rgba(244, 63, 94, 0.22)",
    badgeColor: "#FDA4AF",
  },
  warning: {
    bg: "rgba(245, 158, 11, 0.14)",
    border: THEME.amber,
    badgeBg: "rgba(245, 158, 11, 0.22)",
    badgeColor: "#FCD34D",
  },
  success: {
    bg: "rgba(16, 185, 129, 0.15)",
    border: THEME.emerald,
    badgeBg: "rgba(16, 185, 129, 0.22)",
    badgeColor: "#6EE7B7",
  },
  focus: {
    bg: "rgba(56, 189, 248, 0.14)",
    border: THEME.pythonBlue,
    badgeBg: "rgba(56, 189, 248, 0.22)",
    badgeColor: "#7DD3FC",
  },
};

const tokenizeLine = (line: string): React.ReactNode => {
  const trimmed = line.trim();
  if (trimmed.startsWith("#")) {
    return <span style={{ color: THEME.comment, fontStyle: "italic" }}>{line}</span>;
  }

  // Split preserving whitespace and quoted strings
  const parts = line.split(/("[^"]*"|'[^']*'|\s+|[().,:[\]=])/g).filter(Boolean);

  return parts.map((part, idx) => {
    if (/^\s+$/.test(part)) {
      return <span key={idx}>{part}</span>;
    }
    if (
      (part.startsWith('"') && part.endsWith('"')) ||
      (part.startsWith("'") && part.endsWith("'"))
    ) {
      return (
        <span key={idx} style={{ color: THEME.str }}>
          {part}
        </span>
      );
    }
    if (PYTHON_KEYWORDS.has(part)) {
      return (
        <span key={idx} style={{ color: THEME.kw, fontWeight: 700 }}>
          {part}
        </span>
      );
    }
    if (PYTHON_TYPES.has(part)) {
      return (
        <span key={idx} style={{ color: THEME.type, fontWeight: 600 }}>
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={idx} style={{ color: THEME.num }}>
          {part}
        </span>
      );
    }
    if (part === "dtaa") {
      return (
        <span
          key={idx}
          style={{
            color: THEME.coral,
            textDecoration: "underline wavy",
            fontWeight: 700,
          }}
        >
          {part}
        </span>
      );
    }
    return (
      <span key={idx} style={{ color: THEME.text }}>
        {part}
      </span>
    );
  });
};

export const CodePanel: React.FC<CodePanelProps> = ({
  snippet,
  enterDelay = 0,
  activeLines,
  fontSize = 28,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 18, mass: 0.7, stiffness: 120 },
  });

  const translateY = interpolate(progress, [0, 1], [28, 0]);
  const lines = snippet.code.split("\n");

  return (
    <div
      style={{
        backgroundColor: THEME.bgElevated,
        border: `1.5px solid ${THEME.borderBright}`,
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
        opacity: progress,
        transform: `translateY(${translateY}px)`,
        width: "100%",
      }}
    >
      {/* Window Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 22px",
          backgroundColor: "rgba(30, 41, 59, 0.72)",
          borderBottom: `1px solid ${THEME.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#EF4444",
            }}
          />
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#F59E0B",
            }}
          />
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#10B981",
            }}
          />
          <span
            style={{
              marginLeft: 12,
              fontFamily: FONT.mono,
              fontSize: 21,
              color: THEME.textSecondary,
              fontWeight: 600,
            }}
          >
            {snippet.filename}
          </span>
        </div>

        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 16,
            color: THEME.pythonBlue,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          Python 3
        </span>
      </div>

      {/* Code Lines */}
      <div
        style={{
          padding: "20px 0",
          fontFamily: FONT.mono,
          fontSize,
          lineHeight: 1.52,
        }}
      >
        {lines.map((line, i) => {
          const lineNo = i + 1;
          const isExplicitlyActive =
            activeLines === undefined || activeLines.includes(lineNo);
          const meta = snippet.highlights?.[lineNo];
          const kind: HighlightKind =
            isExplicitlyActive && meta ? meta.kind : "normal";
          const hl = HIGHLIGHT_STYLES[kind];

          const dimmed =
            activeLines !== undefined &&
            activeLines.length > 0 &&
            !activeLines.includes(lineNo);

          return (
            <div
              key={lineNo}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "3px 24px 3px 20px",
                backgroundColor: hl.bg,
                borderLeft: `4px solid ${hl.border}`,
                opacity: dimmed ? 0.42 : 1,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", whiteSpace: "pre" }}>
                <span
                  style={{
                    width: 42,
                    display: "inline-block",
                    color: THEME.dim,
                    fontSize: fontSize * 0.78,
                    userSelect: "none",
                  }}
                >
                  {lineNo}
                </span>
                <span>{tokenizeLine(line)}</span>
              </div>

              {isExplicitlyActive && meta?.badge && (
                <span
                  style={{
                    marginLeft: 16,
                    padding: "3px 12px",
                    borderRadius: 999,
                    backgroundColor: hl.badgeBg,
                    color: hl.badgeColor,
                    fontFamily: FONT.sans,
                    fontSize: 17,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {meta.badge}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
