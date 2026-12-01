import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

export const Scene03Else: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const activeLines = frame < 170 ? [1, 2] : [5, 6];

  const cardSpring = spring({
    frame: frame - 170,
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
      <VerticalBackdrop accentColor={THEME.emerald} />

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
        <FixBadge label="FIX 02 • KEEP TRY TINY" color={THEME.emerald} delay={0} />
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
          Move Follow-Up Work to{" "}
          <span style={{ fontFamily: FONT.mono, color: THEME.emerald }}>else:</span>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <VerticalCodeCard
          snippet={SHORT_SNIPPETS.elseBlock}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={38}
        />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "26px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(6, 36, 28, 0.88)",
          border: `2px solid ${THEME.emerald}88`,
          textAlign: "center",
          opacity: cardSpring,
          transform: `translateY(${interpolate(cardSpring, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 34,
            fontWeight: 800,
            color: "#6EE7B7",
          }}
        >
          ✅ Runs ONLY if try raised zero errors
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT.sans,
            fontSize: 27,
            color: THEME.textSecondary,
          }}
        >
          Bugs in start_server() never hide behind file errors.
        </div>
      </div>
    </AbsoluteFill>
  );
};
