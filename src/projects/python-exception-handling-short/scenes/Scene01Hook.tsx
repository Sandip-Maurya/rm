import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const isGlitch = frame >= 215 && frame < 225;
  const activeLines =
    frame < 215 ? undefined : frame < 293 ? [4, 5] : [3, 4, 5];

  const habitSpring = spring({
    frame: frame - 450,
    fps,
    config: { damping: 14, mass: 0.55, stiffness: 135 },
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
      <VerticalBackdrop accentColor={THEME.coral} />

      {/* Top Hook Header */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          textAlign: "center",
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-20, 0])}px)`,
        }}
      >
        <FixBadge label="🚨 02:00 AM • PROD DOWN" color={THEME.coral} delay={0} pulse />

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 88,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          Empty Logs.{" "}
          <span style={{ color: THEME.pythonYellow }}>Why?</span>
        </div>

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 32,
            fontWeight: 600,
            color: THEME.textSecondary,
          }}
        >
          Typo silently swallowed by{" "}
          <span style={{ fontFamily: FONT.mono, color: "#FDA4AF", fontWeight: 700 }}>
            except: pass
          </span>
        </div>
      </div>

      {/* Middle: Code Card */}
      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <VerticalCodeCard
          snippet={SHORT_SNIPPETS.hook}
          enterDelay={18}
          activeLines={activeLines}
          fontSize={38}
          glitchFrame={isGlitch}
        />
      </div>

      {/* Bottom Callouts */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          width: "100%",
        }}
      >
        <FixBadge
          label="⛔ EVEN BLOCKS CTRL + C!"
          color={THEME.amber}
          delay={377}
          pulse
        />

        <div
          style={{
            width: "100%",
            textAlign: "center",
            padding: "20px 32px",
            borderRadius: 20,
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            border: `2px solid ${THEME.pythonBlue}77`,
            fontFamily: FONT.sans,
            fontSize: 34,
            fontWeight: 800,
            color: THEME.pythonBlue,
            opacity: habitSpring,
            transform: `translateY(${interpolate(habitSpring, [0, 1], [16, 0])}px)`,
          }}
        >
          3 Quick Habits to Fix It ↓
        </div>
      </div>
    </AbsoluteFill>
  );
};
