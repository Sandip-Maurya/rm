import React, { useLayoutEffect, useRef } from "react";
import { Flame, Sparkles, Trash2 } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

function hashFloat(seed: number): number {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

export const Scene06Landauer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const isComparisonPhase = frame >= 425;
  const bitErased = frame >= 220;

  const tilePop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  // Practice44-style deterministic rising heat wisps when bit is deleted (Beat A: 0..425)
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isComparisonPhase) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, 907, 900);
    if (!bitErased) return;

    const maxLife = 50;
    const oldest = Math.max(220, frame - maxLife);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    for (let sf = oldest; sf <= frame; sf++) {
      for (let sub = 0; sub < 2; sub++) {
        const age = frame - (sf + sub * 0.5);
        if (age < 0 || age >= maxLife) continue;
        const id = sf * 11 + sub * 7;
        const lifeFrac = age / maxLife;
        const px = 454 + (hashFloat(id) - 0.5) * 160 + Math.sin(age * 0.14 + id) * 34;
        const py = 540 - age * 7.8;
        const r = 10 + lifeFrac * 34;
        const alpha = (1 - lifeFrac) * 0.24;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, r);
        grad.addColorStop(0, `rgba(253, 164, 175, ${alpha})`);
        grad.addColorStop(0.5, `rgba(244, 63, 94, ${alpha * 0.65})`);
        grad.addColorStop(1, "rgba(244, 63, 94, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }, [frame, bitErased, isComparisonPhase]);

  // Beat B (425..1073): Practice12-style energy bar chart
  const barsPop = spring({
    frame: Math.max(0, frame - 425),
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const countBar = interpolate(frame, [520, 620], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sunBar = interpolate(frame, [735, 815], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={frame >= 950 ? COLORS.amber : COLORS.violet} />

      <SceneHeader
        badge="WALL 04 • THERMODYNAMICS"
        headline={
          <>
            Landauer&apos;s <span style={{ color: "#DDD6FE" }}>Limit</span>
          </>
        }
        accentColor={COLORS.violet}
        badgeTextColor="#DDD6FE"
      />

      {/* BEAT A: Practice44-style [1 -> 0] Heat Wisp Emitter (0..425f) */}
      {!isComparisonPhase && (
        <>
          <canvas
            ref={canvasRef}
            width={907}
            height={900}
            style={{
              position: "absolute",
              top: 300,
              left: SAFE_ZONE.left,
              pointerEvents: "none",
              zIndex: 2,
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 520,
              left: SAFE_ZONE.centerX - 240,
              width: 480,
              height: 480,
              borderRadius: 42,
              backgroundColor: bitErased ? "#260E18" : COLORS.surface,
              border: `3px solid ${bitErased ? COLORS.coral : COLORS.violet}`,
              boxShadow: bitErased
                ? "0 0 60px rgba(244, 63, 94, 0.3)"
                : "0 20px 50px rgba(0, 0, 0, 0.5)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              opacity: interpolate(tilePop, [0, 1], [0, 1]),
              transform: `scale(${interpolate(tilePop, [0, 1], [0.88, 1])})`,
              zIndex: 3,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              {bitErased ? (
                <Flame size={54} color={COLORS.coral} />
              ) : (
                <Trash2 size={54} color={COLORS.violet} />
              )}
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 112,
                  fontWeight: 700,
                  color: bitErased ? COLORS.coralLight : COLORS.skyLight,
                }}
              >
                {bitErased ? "0" : "1"}
              </span>
            </div>

            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 38,
                fontWeight: 600,
                color: bitErased ? COLORS.coralLight : COLORS.text,
              }}
            >
              {bitErased ? "Delete 1 Bit = Heat" : "Deleting 1 Bit..."}
            </div>
          </div>
        </>
      )}

      {/* BEAT B: Practice12-Style Clean Cosmic Energy Bars (425..1073f) */}
      {isComparisonPhase && (
        <div
          style={{
            position: "absolute",
            top: 390,
            left: SAFE_ZONE.left + 16,
            width: SAFE_ZONE.contentWidth - 32,
            height: 840,
            borderRadius: 34,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${COLORS.amber}`,
            padding: "46px 42px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: interpolate(barsPop, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(barsPop, [0, 1], [24, 0])}px)`,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 32,
              fontWeight: 600,
              color: COLORS.skyLight,
              textAlign: "center",
            }}
          >
            EVEN IN DEEP SPACE (-270°C)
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
            {/* Bar 1: Count 2^256 */}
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
                  fontSize: 42,
                  fontWeight: 700,
                  color: COLORS.coralLight,
                }}
              >
                10⁵⁴ J
              </span>
              <div
                style={{
                  width: 170,
                  height: `${Math.round(countBar * 460)}px`,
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
                  color: COLORS.text,
                }}
              >
                Count 2²⁵⁶
              </span>
            </div>

            {/* Bar 2: 100% Sun Fuel */}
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
                  fontSize: 42,
                  fontWeight: 700,
                  color: COLORS.emeraldLight,
                }}
              >
                10⁴⁷ J
              </span>
              <div
                style={{
                  width: 170,
                  height: `${Math.max(24, Math.round(sunBar * 44))}px`,
                  borderRadius: 18,
                  backgroundColor: COLORS.emerald,
                }}
              />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 36,
                  fontWeight: 600,
                  color: COLORS.emeraldLight,
                }}
              >
                100% Sun
              </span>
            </div>
          </div>
        </div>
      )}

      <BottomPill
        top={1360}
        color={COLORS.amber}
        bgColor="#261C0A"
        appearFrame={950}
      >
        <Sparkles size={30} color={COLORS.amber} />
        <span style={{ color: COLORS.amberLight }}>
          20,000,000 SUNS — JUST TO COUNT
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
