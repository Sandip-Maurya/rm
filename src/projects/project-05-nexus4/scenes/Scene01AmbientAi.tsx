import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { KEYNOTE, VIDEO_WIDTH } from "../constants";

const buildRibbonPath = (
  frame: number,
  layer: number,
  baseY: number,
  amp: number
): string => {
  const pts: string[] = [];
  const step = 60;
  for (let x = 0; x <= VIDEO_WIDTH; x += step) {
    const n1 = Math.sin(x * 0.0032 + frame * 0.045 + layer * 1.4);
    const n2 = Math.cos(x * 0.0065 - frame * 0.03 + layer * 2.3) * 0.55;
    const y = baseY + (n1 + n2) * amp;
    pts.push(`${x === 0 ? "M" : "L"} ${x} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

export const Scene01AmbientAi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 16, mass: 0.6, stiffness: 110 },
  });

  const subSpring = spring({
    frame: frame - 52,
    fps,
    config: { damping: 15, mass: 0.55, stiffness: 115 },
  });

  const kickerOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ribbons = [
    { layer: 0, baseY: 540, amp: 85, color: KEYNOTE.cyan, width: 5, opacity: 0.65 },
    { layer: 1, baseY: 560, amp: 105, color: KEYNOTE.indigo, width: 6, opacity: 0.55 },
    { layer: 2, baseY: 520, amp: 70, color: KEYNOTE.violet, width: 4, opacity: 0.5 },
    { layer: 3, baseY: 580, amp: 120, color: KEYNOTE.cyan, width: 2.5, opacity: 0.35 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: KEYNOTE.bg,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Ambient Iridescent Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(129, 140, 248, 0.2) 0%, rgba(56, 189, 248, 0.08) 38%, rgba(5, 5, 7, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Undulating Noise Ribbons */}
      <svg
        width={VIDEO_WIDTH}
        height={1080}
        viewBox={`0 0 ${VIDEO_WIDTH} 1080`}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          mixBlendMode: "screen",
        }}
      >
        {ribbons.map((r) => (
          <path
            key={r.layer}
            d={buildRibbonPath(frame, r.layer, r.baseY, r.amp)}
            fill="none"
            stroke={r.color}
            strokeWidth={r.width}
            strokeOpacity={r.opacity}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 18px ${r.color})` }}
          />
        ))}
      </svg>

      {/* Masked Keynote Typography */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            opacity: kickerOpacity,
            fontSize: 22,
            fontWeight: 700,
            color: KEYNOTE.cyan,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            letterSpacing: 3.5,
            marginBottom: 24,
          }}
        >
          KEYNOTE // NEXT-GEN REASONING
        </div>

        <div style={{ overflow: "hidden", paddingBottom: 14 }}>
          <div
            style={{
              fontSize: 138,
              fontWeight: 900,
              letterSpacing: -4.5,
              lineHeight: 1.0,
              transform: `translateY(${interpolate(titleSpring, [0, 1], [150, 0])}px)`,
              background: `linear-gradient(135deg, #FFFFFF 25%, ${KEYNOTE.cyan} 65%, ${KEYNOTE.violet} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            NEXUS 4
          </div>
        </div>

        <div style={{ overflow: "hidden", marginTop: 18 }}>
          <div
            style={{
              fontSize: 42,
              fontWeight: 500,
              color: KEYNOTE.muted,
              letterSpacing: -0.5,
              opacity: subSpring,
              transform: `translateY(${interpolate(subSpring, [0, 1], [54, 0], {
                easing: Easing.out(Easing.cubic),
              })}px)`,
            }}
          >
            Engineered for reasoning at scale.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
