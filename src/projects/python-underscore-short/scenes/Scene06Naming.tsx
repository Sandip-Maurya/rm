import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

const SIGNALS = [
  { syntax: "_name", meaning: "Internal / private hint", color: THEME.pythonBlue, start: 65, end: 135 },
  { syntax: "class_", meaning: "Avoid keyword clash", color: THEME.amber, start: 135, end: 215 },
  { syntax: "__init__", meaning: "Python dunder magic", color: THEME.violet, start: 215, end: 999 },
];

export const Scene06Naming: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const activeLines = frame < 135 ? [1] : frame < 215 ? [2] : [4, 5];

  return (
    <AbsoluteFill
      style={{
        paddingTop: SAFE_ZONE.top,
        paddingBottom: SAFE_ZONE.bottom,
        paddingLeft: SAFE_ZONE.left,
        paddingRight: SAFE_ZONE.right,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <VerticalBackdrop accentColor={THEME.pythonBlue} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          textAlign: "center",
          opacity: headerSpring,
          translate: `0px ${interpolate(headerSpring, [0, 1], [-18, 0])}px`,
        }}
      >
        <FixBadge label="05 • NAMING SIGNALS" color={THEME.pythonBlue} delay={0} />
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 82,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
          }}
        >
          Position Changes <span style={{ color: THEME.pythonYellow }}>Meaning</span>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <VerticalCodeCard
          snippet={SHORT_SNIPPETS.naming}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={40}
        />
      </div>

      {/* Practice 02 Staggered Naming Signal Tiers */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {SIGNALS.map((sig) => {
          const s = spring({
            frame: frame - sig.start,
            fps,
            config: { damping: 14, mass: 0.55, stiffness: 135 },
          });
          const isCurrent = frame >= sig.start && frame < sig.end;
          return (
            <div
              key={sig.syntax}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 28px",
                borderRadius: 18,
                backgroundColor: isCurrent ? `${sig.color}22` : THEME.surface,
                border: `2px solid ${isCurrent ? sig.color : `${sig.color}55`}`,
                opacity: s,
                translate: `0px ${interpolate(s, [0, 1], [16, 0])}px`,
              }}
            >
              <span style={{ fontFamily: FONT.mono, fontSize: 37, fontWeight: 900, color: sig.color }}>
                {sig.syntax}
              </span>
              <span style={{ fontFamily: FONT.sans, fontSize: 32, fontWeight: 700, color: THEME.text }}>
                {sig.meaning}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
