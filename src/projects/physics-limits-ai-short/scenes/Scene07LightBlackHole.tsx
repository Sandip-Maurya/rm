import React from "react";
import { Clock, Cpu, Globe, Zap } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import blackHoleImg from "../content/assets/04-black-hole-evap.jpg";
import { BottomPill } from "../components/BottomPill";
import { HeroMediaFrame } from "../components/HeroMediaFrame";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE, SCENE_DURATIONS } from "../constants";

export const Scene07LightBlackHole: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 255 ? "light" : frame < 515 ? "density" : "blackhole";

  // Beat A (0..255): Practice53-style spacious SystemDesign light-lag path
  const lightEnter = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 165 },
  });
  const photonY = interpolate(frame % 120, [0, 120], [585, 965]);

  // Beat B (255..515): Practice02-style StaggeredCascade (2 clean hero cards)
  const card1Pop = spring({
    frame: Math.max(0, frame - 265),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const card2Pop = spring({
    frame: Math.max(0, frame - 350),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  // Beat C (515..774): Gargantua Black Hole Collapse
  const collapseCardPop = spring({
    frame: Math.max(0, frame - 525),
    fps,
    config: { damping: 14, stiffness: 175 },
  });

  const hawkingMotes = [0, 0.25, 0.5, 0.75].map((offset, i) => {
    const angle = (frame * 0.045 + offset * Math.PI * 2) % (Math.PI * 2);
    const radius = 210 + (i % 2) * 55;
    return {
      x: 454 + Math.cos(angle) * radius,
      y: 440 + Math.sin(angle) * (radius * 0.45),
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={phase === "light" ? COLORS.sky : COLORS.coral} />

      <SceneHeader
        badge={
          phase === "blackhole"
            ? "WALL 05 • BLACK HOLE COLLAPSE"
            : "WALL 05 • SPACE-TIME TRAP"
        }
        headline={
          phase === "blackhole" ? (
            <>
              Crushed Into a{" "}
              <span style={{ color: COLORS.coralLight }}>Black Hole</span>
            </>
          ) : phase === "density" ? (
            <>
              Pack It{" "}
              <span style={{ color: COLORS.coralLight }}>Too Dense?</span>
            </>
          ) : (
            <>
              Too Big ={" "}
              <span style={{ color: COLORS.skyLight }}>Too Slow</span>
            </>
          )
        }
        accentColor={phase === "light" ? COLORS.sky : COLORS.coral}
        badgeTextColor={phase === "light" ? COLORS.skyLight : COLORS.coralLight}
      />

      {/* BEAT A (0..255): Practice53-Style Spacious Solar-System Light Delay */}
      {phase === "light" && (
        <div
          style={{
            opacity: interpolate(lightEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(lightEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 390,
              left: SAFE_ZONE.left + 32,
              width: SAFE_ZONE.contentWidth - 64,
              height: 185,
              borderRadius: 28,
              backgroundColor: COLORS.surface,
              border: `2.5px solid ${COLORS.sky}`,
              padding: "0 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 2,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Globe size={44} color={COLORS.sky} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 40,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                Core A
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 30,
                fontWeight: 600,
                color: COLORS.skyLight,
              }}
            >
              SOLAR CHIP
            </span>
          </div>

          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
          >
            <line
              x1={SAFE_ZONE.centerX}
              y1={580}
              x2={SAFE_ZONE.centerX}
              y2={980}
              stroke={COLORS.sky}
              strokeWidth={5}
              strokeDasharray="14 14"
              strokeOpacity={0.75}
            />
            <circle cx={SAFE_ZONE.centerX} cy={photonY} r={16} fill={COLORS.amber} />
          </svg>

          <div
            style={{
              position: "absolute",
              top: 745,
              left: SAFE_ZONE.centerX + 36,
              padding: "12px 24px",
              borderRadius: 999,
              backgroundColor: "#261C0A",
              border: `2px solid ${COLORS.amber}`,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: FONT.mono,
              fontSize: 30,
              fontWeight: 600,
              color: COLORS.amberLight,
              zIndex: 3,
            }}
          >
            <Clock size={28} color={COLORS.amber} />
            <span>~8 HR WAIT (c)</span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 990,
              left: SAFE_ZONE.left + 32,
              width: SAFE_ZONE.contentWidth - 64,
              height: 185,
              borderRadius: 28,
              backgroundColor: COLORS.surface,
              border: `2.5px solid ${COLORS.sky}`,
              padding: "0 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 2,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Cpu size={44} color={COLORS.sky} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 40,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                Core B
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 30,
                fontWeight: 600,
                color: COLORS.amberLight,
              }}
            >
              1 PROMPT
            </span>
          </div>
        </div>
      )}

      {/* BEAT B (255..515): Practice02-Style StaggeredCascade (2 spacious hero cards) */}
      {phase === "density" && (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: SAFE_ZONE.left + 20,
            width: SAFE_ZONE.contentWidth - 40,
            display: "flex",
            flexDirection: "column",
            gap: 56,
            zIndex: 2,
          }}
        >
          <div
            style={{
              height: 310,
              borderRadius: 32,
              backgroundColor: "#261C0A",
              border: `3px solid ${COLORS.amber}`,
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: interpolate(card1Pop, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(card1Pop, [0, 1], [40, 0])}px) scale(${interpolate(card1Pop, [0, 1], [0.9, 1])})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: FONT.mono,
                fontSize: 30,
                fontWeight: 600,
                color: COLORS.amberLight,
              }}
            >
              <Zap size={32} color={COLORS.amber} />
              <span>BREMERMANN&apos;S LIMIT</span>
            </div>
            <div
              style={{
                fontFamily: FONT.mono,
                fontSize: 58,
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              1.36 × 10⁵⁰
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 34,
                fontWeight: 600,
                color: COLORS.amberLight,
              }}
            >
              Max Bits / Sec / Kg
            </div>
          </div>

          <div
            style={{
              height: 310,
              borderRadius: 32,
              backgroundColor: "#260E18",
              border: `3px solid ${COLORS.coral}`,
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: interpolate(card2Pop, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(card2Pop, [0, 1], [40, 0])}px) scale(${interpolate(card2Pop, [0, 1], [0.9, 1])})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: FONT.mono,
                fontSize: 30,
                fontWeight: 600,
                color: COLORS.coralLight,
              }}
            >
              <Cpu size={32} color={COLORS.coral} />
              <span>BEKENSTEIN BOUND</span>
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 52,
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              Max Bits / Area
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 34,
                fontWeight: 600,
                color: COLORS.coralLight,
              }}
            >
              Exceed It → Gravity Collapses
            </div>
          </div>
        </div>
      )}

      {/* BEAT C (515..774): Black Hole Collapse */}
      {phase === "blackhole" && (
        <>
          <HeroMediaFrame
            src={blackHoleImg}
            top={305}
            height={880}
            zoomFrom={0.95}
            zoomTo={1.07}
            panY={-6}
            swayPx={8}
            slamOnEnter
            durationInFrames={SCENE_DURATIONS.lightBlackHole}
            fadeStartFrame={515}
            objectPosition="50% 50%"
            borderColor={COLORS.coral}
          >
            {hawkingMotes.map((m, idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: m.x,
                  top: m.y,
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: idx % 2 === 0 ? COLORS.skyLight : COLORS.amberLight,
                  boxShadow: `0 0 16px ${COLORS.sky}`,
                  opacity: 0.75,
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}
          </HeroMediaFrame>

          <div
            style={{
              position: "absolute",
              top: 1218,
              left: SAFE_ZONE.left,
              width: SAFE_ZONE.contentWidth,
              padding: "20px 30px",
              borderRadius: 24,
              backgroundColor: "#260E18",
              border: `2.5px solid ${COLORS.coral}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: interpolate(collapseCardPop, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(collapseCardPop, [0, 1], [14, 0])}px)`,
              zIndex: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 34,
                fontWeight: 600,
                color: COLORS.text,
              }}
            >
              Gravitational Collapse
            </span>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.coralLight,
              }}
            >
              1 kg Black Hole
            </span>
          </div>
        </>
      )}

      <BottomPill
        top={1360}
        color={phase === "light" ? COLORS.sky : COLORS.coral}
        bgColor={phase === "light" ? COLORS.surface : "#260E18"}
        appearFrame={phase === "blackhole" ? 555 : 40}
      >
        <span
          style={{
            color: phase === "light" ? COLORS.skyLight : COLORS.coralLight,
          }}
        >
          {phase === "blackhole"
            ? "Hawking Evaporation < 10⁻¹⁶ sec"
            : phase === "density"
              ? "Too Dense = Black Hole"
              : "Too Big = Light Speed Bottleneck"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
