import React from "react";
import { Flame, Lock, Sparkles } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import sunVaultImg from "../content/assets/01-sun-vault.jpg";
import { BottomPill } from "../components/BottomPill";
import { HeroMediaFrame } from "../components/HeroMediaFrame";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE, SCENE_DURATIONS } from "../constants";

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lockReveal = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const sunFailReveal = spring({
    frame: Math.max(0, frame - 355),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const is20M = frame >= 495;
  const sunCount = Math.round(
    interpolate(frame, [495, 548], [1, 20], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Kinetic rising energy motes along the plasma stream
  const sparks = [0, 0.2, 0.4, 0.6, 0.8].map((offset, i) => {
    const t = (frame * 0.026 + offset) % 1;
    return {
      x: 320 + Math.sin(t * Math.PI * 3 + i) * 18,
      y: interpolate(t, [0, 1], [590, 290]),
      size: 10 + (i % 3) * 4,
      opacity: interpolate(t, [0, 0.15, 0.85, 1], [0, 0.95, 0.95, 0]),
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={is20M ? COLORS.coral : COLORS.amber} />

      <SceneHeader
        badge={is20M ? "PHYSICS LIMIT" : "THINK AI SCALES FOREVER?"}
        headline={
          is20M ? (
            <>
              You&apos;d Need{" "}
              <span style={{ color: COLORS.amberLight }}>20M Suns</span>
            </>
          ) : (
            <>
              Count Your{" "}
              <span style={{ color: COLORS.skyLight }}>Password?</span>
            </>
          )
        }
        accentColor={is20M ? COLORS.coral : COLORS.amber}
        badgeTextColor={is20M ? COLORS.coralLight : COLORS.amberLight}
      />

      {/* Pure visual artwork — zero text inside, unclipped 2:3 framing */}
      <HeroMediaFrame
        src={sunVaultImg}
        top={325}
        height={880}
        left={SAFE_ZONE.centerX - 310}
        width={620}
        zoomFrom={0.98}
        zoomTo={1.05}
        panY={-6}
        swayPx={6}
        slamOnEnter={false}
        durationInFrames={SCENE_DURATIONS.hook}
        objectPosition="50% 49%"
        borderColor={is20M ? COLORS.coral : COLORS.amber}
      >
        {sparks.map((s, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              borderRadius: 999,
              backgroundColor: COLORS.amberLight,
              boxShadow: `0 0 22px ${COLORS.amber}`,
              opacity: s.opacity,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </HeroMediaFrame>

      {/* High-contrast dark info row BELOW image */}
      <div
        style={{
          position: "absolute",
          top: 1235,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          gap: 20,
          zIndex: 4,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 22,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${COLORS.sky}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            fontFamily: FONT.sans,
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.skyLight,
            opacity: interpolate(lockReveal, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(lockReveal, [0, 1], [14, 0])}px)`,
          }}
        >
          <Lock size={30} color={COLORS.sky} />
          <span>256-Bit Bank Lock</span>
        </div>

        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 22,
            backgroundColor: "#260E18",
            border: `2.5px solid ${COLORS.coral}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            fontFamily: FONT.sans,
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.coralLight,
            opacity: interpolate(sunFailReveal, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(sunFailReveal, [0, 1], [14, 0])}px)`,
          }}
        >
          <Flame size={30} color={COLORS.coral} />
          <span>1 Sun = Still Fails</span>
        </div>
      </div>

      <BottomPill
        top={1380}
        color={is20M ? COLORS.amber : COLORS.sky}
        bgColor={is20M ? "#261C0A" : COLORS.surface}
        appearFrame={485}
      >
        <Sparkles size={30} color={COLORS.amber} />
        <span style={{ color: COLORS.amberLight }}>
          {sunCount},000,000 SUNS
        </span>
        <span style={{ color: COLORS.text }}>JUST TO COUNT 2²⁵⁶</span>
      </BottomPill>
    </AbsoluteFill>
  );
};
