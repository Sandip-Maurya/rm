import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

export const Scene02Throwaway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const activeLines = frame < 155 ? [1, 2] : [4, 5];

  const unpackSpring = spring({
    frame: frame - 160,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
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
          translate: `0px ${interpolate(headerSpring, [0, 1], [-18, 0])}px`,
        }}
      >
        <FixBadge label="01 • THROWAWAY VALUES" color={THEME.pythonBlue} delay={0} />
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
          Ignore What You <span style={{ color: THEME.pythonBlue }}>Skip</span>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <VerticalCodeCard
          snippet={SHORT_SNIPPETS.throwaway}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={36}
        />
      </div>

      {/* Visual *_ Unpacking Diagram */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "26px 26px",
          borderRadius: 22,
          backgroundColor: THEME.surface,
          border: `2px solid ${THEME.emerald}77`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          opacity: unpackSpring,
          translate: `0px ${interpolate(unpackSpring, [0, 1], [18, 0])}px`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "16px 12px",
            borderRadius: 14,
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: `1.5px solid ${THEME.pythonBlue}88`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT.mono, fontSize: 28, color: THEME.pythonBlue, fontWeight: 800 }}>
            first
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 42, color: THEME.text, fontWeight: 900 }}>
            1
          </div>
        </div>

        <div
          style={{
            flex: 1.45,
            padding: "16px 12px",
            borderRadius: 14,
            backgroundColor: "rgba(250, 204, 21, 0.1)",
            border: `1.5px dashed ${THEME.pythonYellow}77`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT.mono, fontSize: 27, color: THEME.pythonYellow, fontWeight: 800 }}>
            *_ (skipped)
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 36, color: THEME.muted, fontWeight: 700 }}>
            2, 3
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: "16px 12px",
            borderRadius: 14,
            backgroundColor: "rgba(16, 185, 129, 0.16)",
            border: `1.5px solid ${THEME.emerald}88`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT.mono, fontSize: 28, color: THEME.emerald, fontWeight: 800 }}>
            last
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 42, color: THEME.text, fontWeight: 900 }}>
            4
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
