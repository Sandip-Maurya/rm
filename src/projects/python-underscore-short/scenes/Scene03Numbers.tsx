import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

export const Scene03Numbers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const activeLines = frame < 165 ? [1, 2] : [4];

  const compareSpring = spring({
    frame: frame - 165,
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
          translate: `0px ${interpolate(headerSpring, [0, 1], [-18, 0])}px`,
        }}
      >
        <FixBadge label="02 • READABLE NUMBERS" color={THEME.emerald} delay={0} />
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
          Stop Counting{" "}
          <span style={{ color: THEME.emerald }}>Zeros</span>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <VerticalCodeCard
          snippet={SHORT_SNIPPETS.numbers}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={40}
        />
      </div>

      {/* Visual Readability Comparison */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          gap: 18,
          opacity: compareSpring,
          translate: `0px ${interpolate(compareSpring, [0, 1], [18, 0])}px`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "24px 20px",
            borderRadius: 20,
            backgroundColor: "rgba(244, 63, 94, 0.12)",
            border: `2px solid ${THEME.coral}66`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT.sans, fontSize: 26, fontWeight: 700, color: "#FDA4AF" }}>
            HARD TO SCAN
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.mono, fontSize: 46, fontWeight: 800, color: THEME.text }}>
            1000000
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: "24px 20px",
            borderRadius: 20,
            backgroundColor: "rgba(16, 185, 129, 0.14)",
            border: `2px solid ${THEME.emerald}88`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT.sans, fontSize: 26, fontWeight: 700, color: "#6EE7B7" }}>
            EXACT SAME INT
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.mono, fontSize: 46, fontWeight: 900, color: THEME.pythonYellow }}>
            1_000_000
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
