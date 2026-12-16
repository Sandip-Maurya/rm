import React from "react";
import { Cpu, Lightbulb, ToggleLeft } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import tunnelingImg from "../content/assets/02-quantum-tunneling.jpg";
import { BottomPill } from "../components/BottomPill";
import { HeroMediaFrame } from "../components/HeroMediaFrame";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE, SCENE_DURATIONS } from "../constants";

export const Scene03Tunneling: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleBadge = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const switchAnalogy = frame >= 310;
  const analogyPop = spring({
    frame: Math.max(0, frame - 310),
    fps,
    config: { damping: 13, stiffness: 185 },
  });

  const bulbPulse = 0.78 + 0.22 * Math.sin(frame * 0.25);

  // Kinetic electron wave pulses sweeping left-to-right across the gate
  const electrons = [0, 0.33, 0.66].map((offset, i) => {
    const t = (frame * 0.022 + offset) % 1;
    return {
      x: interpolate(t, [0, 1], [40, 680]),
      y: 405 + Math.sin(t * Math.PI * 4 + i) * 30,
      opacity: interpolate(t, [0, 0.1, 0.9, 1], [0, 0.9, 0.65, 0]),
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={switchAnalogy ? COLORS.amber : COLORS.sky} />

      <SceneHeader
        badge="WALL 01 • ATOMIC LIMIT"
        headline={
          <>
            Quantum{" "}
            <span style={{ color: COLORS.skyLight }}>Tunneling</span>
          </>
        }
        accentColor={COLORS.sky}
        badgeTextColor={COLORS.skyLight}
      />

      {/* Clean scale bar ABOVE image */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(scaleBadge, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(scaleBadge, [0, 1], [10, 0])}px)`,
          zIndex: 4,
        }}
      >
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            border: `2px solid ${COLORS.sky}`,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            fontFamily: FONT.mono,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.skyLight,
          }}
        >
          <Cpu size={28} color={COLORS.sky} />
          <span>1947 → FEW ATOMS WIDE</span>
        </div>
      </div>

      {/* Pure visual artwork — zero text inside, unclipped barrier */}
      <HeroMediaFrame
        src={tunnelingImg}
        top={375}
        height={810}
        left={SAFE_ZONE.centerX - 360}
        width={720}
        zoomFrom={0.98}
        zoomTo={1.07}
        panY={-6}
        swayPx={8}
        slamOnEnter={false}
        durationInFrames={SCENE_DURATIONS.tunneling}
        objectPosition="50% 50%"
        borderColor={switchAnalogy ? COLORS.amber : COLORS.sky}
      >
        {electrons.map((el, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: el.x,
              top: el.y,
              width: 16,
              height: 16,
              borderRadius: 999,
              backgroundColor: idx % 2 === 0 ? COLORS.skyLight : COLORS.amberLight,
              boxShadow: `0 0 24px ${idx % 2 === 0 ? COLORS.sky : COLORS.amber}`,
              opacity: el.opacity,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </HeroMediaFrame>

      {/* High-contrast comparison cards BELOW image */}
      {switchAnalogy && (
        <div
          style={{
            position: "absolute",
            top: 1212,
            left: SAFE_ZONE.left,
            width: SAFE_ZONE.contentWidth,
            display: "flex",
            gap: 20,
            opacity: interpolate(analogyPop, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(analogyPop, [0, 1], [16, 0])}px)`,
            zIndex: 4,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "20px 22px",
              borderRadius: 22,
              backgroundColor: "#260E18",
              border: `2.5px solid ${COLORS.coral}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontFamily: FONT.sans,
              fontSize: 34,
              fontWeight: 600,
              color: COLORS.coralLight,
            }}
          >
            <ToggleLeft size={34} color={COLORS.coral} />
            <span>Switch: OFF</span>
          </div>

          <div
            style={{
              flex: 1,
              padding: "20px 22px",
              borderRadius: 22,
              backgroundColor: "#261C0A",
              border: `2.5px solid ${COLORS.amber}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontFamily: FONT.sans,
              fontSize: 34,
              fontWeight: 600,
              color: COLORS.amberLight,
              boxShadow: `0 0 ${Math.round(28 * bulbPulse)}px rgba(245, 158, 11, 0.3)`,
            }}
          >
            <Lightbulb size={34} color={COLORS.amber} />
            <span>Bulb: STILL ON</span>
          </div>
        </div>
      )}

      <BottomPill top={1360} color={COLORS.coral} bgColor="#260E18" appearFrame={240}>
        <span style={{ color: COLORS.coralLight }}>
          Electrons Ghost Straight Through
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
