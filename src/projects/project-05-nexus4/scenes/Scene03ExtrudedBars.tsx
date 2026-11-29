import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { KEYNOTE } from "../constants";

interface BarSpec {
  name: string;
  score: number;
  maxH: number;
  delay: number;
  isWinner?: boolean;
}

const BARS: BarSpec[] = [
  { name: "Prior Gen 2", score: 64, maxH: 270, delay: 14 },
  { name: "Prior Gen 3", score: 74, maxH: 325, delay: 28 },
  { name: "Frontier-X", score: 82, maxH: 375, delay: 42 },
  { name: "Nexus-4", score: 94, maxH: 465, delay: 58, isWinner: true },
];

const BAR_W = 130;
const BAR_D = 70;

export const Scene03ExtrudedBars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 120 },
  });

  const accuracyBadge = spring({
    frame: frame - 155,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 130 },
  });

  const latencyBadge = spring({
    frame: frame - 215,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: KEYNOTE.bg,
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Top Benchmark Title */}
      <div
        style={{
          position: "absolute",
          top: 68,
          left: 110,
          right: 110,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [20, 0])}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: KEYNOTE.cyan,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            BENCHMARK // REASONING &amp; CODE
          </div>
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: KEYNOTE.text,
              letterSpacing: -1.5,
            }}
          >
            Outperforming Every Tier
          </div>
        </div>

        {/* Floating Latency Badge */}
        <div
          style={{
            padding: "18px 30px",
            borderRadius: 20,
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            border: `1.5px solid ${KEYNOTE.emerald}`,
            boxShadow: "0 16px 40px rgba(16, 185, 129, 0.2)",
            opacity: latencyBadge,
            transform: `scale(${interpolate(latencyBadge, [0, 1], [0.85, 1])})`,
            textAlign: "right",
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: KEYNOTE.emerald,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: 1.2,
            }}
          >
            RESPONSE SPEED
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
            0.5x Latency
          </div>
        </div>
      </div>

      {/* 3D Perspective Grid Floor */}
      <div
        style={{
          position: "absolute",
          left: -200,
          right: -200,
          bottom: -140,
          height: 620,
          transform: "perspective(1100px) rotateX(64deg)",
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.14) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(56,189,248,0.14) 1.5px, transparent 1.5px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 75%)",
          pointerEvents: "none",
        }}
      />

      {/* 3D Extruded Pillars Row */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 195,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 120,
        }}
      >
        {BARS.map((bar) => {
          const growth = spring({
            frame: frame - bar.delay,
            fps,
            config: { damping: 14, mass: 0.7, stiffness: 95, overshootClamping: true },
          });

          const h = Math.max(8, bar.maxH * growth);
          const pct = Math.round(bar.score * growth);
          const frontBg = bar.isWinner
            ? `linear-gradient(180deg, ${KEYNOTE.cyan} 0%, ${KEYNOTE.indigo} 100%)`
            : "linear-gradient(180deg, #334155 0%, #1E293B 100%)";
          const sideBg = bar.isWinner ? "#3730A3" : "#0F172A";
          const topBg = bar.isWinner ? "#7DD3FC" : "#475569";

          return (
            <div
              key={bar.name}
              style={{
                position: "relative",
                width: BAR_W,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* Floating Percentage Readout */}
              <div
                style={{
                  marginBottom: 22,
                  textAlign: "center",
                  opacity: growth,
                }}
              >
                {bar.isWinner && accuracyBadge > 0.05 && (
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: "rgba(56, 189, 248, 0.16)",
                      border: `1px solid ${KEYNOTE.cyan}`,
                      color: KEYNOTE.cyan,
                      fontSize: 15,
                      fontWeight: 800,
                      marginBottom: 8,
                      opacity: accuracyBadge,
                      transform: `scale(${interpolate(accuracyBadge, [0, 1], [0.8, 1])})`,
                    }}
                  >
                    ★ ACCURACY LEADER
                  </div>
                )}
                <div
                  style={{
                    fontSize: bar.isWinner ? 56 : 40,
                    fontWeight: 900,
                    color: bar.isWinner ? KEYNOTE.cyan : KEYNOTE.text,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {pct}%
                </div>
              </div>

              {/* Cast Floor Shadow */}
              <div
                style={{
                  position: "absolute",
                  bottom: -22,
                  left: 16,
                  width: BAR_W + 48,
                  height: 36,
                  borderRadius: "50%",
                  backgroundColor: bar.isWinner
                    ? "rgba(56, 189, 248, 0.32)"
                    : "rgba(0, 0, 0, 0.65)",
                  filter: "blur(14px)",
                  transform: `scale(${0.6 + 0.4 * growth})`,
                }}
              />

              {/* 3D Extruded Pillar */}
              <div
                style={{
                  position: "relative",
                  width: BAR_W,
                  height: h,
                  transformStyle: "preserve-3d",
                  transform: "perspective(1200px) rotateY(-18deg)",
                }}
              >
                {/* Front Face */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: frontBg,
                    borderRadius: "6px 6px 2px 2px",
                    boxShadow: bar.isWinner
                      ? "0 0 40px rgba(56, 189, 248, 0.35)"
                      : "none",
                  }}
                />
                {/* Right Side Face */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    right: -BAR_D,
                    width: BAR_D,
                    backgroundColor: sideBg,
                    transformOrigin: "left center",
                    transform: "rotateY(90deg)",
                  }}
                />
                {/* Top Cap */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: -BAR_D,
                    height: BAR_D,
                    backgroundColor: topBg,
                    transformOrigin: "bottom center",
                    transform: "rotateX(90deg)",
                  }}
                />
              </div>

              {/* Pillar Label */}
              <div
                style={{
                  marginTop: 28,
                  fontSize: 24,
                  fontWeight: bar.isWinner ? 800 : 600,
                  color: bar.isWinner ? "#FFFFFF" : KEYNOTE.muted,
                  whiteSpace: "nowrap",
                }}
              >
                {bar.name}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
