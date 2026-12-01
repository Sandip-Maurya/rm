import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURFACE } from "../constants";

interface Scene01IntroProps {
  companyName: string;
  periodLabel: string;
  brandColor: string;
}

export const Scene01Intro: React.FC<Scene01IntroProps> = ({
  companyName,
  periodLabel,
  brandColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 120 },
  });
  const titleSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 15, mass: 0.55, stiffness: 115 },
  });
  const lineW = interpolate(frame, [26, 62], [0, 320], {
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
      {/* Dynamic brand radial spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, ${brandColor}29 0%, rgba(11, 17, 32, 0) 64%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.14) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: 1480,
        }}
      >
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: `${brandColor}1F`,
            border: `1.5px solid ${brandColor}`,
            color: brandColor,
            fontSize: 22,
            fontWeight: 800,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            letterSpacing: 2,
            marginBottom: 34,
            opacity: pillSpring,
            transform: `scale(${interpolate(pillSpring, [0, 1], [0.85, 1])})`,
          }}
        >
          {periodLabel}
        </div>

        <div style={{ overflow: "hidden", paddingBottom: 14 }}>
          <div
            style={{
              fontSize: 122,
              fontWeight: 900,
              color: SURFACE.text,
              letterSpacing: -4,
              lineHeight: 1.04,
              transform: `translateY(${interpolate(titleSpring, [0, 1], [130, 0])}px)`,
              opacity: titleSpring,
            }}
          >
            {companyName}
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            width: lineW,
            height: 6,
            borderRadius: 999,
            backgroundColor: brandColor,
            boxShadow: `0 0 22px ${brandColor}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
