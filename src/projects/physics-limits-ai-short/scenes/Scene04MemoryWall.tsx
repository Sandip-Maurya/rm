import React from "react";
import { ChefHat, Database, Flame, Hourglass } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene04MemoryWall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isEnergyPhase = frame >= 265;

  // Beat A (0..265): Spacious Chef vs Slow Helper flow (Practice54 style)
  const flowEnter = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const flowOpacity = isEnergyPhase
    ? 0
    : interpolate(frame, [0, 12, 245, 265], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const packetT = (frame * 0.014) % 1;
  const packetY = interpolate(packetT, [0, 1], [610, 910]);

  // Beat B (265..539): Staggered Bar Chart (Practice12 style) — single focal visual
  const chartEnter = spring({
    frame: Math.max(0, frame - 265),
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const mathBar = interpolate(frame, [285, 325], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dataBar = interpolate(frame, [305, 365], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={isEnergyPhase ? COLORS.coral : COLORS.amber} />

      <SceneHeader
        badge="WALL 02 • LLM BOTTLENECK"
        headline={
          <>
            The <span style={{ color: COLORS.amberLight }}>Memory Wall</span>
          </>
        }
        accentColor={COLORS.amber}
        badgeTextColor={COLORS.amberLight}
      />

      {/* BEAT A: Chef Waiting On Slow Helper (0..265f) */}
      {!isEnergyPhase && (
        <div style={{ opacity: flowOpacity }}>
          <div
            style={{
              position: "absolute",
              top: 380,
              left: SAFE_ZONE.left + 20,
              width: SAFE_ZONE.contentWidth - 40,
              height: 210,
              borderRadius: 30,
              backgroundColor: COLORS.surface,
              border: `2.5px solid ${COLORS.amber}`,
              padding: "0 36px",
              display: "flex",
              alignItems: "center",
              gap: 24,
              transform: `translateY(${interpolate(flowEnter, [0, 1], [18, 0])}px)`,
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 22,
                backgroundColor: "#261C0A",
                border: `2px solid ${COLORS.amber}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Database size={44} color={COLORS.amber} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 42,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                Slow Helper (RAM)
              </div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 30,
                  fontWeight: 600,
                  color: COLORS.amberLight,
                  marginTop: 6,
                }}
              >
                1 Ingredient At A Time
              </div>
            </div>
          </div>

          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
          >
            <line
              x1={SAFE_ZONE.centerX}
              y1={596}
              x2={SAFE_ZONE.centerX}
              y2={920}
              stroke={COLORS.amber}
              strokeWidth={5}
              strokeDasharray="14 14"
              strokeOpacity={0.75}
            />
            <circle cx={SAFE_ZONE.centerX} cy={packetY} r={15} fill={COLORS.amberLight} />
          </svg>

          <div
            style={{
              position: "absolute",
              top: 730,
              left: SAFE_ZONE.centerX + 36,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "#261C0A",
              border: `2px solid ${COLORS.amber}`,
              fontFamily: FONT.mono,
              fontSize: 30,
              fontWeight: 600,
              color: COLORS.amberLight,
              zIndex: 3,
            }}
          >
            NARROW BUS
          </div>

          <div
            style={{
              position: "absolute",
              top: 930,
              left: SAFE_ZONE.left + 20,
              width: SAFE_ZONE.contentWidth - 40,
              height: 210,
              borderRadius: 30,
              backgroundColor: "#260E18",
              border: `2.5px solid ${COLORS.coral}`,
              padding: "0 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 2,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: 22,
                  backgroundColor: "rgba(244, 63, 94, 0.16)",
                  border: `2px solid ${COLORS.coral}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ChefHat size={44} color={COLORS.coral} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 42,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  Master Chef (GPU)
                </div>
                <div
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 30,
                    fontWeight: 600,
                    color: COLORS.coralLight,
                    marginTop: 6,
                  }}
                >
                  Stuck Idle
                </div>
              </div>
            </div>

            <Hourglass size={42} color={COLORS.coral} />
          </div>
        </div>
      )}

      {/* BEAT B: Practice12-Style Oversized Staggered Bar Chart (265..539f) */}
      {isEnergyPhase && (
        <div
          style={{
            position: "absolute",
            top: 390,
            left: SAFE_ZONE.left + 16,
            width: SAFE_ZONE.contentWidth - 32,
            height: 840,
            borderRadius: 34,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${COLORS.coral}`,
            padding: "46px 42px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: interpolate(chartEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(chartEnter, [0, 1], [24, 0])}px)`,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 32,
              fontWeight: 600,
              color: COLORS.textMuted,
              textAlign: "center",
            }}
          >
            LLM ENERGY COST PER STEP
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              padding: "40px 20px 10px",
              gap: 48,
            }}
          >
            {/* Bar 1: Do Math (1x) */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                height: "100%",
                gap: 18,
              }}
            >
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 44,
                  fontWeight: 700,
                  color: COLORS.emeraldLight,
                }}
              >
                1×
              </span>
              <div
                style={{
                  width: 170,
                  height: `${Math.max(24, Math.round(mathBar * 44))}px`,
                  borderRadius: 18,
                  backgroundColor: COLORS.emerald,
                }}
              />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 36,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                Do Math
              </span>
            </div>

            {/* Bar 2: Move Data (1,000x) */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                height: "100%",
                gap: 18,
              }}
            >
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 46,
                  fontWeight: 700,
                  color: COLORS.coralLight,
                }}
              >
                1,000×
              </span>
              <div
                style={{
                  width: 170,
                  height: `${Math.round(dataBar * 460)}px`,
                  borderRadius: 22,
                  background: `linear-gradient(180deg, ${COLORS.coral}, ${COLORS.amber})`,
                  boxShadow: "0 0 36px rgba(244, 63, 94, 0.35)",
                }}
              />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 36,
                  fontWeight: 600,
                  color: COLORS.coralLight,
                }}
              >
                Move Data
              </span>
            </div>
          </div>
        </div>
      )}

      <BottomPill top={1360} color={COLORS.coral} bgColor="#260E18" appearFrame={285}>
        <Flame size={30} color={COLORS.coral} />
        <span style={{ color: COLORS.coralLight }}>Starved Waiting For Data</span>
      </BottomPill>
    </AbsoluteFill>
  );
};
