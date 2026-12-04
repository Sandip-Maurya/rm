import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

const RECAP_PILLS = [
  { num: "01", code: "for _ / *_", text: "Throwaway", color: THEME.pythonBlue },
  { num: "02", code: "1_000_000", text: "Readable", color: THEME.emerald },
  { num: "03", code: ">>> _", text: "REPL Last", color: THEME.amber },
  { num: "04", code: "case _:", text: "Wildcard", color: THEME.violet },
  { num: "05", code: "_x / __x__", text: "Naming", color: THEME.pythonYellow },
];

export const Scene07Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bounceY = Math.sin((frame / fps) * Math.PI * 3) * 7;
  const ctaSpring = spring({
    frame: frame - 32,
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
      <VerticalBackdrop accentColor={THEME.pythonYellow} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          textAlign: "center",
        }}
      >
        <FixBadge label="5 JOBS • 1 SYMBOL" color={THEME.pythonYellow} delay={0} />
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
          Which One <span style={{ color: THEME.pythonBlue }}>Surprised</span> You?
        </div>
      </div>

      {/* 5 Compact Recap Pills */}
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
        {RECAP_PILLS.map((p, idx) => {
          const s = spring({
            frame: frame - idx * 5,
            fps,
            config: { damping: 15, mass: 0.6, stiffness: 140 },
          });
          return (
            <div
              key={p.num}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 28px",
                borderRadius: 18,
                backgroundColor: THEME.surface,
                border: `2px solid ${p.color}77`,
                opacity: s,
                translate: `0px ${interpolate(s, [0, 1], [16, 0])}px`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span style={{ fontFamily: FONT.mono, fontSize: 30, fontWeight: 900, color: p.color }}>
                  {p.num}
                </span>
                <span style={{ fontFamily: FONT.mono, fontSize: 36, fontWeight: 800, color: THEME.text }}>
                  {p.code}
                </span>
              </div>
              <span style={{ fontFamily: FONT.sans, fontSize: 32, fontWeight: 700, color: p.color }}>
                {p.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "28px 30px",
          borderRadius: 24,
          backgroundColor: "rgba(56, 189, 248, 0.16)",
          border: `2px solid ${THEME.pythonBlue}88`,
          textAlign: "center",
          opacity: ctaSpring,
          translate: `0px ${interpolate(ctaSpring, [0, 1], [18, 0])}px`,
        }}
      >
        <div style={{ fontFamily: FONT.sans, fontSize: 42, fontWeight: 900, color: THEME.text }}>
          Comment 1–5 Below & Subscribe
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT.sans,
            fontSize: 42,
            fontWeight: 900,
            color: THEME.pythonYellow,
            translate: `0px ${bounceY}px`,
          }}
        >
          ↓
        </div>
      </div>
    </AbsoluteFill>
  );
};
