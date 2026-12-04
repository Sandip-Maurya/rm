import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

const FIVE_JOBS = [
  { code: "for _", label: "Throwaway", color: THEME.pythonBlue, delay: 122 },
  { code: "1_000_000", label: "Readable", color: THEME.emerald, delay: 132 },
  { code: ">>> _", label: "REPL", color: THEME.amber, delay: 142 },
  { code: "case _:", label: "Wildcard", color: THEME.violet, delay: 152 },
  { code: "__init__", label: "Dunder", color: THEME.pythonYellow, delay: 162 },
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const revealSpring = spring({
    frame: frame - 115,
    fps,
    config: { damping: 13, mass: 0.55, stiffness: 150 },
  });

  const heroPulse = 1 + 0.04 * Math.sin((frame / fps) * Math.PI * 2.5);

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
      <VerticalBackdrop accentColor={THEME.pythonYellow} />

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
          translate: `0px ${interpolate(headerSpring, [0, 1], [-22, 0])}px`,
        }}
      >
        <FixBadge label="PYTHON SECRETS • _" color={THEME.pythonYellow} delay={0} pulse />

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
          Just for{" "}
          <span style={{ color: THEME.pythonBlue }}>Variable Names?</span>
        </div>

        <div
          style={{
            marginTop: 4,
            padding: "12px 28px",
            borderRadius: 16,
            backgroundColor: "rgba(250, 204, 21, 0.14)",
            border: `2px solid ${THEME.pythonYellow}77`,
            fontFamily: FONT.sans,
            fontSize: 40,
            fontWeight: 800,
            color: THEME.pythonYellow,
            opacity: revealSpring,
            scale: `${interpolate(revealSpring, [0, 1], [0.88, 1])}`,
          }}
        >
          Wait—it has 5 Secret Jobs!
        </div>
      </div>

      {/* Center Hero Underscore Medallion */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${THEME.pythonYellow}3A 0%, transparent 70%)`,
            filter: "blur(24px)",
            scale: `${heroPulse}`,
          }}
        />
        <div
          style={{
            position: "relative",
            width: 310,
            height: 310,
            borderRadius: 48,
            backgroundColor: THEME.bgElevated,
            border: `3px solid ${THEME.pythonYellow}99`,
            boxShadow: `0 24px 70px rgba(0, 0, 0, 0.65), 0 0 50px ${THEME.pythonYellow}28`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            scale: `${interpolate(headerSpring, [0, 1], [0.8, 1]) * heroPulse}`,
          }}
        >
          <div
            style={{
              width: 132,
              height: 22,
              borderRadius: 8,
              backgroundColor: THEME.pythonYellow,
              boxShadow: `0 0 28px ${THEME.pythonYellow}66`,
              marginTop: 28,
            }}
          />
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 24,
              fontWeight: 700,
              color: THEME.muted,
              letterSpacing: "0.08em",
            }}
          >
            UNDERSCORE
          </span>
        </div>
      </div>

      {/* Bottom 5 Staggered Role Chips */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 14,
        }}
      >
        {FIVE_JOBS.map((job) => {
          const s = spring({
            frame: frame - job.delay,
            fps,
            config: { damping: 14, mass: 0.55, stiffness: 145 },
          });
          return (
            <div
              key={job.code}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 22px",
                borderRadius: 18,
                backgroundColor: THEME.surface,
                border: `2px solid ${job.color}77`,
                opacity: s,
                translate: `0px ${interpolate(s, [0, 1], [22, 0])}px`,
              }}
            >
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 27,
                  fontWeight: 800,
                  color: job.color,
                }}
              >
                {job.code}
              </span>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 23,
                  fontWeight: 700,
                  color: THEME.textSecondary,
                }}
              >
                {job.label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
