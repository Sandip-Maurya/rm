import React from "react";
import { Lock, ShieldAlert, Unlock } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

const WALLS = [
  {
    num: "01",
    title: "Quantum Tunneling",
    hint: "Atomic Leak",
    unlocked: true,
    color: COLORS.sky,
    textColor: COLORS.skyLight,
    bg: "#0F172A",
    appearFrame: 10,
  },
  {
    num: "02",
    title: "???",
    hint: "LLM Bottleneck",
    unlocked: false,
    color: COLORS.amber,
    textColor: COLORS.amberLight,
    bg: "#151F36",
    appearFrame: 24,
  },
  {
    num: "03",
    title: "???",
    hint: "Nuclear Heat",
    unlocked: false,
    color: COLORS.coral,
    textColor: COLORS.coralLight,
    bg: "#151F36",
    appearFrame: 38,
  },
  {
    num: "04",
    title: "???",
    hint: "1961 Law",
    unlocked: false,
    color: COLORS.violet,
    textColor: "#DDD6FE",
    bg: "#151F36",
    appearFrame: 52,
  },
  {
    num: "05",
    title: "???",
    hint: "Cosmic End",
    unlocked: false,
    color: COLORS.coral,
    textColor: COLORS.coralLight,
    bg: "#260E18",
    appearFrame: 66,
  },
] as const;

export const Scene02WallsOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rowHighlight = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={COLORS.sky} />

      <SceneHeader
        badge="THE ROADMAP"
        headline={
          <>
            5 Walls{" "}
            <span style={{ color: COLORS.coralLight }}>Stopping AI</span>
          </>
        }
        accentColor={COLORS.sky}
        badgeTextColor={COLORS.skyLight}
      />

      {/* 5-Row Staggered Curiosity Stack */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          gap: 30,
          zIndex: 2,
        }}
      >
        {WALLS.map((wall) => {
          const pop = spring({
            frame: Math.max(0, frame - wall.appearFrame),
            fps,
            config: { damping: 14, stiffness: 190 },
          });

          const isFirstActive = wall.num === "01";
          const glowScale = isFirstActive ? 1 + rowHighlight * 0.025 : 1;

          return (
            <div
              key={wall.num}
              style={{
                height: 168,
                borderRadius: 26,
                backgroundColor: wall.bg,
                border: `2.5px solid ${
                  isFirstActive ? COLORS.sky : wall.color
                }`,
                boxShadow: isFirstActive
                  ? `0 16px 40px rgba(56, 189, 248, ${0.18 + rowHighlight * 0.18})`
                  : "0 14px 32px rgba(0, 0, 0, 0.45)",
                padding: "0 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: interpolate(pop, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${glowScale})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 20,
                    backgroundColor: `${wall.color}22`,
                    border: `2px solid ${wall.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT.mono,
                    fontSize: 34,
                    fontWeight: 700,
                    color: wall.textColor,
                  }}
                >
                  {wall.num}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    fontFamily: FONT.sans,
                    fontSize: 40,
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                    color: wall.unlocked ? COLORS.text : COLORS.textMuted,
                  }}
                >
                  {wall.unlocked ? (
                    <Unlock size={34} color={COLORS.sky} />
                  ) : (
                    <Lock size={32} color={wall.color} />
                  )}
                  <span>{wall.title}</span>
                </div>
              </div>

              <div
                style={{
                  padding: "10px 22px",
                  borderRadius: 999,
                  backgroundColor: `${wall.color}1E`,
                  border: `2px solid ${wall.color}`,
                  fontFamily: FONT.mono,
                  fontSize: 30,
                  fontWeight: 600,
                  color: wall.textColor,
                  whiteSpace: "nowrap",
                }}
              >
                {wall.hint}
              </div>
            </div>
          );
        })}
      </div>

      <BottomPill top={1385} color={COLORS.coral} bgColor="#260E18" appearFrame={74}>
        <ShieldAlert size={30} color={COLORS.coral} />
        <span style={{ color: COLORS.coralLight }}>Wait For Wall #5</span>
      </BottomPill>
    </AbsoluteFill>
  );
};
