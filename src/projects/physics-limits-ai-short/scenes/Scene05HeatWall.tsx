import React from "react";
import { Flame, Thermometer } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import thermalImg from "../content/assets/03-thermal-core.jpg";
import { BottomPill } from "../components/BottomPill";
import { HeroMediaFrame } from "../components/HeroMediaFrame";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE, SCENE_DURATIONS } from "../constants";

export const Scene05HeatWall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const meterPop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const heatProgress = interpolate(frame, [95, 225], [0.22, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const watts = Math.round(interpolate(heatProgress, [0.22, 0.96], [24, 100]));
  const isCritical = frame >= 180;

  // Kinetic rising thermal embers over the hot silicon core
  const embers = [0, 0.16, 0.33, 0.5, 0.67, 0.84].map((offset, i) => {
    const t = (frame * 0.025 + offset) % 1;
    return {
      x: 454 + Math.sin(t * Math.PI * 3 + i * 1.4) * 90,
      y: interpolate(t, [0, 1], [460, 140]),
      size: 8 + (i % 3) * 4,
      opacity: interpolate(t, [0, 0.15, 0.85, 1], [0, 0.9, 0.8, 0]),
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={isCritical ? COLORS.coral : COLORS.amber} />

      <SceneHeader
        badge="WALL 03 • THERMAL LIMIT"
        headline={
          <>
            The <span style={{ color: COLORS.coralLight }}>Heat Wall</span>
          </>
        }
        accentColor={COLORS.coral}
        badgeTextColor={COLORS.coralLight}
      />

      <HeroMediaFrame
        src={thermalImg}
        top={305}
        height={800}
        zoomFrom={0.98}
        zoomTo={1.08}
        panY={-8}
        swayPx={8}
        slamOnEnter={false}
        durationInFrames={SCENE_DURATIONS.heatWall}
        objectPosition="50% 48%"
        borderColor={isCritical ? COLORS.coral : COLORS.amber}
      >
        {embers.map((em, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: em.x,
              top: em.y,
              width: em.size,
              height: em.size,
              borderRadius: 999,
              backgroundColor: idx % 2 === 0 ? COLORS.amberLight : COLORS.coralLight,
              boxShadow: `0 0 18px ${COLORS.coral}`,
              opacity: em.opacity,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </HeroMediaFrame>

      {/* Thermal Density Bar */}
      <div
        style={{
          position: "absolute",
          top: 1138,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          borderRadius: 26,
          backgroundColor: isCritical ? "#260E18" : COLORS.surface,
          border: `2.5px solid ${isCritical ? COLORS.coral : COLORS.amber}`,
          padding: "24px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          opacity: interpolate(meterPop, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(meterPop, [0, 1], [16, 0])}px)`,
          zIndex: 3,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: FONT.sans,
              fontSize: 34,
              fontWeight: 600,
              color: COLORS.text,
            }}
          >
            <Thermometer size={34} color={isCritical ? COLORS.coral : COLORS.amber} />
            <span>3D Stacked Die Flux</span>
          </div>
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 36,
              fontWeight: 700,
              color: isCritical ? COLORS.coralLight : COLORS.amberLight,
            }}
          >
            {watts} W/cm²
          </div>
        </div>

        <div
          style={{
            height: 24,
            borderRadius: 999,
            backgroundColor: "rgba(148, 163, 184, 0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${Math.round(heatProgress * 100)}%`,
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.sky}, ${COLORS.amber}, ${COLORS.coral})`,
            }}
          />
        </div>

        <div
          style={{
            fontFamily: FONT.mono,
            fontSize: 30,
            fontWeight: 600,
            color: isCritical ? COLORS.coralLight : COLORS.amberLight,
            textAlign: "right",
          }}
        >
          ≈ Nuclear Reactor Core Density
        </div>
      </div>

      <BottomPill top={1385} color={COLORS.coral} bgColor="#260E18" appearFrame={220}>
        <Flame size={30} color={COLORS.coral} />
        <span style={{ color: COLORS.coralLight }}>
          Fails Long Before 1414°C Melt
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
