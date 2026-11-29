import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { KEYNOTE } from "../constants";

export const Scene04ParallaxOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pan = interpolate(frame, [0, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const bgShift = interpolate(pan, [0, 1], [35, -35]);
  const midShift = interpolate(pan, [0, 1], [110, -110]);
  const foreShift = interpolate(pan, [0, 1], [280, -280]);

  const logoSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, mass: 0.55, stiffness: 120 },
  });

  const taglineSpring = spring({
    frame: frame - 26,
    fps,
    config: { damping: 15, mass: 0.5, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: KEYNOTE.bg,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Plane 1: Deep Background Grid */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          backgroundImage:
            "radial-gradient(rgba(129, 140, 248, 0.22) 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px",
          transform: `translateX(${bgShift}px)`,
          pointerEvents: "none",
        }}
      />

      {/* Plane 2: Midground Floating KPI Cards */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${midShift}px)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 190,
            padding: "20px 30px",
            borderRadius: 20,
            backgroundColor: KEYNOTE.surface,
            border: `1.5px solid ${KEYNOTE.cyan}55`,
          }}
        >
          <div style={{ fontSize: 16, color: KEYNOTE.cyan, fontWeight: 700 }}>
            ACCURACY
          </div>
          <div style={{ fontSize: 40, color: "#FFFFFF", fontWeight: 900 }}>
            94%
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 170,
            bottom: 200,
            padding: "20px 30px",
            borderRadius: 20,
            backgroundColor: KEYNOTE.surface,
            border: `1.5px solid ${KEYNOTE.emerald}55`,
          }}
        >
          <div style={{ fontSize: 16, color: KEYNOTE.emerald, fontWeight: 700 }}>
            LATENCY
          </div>
          <div style={{ fontSize: 40, color: "#FFFFFF", fontWeight: 900 }}>
            0.5x
          </div>
        </div>
      </div>

      {/* Center Hero Mark */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          opacity: logoSpring,
          transform: `scale(${interpolate(logoSpring, [0, 1], [0.88, 1])})`,
        }}
      >
        <div
          style={{
            fontSize: 142,
            fontWeight: 900,
            letterSpacing: -5,
            lineHeight: 1.0,
            background: `linear-gradient(135deg, #FFFFFF 20%, ${KEYNOTE.cyan} 65%, ${KEYNOTE.violet} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          NEXUS 4
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 46,
            fontWeight: 500,
            color: KEYNOTE.muted,
            letterSpacing: -0.5,
            opacity: taglineSpring,
            transform: `translateY(${interpolate(taglineSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          Intelligence, distilled.
        </div>
      </div>

      {/* Plane 3: Foreground Blurred Depth-of-Field Glass Accent */}
      <div
        style={{
          position: "absolute",
          right: 140,
          top: 150,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(192,132,252,0.08) 60%, transparent 100%)",
          filter: "blur(10px)",
          transform: `translateX(${foreShift}px)`,
          zIndex: 4,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
