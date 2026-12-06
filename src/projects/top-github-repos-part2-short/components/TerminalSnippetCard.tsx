import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, THEME, TYPE_SCALE } from "../constants";
import type { HighlightKind, RepoSnippet } from "../types";

type TerminalSnippetCardProps = {
  readonly snippet: RepoSnippet;
  readonly enterDelay?: number;
  readonly activeLines?: number[];
  readonly fontSize?: number;
};

const KEYWORDS = new Set([
  "async",
  "with",
  "as",
  "await",
  "def",
  "return",
  "from",
  "import",
  "export",
  "default",
  "const",
  "function",
  "print",
]);

const HL: Record<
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
    bg: "rgba(244, 63, 94, 0.18)",
    border: THEME.coral,
    badgeBg: "rgba(244, 63, 94, 0.28)",
    badgeColor: "#FDA4AF",
  },
  warning: {
    bg: "rgba(245, 158, 11, 0.18)",
    border: THEME.amber,
    badgeBg: "rgba(245, 158, 11, 0.28)",
    badgeColor: "#FCD34D",
  },
  success: {
    bg: "rgba(16, 185, 129, 0.20)",
    border: THEME.emerald,
    badgeBg: "rgba(16, 185, 129, 0.28)",
    badgeColor: "#6EE7B7",
  },
  focus: {
    bg: "rgba(56, 189, 248, 0.18)",
    border: THEME.cyan,
    badgeBg: "rgba(56, 189, 248, 0.28)",
    badgeColor: "#7DD3FC",
  },
  purple: {
    bg: "rgba(168, 85, 247, 0.20)",
    border: THEME.violet,
    badgeBg: "rgba(168, 85, 247, 0.28)",
    badgeColor: "#E9D5FF",
  },
};

const tokenize = (line: string): React.ReactNode => {
  const hashIdx = line.indexOf(" # ");
  const codePart = hashIdx >= 0 ? line.slice(0, hashIdx) : line;
  const commentPart = hashIdx >= 0 ? line.slice(hashIdx) : "";

  const parts = codePart
    .split(/("[^"]*"|'[^']*'|\s+|[().,:[\]=<>/{}+*@])/g)
    .filter(Boolean);

  return (
    <>
      {parts.map((part, idx) => {
        if (/^\s+$/.test(part)) return <span key={idx}>{part}</span>;
        if (part === "@" || part === "$" || part === ">") {
          return (
            <span key={idx} style={{ color: THEME.amber, fontWeight: 900 }}>
              {part}
            </span>
          );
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
        if (KEYWORDS.has(part)) {
          return (
            <span key={idx} style={{ color: THEME.kw, fontWeight: 800 }}>
              {part}
            </span>
          );
        }
        if (/^[0-9]+$/.test(part)) {
          return (
            <span key={idx} style={{ color: THEME.num, fontWeight: 800 }}>
              {part}
            </span>
          );
        }
        if (/^[A-Z][A-Za-z0-9_]*$/.test(part)) {
          return (
            <span key={idx} style={{ color: THEME.type, fontWeight: 800 }}>
              {part}
            </span>
          );
        }
        return (
          <span key={idx} style={{ color: THEME.text, fontWeight: 700 }}>
            {part}
          </span>
        );
      })}
      {commentPart && (
        <span style={{ color: THEME.muted, fontStyle: "italic" }}>
          {commentPart}
        </span>
      )}
    </>
  );
};

export const TerminalSnippetCard: React.FC<TerminalSnippetCardProps> = ({
  snippet,
  enterDelay = 0,
  activeLines = [],
  fontSize = TYPE_SCALE.code,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 16, mass: 0.65, stiffness: 130 },
  });

  const lines = snippet.code.split("\n");
  const hasActive = activeLines.length > 0;

  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        backgroundColor: THEME.bgElevated,
        border: `2.5px solid ${THEME.borderBright}`,
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
        opacity: enter,
        translate: `0px ${interpolate(enter, [0, 1], [22, 0])}px`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 22px",
          backgroundColor: "rgba(30, 41, 59, 0.85)",
          borderBottom: `1.5px solid ${THEME.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#EF4444" }} />
            <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
            <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#10B981" }} />
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: TYPE_SCALE.microBadge,
              fontWeight: 700,
              color: THEME.textSecondary,
            }}
          >
            {snippet.filename}
          </span>
        </div>

        {snippet.label && (
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: TYPE_SCALE.microBadge,
              fontWeight: 900,
              letterSpacing: "0.05em",
              color: THEME.cyan,
              padding: "5px 14px",
              borderRadius: 10,
              backgroundColor: "rgba(56, 189, 248, 0.18)",
              border: "1.5px solid rgba(56, 189, 248, 0.45)",
            }}
          >
            {snippet.label}
          </span>
        )}
      </div>

      <div
        style={{
          padding: "18px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontFamily: FONT.mono,
          fontSize,
          lineHeight: 1.4,
        }}
      >
        {lines.map((line, i) => {
          const lineNo = i + 1;
          const hl = snippet.highlights?.[lineNo];
          const isLineActive = !hasActive || activeLines.includes(lineNo);
          const styleCfg = hl ? HL[hl.kind] : HL.normal;

          return (
            <div
              key={lineNo}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                padding: "8px 14px",
                borderRadius: 12,
                backgroundColor: isLineActive ? styleCfg.bg : "transparent",
                borderLeft: `5px solid ${isLineActive ? styleCfg.border : "transparent"}`,
                opacity: isLineActive ? 1 : 0.36,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <span
                  style={{
                    width: 24,
                    textAlign: "right",
                    color: THEME.dim,
                    fontSize: TYPE_SCALE.microBadge,
                    fontWeight: 700,
                    userSelect: "none",
                    flexShrink: 0,
                  }}
                >
                  {lineNo}
                </span>
                <span style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                  {line ? tokenize(line) : " "}
                </span>
              </div>

              {hl?.badge && isLineActive && (
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: TYPE_SCALE.microBadge,
                    fontWeight: 900,
                    letterSpacing: "0.04em",
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: styleCfg.badgeBg,
                    color: styleCfg.badgeColor,
                    flexShrink: 0,
                  }}
                >
                  {hl.badge}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
