import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { KEYNOTE } from "../constants";

const CUBE_W = 960;
const CUBE_H = 540;
const HALF_W = CUBE_W / 2;

export const Scene02StageShift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 15, mass: 0.6, stiffness: 110 },
  });

  const rotateSpring = spring({
    frame: frame - 26,
    fps,
    config: { damping: 15, mass: 0.85, stiffness: 80 },
  });

  const rotY = interpolate(rotateSpring, [0, 1], [0, -90]);
  const frontBrightness = interpolate(rotateSpring, [0, 0.85], [1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightBrightness = interpolate(rotateSpring, [0.15, 1], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: KEYNOTE.bg,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(192, 132, 252, 0.16) 0%, rgba(5, 5, 7, 0) 68%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: CUBE_W,
          height: CUBE_H,
          position: "relative",
          transformStyle: "preserve-3d",
          transform: `perspective(1500px) rotateX(10deg) rotateY(${rotY}deg) scale(${interpolate(
            enterSpring,
            [0, 1],
            [0.88, 1]
          )})`,
          opacity: enterSpring,
        }}
      >
        {/* Front Face: Architecture Overview */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: `translateZ(${HALF_W}px)`,
            borderRadius: 28,
            backgroundColor: "#0F1018",
            border: `2px solid ${KEYNOTE.indigo}66`,
            boxShadow: "0 30px 90px rgba(0,0,0,0.7)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 56,
            boxSizing: "border-box",
            filter: `brightness(${frontBrightness})`,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: KEYNOTE.indigo,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: 2,
              marginBottom: 20,
            }}
          >
            NEXUS-4 CORE
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: KEYNOTE.text,
              letterSpacing: -2,
              textAlign: "center",
            }}
          >
            Reasoning Engine
          </div>
          <div style={{ fontSize: 26, color: KEYNOTE.muted, marginTop: 14 }}>
            Multi-step verification &amp; tool synthesis
          </div>
        </div>

        {/* Right Face: Benchmark Arena */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: `rotateY(90deg) translateZ(${HALF_W}px)`,
            borderRadius: 28,
            backgroundColor: "#0F121D",
            border: `2px solid ${KEYNOTE.cyan}88`,
            boxShadow: "0 30px 90px rgba(0,0,0,0.7)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 56,
            boxSizing: "border-box",
            filter: `brightness(${rightBrightness})`,
          }}
        >
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(56, 189, 248, 0.14)",
              border: `1.5px solid ${KEYNOTE.cyan}`,
              color: KEYNOTE.cyan,
              fontSize: 20,
              fontWeight: 700,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: 1.5,
              marginBottom: 24,
            }}
          >
            EVALUATION SUITE
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: KEYNOTE.text,
              letterSpacing: -2,
              textAlign: "center",
              lineHeight: 1.08,
            }}
          >
            Coding &amp; Math Benchmarks
          </div>
          <div style={{ fontSize: 26, color: KEYNOTE.muted, marginTop: 16 }}>
            Head-to-head across frontier reasoning tiers
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
