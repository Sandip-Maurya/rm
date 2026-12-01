import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, THEME } from "../constants";
import type { HighlightKind, ShortSnippet } from "../types";

interface VerticalCodeCardProps {
  snippet: ShortSnippet;
  enterDelay?: number;
  activeLines?: number[];
  fontSize?: number;
  glitchFrame?: boolean;
}

const KEYWORDS = new Set([
  "try",
  "except",
  "else",
  "finally",
  "raise",
  "from",
  "as",
  "return",
  "pass",
  "int",
  "print",
]);

const TYPES = new Set([
  "Exception",
  "FileNotFoundError",
  "JSONDecodeError",
  "KeyError",
  "ValueError",
  "ConfigError",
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
};

const tokenize = (line: string): React.ReactNode => {
  const parts = line.split(/("[^"]*"|'[^']*'|\s+|[().,:[\]=])/g).filter(Boolean);
  return parts.map((part, idx) => {
    if (/^\s+$/.test(part)) return <span key={idx}>{part}</span>;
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
    if (TYPES.has(part)) {
      return (
        <span key={idx} style={{ color: THEME.type, fontWeight: 600 }}>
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

export const VerticalCodeCard: React.FC<VerticalCodeCardProps> = ({
  snippet,
  enterDelay = 0,
  activeLines,
  fontSize = 31,
  glitchFrame = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animFrame = frame - enterDelay;
  const entrance = spring({
    frame: animFrame,
    fps,
    config: { damping: 14, mass: 0.65, stiffness: 120 },
  });

  // Practice 04 anticipation & snap
  const translateY = interpolate(animFrame, [0, 6, 20], [42, -8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const jitterX = glitchFrame ? Math.sin(frame * 47) * 10 : 0;
  const lines = snippet.code.split("\n");

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: THEME.bgElevated,
        border: `1.5px solid ${glitchFrame ? THEME.coral : THEME.borderBright}`,
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: glitchFrame
          ? "0 20px 60px rgba(244, 63, 94, 0.35)"
          : "0 24px 60px rgba(0, 0, 0, 0.55)",
        opacity: entrance,
        transform: `translate(${jitterX}px, ${translateY}px)`,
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
              fontSize: 26,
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
            fontSize: 21,
            fontWeight: 700,
            color: THEME.pythonBlue,
          }}
        >
          PYTHON
        </span>
      </div>

      <div
        style={{
          padding: "26px 0",
          fontFamily: FONT.mono,
          fontSize,
          lineHeight: 1.54,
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
                padding: "5px 24px 5px 22px",
                backgroundColor: hl.bg,
                borderLeft: `6px solid ${hl.border}`,
                opacity: dimmed ? 0.38 : 1,
              }}
            >
              <div style={{ whiteSpace: "pre" }}>{tokenize(line)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
