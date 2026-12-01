import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

export const Scene02Specific: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const activeLines =
    frame < 140
      ? [1, 2]
      : frame < 206
        ? [3, 4]
        : frame < 271
          ? [5, 6]
          : [7, 8];

  const warnSpring = spring({
    frame: frame - 271,
    fps,
    config: { damping: 15, mass: 0.6, stiffness: 130 },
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
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-18, 0])}px)`,
        }}
      >
        <FixBadge label="FIX 01 • ORDER MATTERS" color={THEME.pythonBlue} delay={0} />
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 78,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
          }}
        >
          Catch <span style={{ color: THEME.pythonBlue }}>Specific</span> Errors First
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <VerticalCodeCard
          snippet={SHORT_SNIPPETS.specific}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={35}
        />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "26px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(30, 20, 10, 0.88)",
          border: `2px solid ${THEME.amber}88`,
          textAlign: "center",
          opacity: warnSpring,
          transform: `translateY(${interpolate(warnSpring, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 34,
            fontWeight: 800,
            color: "#FDE68A",
          }}
        >
          ⚠️ Save except Exception for the bottom
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT.sans,
            fontSize: 27,
            color: THEME.textSecondary,
          }}
        >
          Never at the top — or specific catches never run!
        </div>
      </div>
    </AbsoluteFill>
  );
};
