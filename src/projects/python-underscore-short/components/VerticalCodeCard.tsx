import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, THEME } from "../constants";
import type { HighlightKind, ShortSnippet } from "../types";

type VerticalCodeCardProps = {
  readonly snippet: ShortSnippet;
  readonly enterDelay?: number;
  readonly activeLines?: number[];
  readonly fontSize?: number;
  readonly highlightUnderscore?: boolean;
};

const KEYWORDS = new Set([
  "for",
  "in",
  "range",
  "match",
  "case",
  "return",
  "def",
  "self",
  "True",
  "False",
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
    bg: "rgba(244, 63, 94, 0.16)",
    border: THEME.coral,
    badgeBg: "rgba(244, 63, 94, 0.24)",
    badgeColor: "#FDA4AF",
  },
  warning: {
    bg: "rgba(245, 158, 11, 0.16)",
    border: THEME.amber,
    badgeBg: "rgba(245, 158, 11, 0.24)",
    badgeColor: "#FCD34D",
  },
  success: {
    bg: "rgba(16, 185, 129, 0.18)",
    border: THEME.emerald,
    badgeBg: "rgba(16, 185, 129, 0.24)",
    badgeColor: "#6EE7B7",
  },
  focus: {
    bg: "rgba(56, 189, 248, 0.16)",
    border: THEME.pythonBlue,
    badgeBg: "rgba(56, 189, 248, 0.24)",
    badgeColor: "#7DD3FC",
  },
  purple: {
    bg: "rgba(168, 85, 247, 0.18)",
    border: THEME.violet,
    badgeBg: "rgba(168, 85, 247, 0.24)",
    badgeColor: "#E9D5FF",
  },
};

const renderWithUnderscoreGlow = (
  text: string,
  baseColor: string,
  fontWeight: number | undefined,
  highlightUnderscore: boolean,
): React.ReactNode => {
  if (!highlightUnderscore || !text.includes("_")) {
    return <span style={{ color: baseColor, fontWeight }}>{text}</span>;
  }
  const chunks = text.split(/(_+)/g).filter(Boolean);
  return chunks.map((chunk, i) =>
    chunk.includes("_") ? (
      <span
        key={i}
        style={{
          color: THEME.pythonYellow,
          fontWeight: 900,
          backgroundColor: "rgba(250, 204, 21, 0.16)",
          borderRadius: 6,
          padding: "0 3px",
        }}
      >
        {chunk}
      </span>
    ) : (
      <span key={i} style={{ color: baseColor, fontWeight }}>
        {chunk}
      </span>
    ),
  );
};

const tokenize = (
  line: string,
  highlightUnderscore: boolean,
): React.ReactNode => {
  const commentIdx = line.indexOf("#");
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const parts = codePart
    .split(/("[^"]*"|'[^']*'|\s+|[().,:[\]=+*])/g)
    .filter(Boolean);

  return (
    <>
      {parts.map((part, idx) => {
        if (/^\s+$/.test(part)) return <span key={idx}>{part}</span>;
        if (part === ">>>") {
          return (
            <span key={idx} style={{ color: THEME.amber, fontWeight: 800 }}>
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
            <span key={idx} style={{ color: THEME.kw, fontWeight: 700 }}>
              {part}
            </span>
          );
        }
        if (/^(0x[0-9A-Fa-f_]+|[0-9][0-9_]*)$/.test(part)) {
          return (
            <React.Fragment key={idx}>
              {renderWithUnderscoreGlow(part, THEME.num, 700, highlightUnderscore)}
            </React.Fragment>
          );
        }
        return (
          <React.Fragment key={idx}>
            {renderWithUnderscoreGlow(part, THEME.text, 600, highlightUnderscore)}
          </React.Fragment>
        );
      })}
      {commentPart && (
        <span style={{ color: THEME.comment, fontStyle: "italic" }}>
          {commentPart}
        </span>
      )}
    </>
  );
};

export const VerticalCodeCard: React.FC<VerticalCodeCardProps> = ({
  snippet,
  enterDelay = 0,
  activeLines,
  fontSize = 33,
  highlightUnderscore = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animFrame = frame - enterDelay;
  const entrance = spring({
    frame: animFrame,
    fps,
    config: { damping: 14, mass: 0.65, stiffness: 120 },
  });

  const translateY = interpolate(animFrame, [0, 6, 20], [42, -8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lines = snippet.code.split("\n");

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: THEME.bgElevated,
        border: `1.5px solid ${THEME.borderBright}`,
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
        opacity: entrance,
        translate: `0px ${translateY}px`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          backgroundColor: "rgba(30, 41, 59, 0.78)",
          borderBottom: `1px solid ${THEME.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
          <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
          <span
            style={{
              marginLeft: 10,
              fontFamily: FONT.mono,
              fontSize: 28,
              fontWeight: 600,
              color: THEME.textSecondary,
            }}
          >
            {snippet.filename}
          </span>
        </div>
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 23,
            fontWeight: 700,
            color: THEME.pythonBlue,
          }}
        >
          {snippet.label ?? "PYTHON"}
        </span>
      </div>

      <div
        style={{
          padding: "26px 0",
          fontFamily: FONT.mono,
          fontSize,
          lineHeight: 1.56,
        }}
      >
        {lines.map((line, idx) => {
          const lineNo = idx + 1;
          const active =
            activeLines === undefined || activeLines.includes(lineNo);
          const meta = snippet.highlights?.[lineNo];
          const hl = HL[active && meta ? meta.kind : "normal"];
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
                gap: 16,
                padding: "6px 24px 6px 22px",
                backgroundColor: hl.bg,
                borderLeft: `6px solid ${hl.border}`,
                opacity: dimmed ? 0.36 : 1,
              }}
            >
              <div style={{ whiteSpace: "pre" }}>
                {tokenize(line, highlightUnderscore)}
              </div>
              {active && meta?.badge && (
                <span
                  style={{
                    flexShrink: 0,
                    padding: "5px 14px",
                    borderRadius: 999,
                    backgroundColor: hl.badgeBg,
                    color: hl.badgeColor,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: "0.02em",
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
