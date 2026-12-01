import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURFACE } from "../constants";
import { buildSmoothChart } from "../utils/chartMath";

interface Scene02TrendProps {
  companyName: string;
  brandColor: string;
  headlineMetric: {
    label: string;
    value: number;
    suffix: string;
  };
  trendPoints: number[];
  trendLabels?: string[];
}

export const Scene02Trend: React.FC<Scene02TrendProps> = ({
  companyName,
  brandColor,
  headlineMetric,
  trendPoints,
  trendLabels,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.55, stiffness: 120 },
  });

  const metricValue = Math.round(
    interpolate(frame, [12, 72], [0, headlineMetric.value], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  const chart = buildSmoothChart(trendPoints, trendLabels, 860, 380);
  const pathLen = 1400;
  const drawProg = interpolate(frame, [28, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const areaOpacity = interpolate(frame, [55, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SURFACE.bg,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 65% 45%, ${brandColor}20 0%, rgba(11, 17, 32, 0) 64%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: 1640,
          display: "flex",
          gap: 44,
          alignItems: "stretch",
          opacity: cardSpring,
          transform: `translateY(${interpolate(cardSpring, [0, 1], [28, 0])}px)`,
        }}
      >
        {/* Left Metric Card */}
        <div
          style={{
            flex: "0 0 560px",
            borderRadius: 28,
            padding: "46px 44px",
            backgroundColor: SURFACE.card,
            border: `1.5px solid ${SURFACE.border}`,
            boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: brandColor,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                letterSpacing: 1.5,
                marginBottom: 14,
              }}
            >
              {companyName.toUpperCase()} // KEY METRIC
            </div>
            <div
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: SURFACE.text,
                lineHeight: 1.18,
              }}
            >
              {headlineMetric.label}
            </div>
          </div>

          <div
            style={{
              fontSize: 138,
              fontWeight: 900,
              letterSpacing: -4,
              lineHeight: 1.0,
              color: brandColor,
              fontVariantNumeric: "tabular-nums",
              textShadow: `0 0 36px ${brandColor}44`,
            }}
          >
            {metricValue.toLocaleString()}
            {headlineMetric.suffix}
          </div>

          <div
            style={{
              padding: "14px 20px",
              borderRadius: 14,
              backgroundColor: `${brandColor}16`,
              border: `1px solid ${brandColor}44`,
              color: SURFACE.text,
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            Consistent quarter-over-quarter momentum
          </div>
        </div>

        {/* Right Algorithmic Bezier Chart Card */}
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            padding: "40px 44px",
            backgroundColor: SURFACE.card,
            border: `1.5px solid ${SURFACE.border}`,
            boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: SURFACE.text }}>
              Performance Trajectory
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: brandColor,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              {trendPoints.length} DATA POINTS
            </div>
          </div>

          <svg viewBox="0 0 860 380" style={{ width: "100%", height: 400, overflow: "visible" }}>
            <defs>
              <linearGradient id="abAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={brandColor} stopOpacity="0.35" />
                <stop offset="100%" stopColor={brandColor} stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {[80, 160, 240, 320].map((y) => (
              <line
                key={y}
                x1={60}
                y1={y}
                x2={800}
                y2={y}
                stroke="rgba(148, 163, 184, 0.12)"
                strokeWidth={1.5}
              />
            ))}

            <path d={chart.areaPath} fill="url(#abAreaGrad)" opacity={areaOpacity} />

            <path
              d={chart.linePath}
              fill="none"
              stroke={brandColor}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={pathLen}
              strokeDashoffset={pathLen * (1 - drawProg)}
              style={{ filter: `drop-shadow(0 0 12px ${brandColor}88)` }}
            />

            {chart.points.map((pt, idx) => {
              const dotSpring = spring({
                frame: frame - (38 + idx * 8),
                fps,
                config: { damping: 12, mass: 0.4, stiffness: 140 },
              });
              return (
                <g key={idx} opacity={dotSpring}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={8 * dotSpring}
                    fill="#FFFFFF"
                    stroke={brandColor}
                    strokeWidth={4}
                  />
                  <text
                    x={pt.x}
                    y={360}
                    textAnchor="middle"
                    fill={SURFACE.muted}
                    fontSize={18}
                    fontWeight={600}
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
