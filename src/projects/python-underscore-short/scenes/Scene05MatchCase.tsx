import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

export const Scene05MatchCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const activeLines = frame < 95 ? [2, 3] : [4, 5];

  const cardSpring = spring({
    frame: frame - 100,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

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
      <VerticalBackdrop accentColor={THEME.violet} />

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
        <FixBadge label="04 • PYTHON 3.10+ WILDCARD" color={THEME.violet} delay={0} />
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 84,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
          }}
        >
          Catch-All{" "}
          <span style={{ fontFamily: FONT.mono, color: THEME.violet }}>case _:</span>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <VerticalCodeCard
          snippet={SHORT_SNIPPETS.matchCase}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={44}
        />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "28px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(30, 16, 48, 0.88)",
          border: `2px solid ${THEME.violet}88`,
          textAlign: "center",
          opacity: cardSpring,
          translate: `0px ${interpolate(cardSpring, [0, 1], [18, 0])}px`,
        }}
      >
        <div style={{ fontFamily: FONT.sans, fontSize: 38, fontWeight: 800, color: "#E9D5FF" }}>
          🛡️ Clean fallback when nothing else matches
        </div>
        <div style={{ marginTop: 10, fontFamily: FONT.sans, fontSize: 31, color: THEME.textSecondary }}>
          Like <span style={{ fontFamily: FONT.mono, color: THEME.pythonYellow }}>default:</span> in switch statements—without binding a variable.
        </div>
      </div>
    </AbsoluteFill>
  );
};
