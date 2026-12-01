import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

const RECAP_PILLS = [
  { text: "01 • Specific First", color: THEME.pythonBlue },
  { text: "02 • Tiny try + else:", color: THEME.emerald },
  { text: "03 • finally: + raise from", color: THEME.violet },
];

export const Scene05Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bounceY = Math.sin((frame / fps) * Math.PI * 3) * 8;
  const ctaSpring = spring({
    frame: frame - 18,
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
        }}
      >
        <FixBadge label="PYTHON CLEAN CODE" color={THEME.pythonYellow} delay={0} />
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 84,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          Stop Hiding Bugs.
        </div>
      </div>

      {/* 3 Quick Recap Pills */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {RECAP_PILLS.map((p, idx) => {
          const s = spring({
            frame: frame - idx * 6,
            fps,
            config: { damping: 15, mass: 0.6, stiffness: 135 },
          });
          return (
            <div
              key={p.text}
              style={{
                padding: "28px 32px",
                borderRadius: 22,
                backgroundColor: THEME.surface,
                border: `2px solid ${p.color}77`,
                fontFamily: FONT.mono,
                fontSize: 38,
                fontWeight: 800,
                color: p.color,
                textAlign: "center",
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [18, 0])}px)`,
              }}
            >
              {p.text}
            </div>
          );
        })}
      </div>

      {/* Bottom Link CTA */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "30px 32px",
          borderRadius: 24,
          backgroundColor: "rgba(56, 189, 248, 0.16)",
          border: `2px solid ${THEME.pythonBlue}88`,
          textAlign: "center",
          opacity: ctaSpring,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 40,
            fontWeight: 900,
            color: THEME.text,
          }}
        >
          Full Deep Dive Linked Below
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: FONT.sans,
            fontSize: 46,
            fontWeight: 900,
            color: THEME.pythonYellow,
            transform: `translateY(${bounceY}px)`,
          }}
        >
          ↓
        </div>
      </div>
    </AbsoluteFill>
  );
};
