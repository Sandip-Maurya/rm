import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURFACE } from "../constants";

interface Scene03HighlightsProps {
  companyName: string;
  brandColor: string;
  highlights: string[];
}

export const Scene03Highlights: React.FC<Scene03HighlightsProps> = ({
  companyName,
  brandColor,
  highlights,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 120 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SURFACE.bg,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        padding: "0 160px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, ${brandColor}22 0%, rgba(11, 17, 32, 0) 65%)`,
          pointerEvents: "none",
        }}
      />

      <div style={{ width: "100%", maxWidth: 1400, position: "relative", zIndex: 2 }}>
        <div
          style={{
            marginBottom: 44,
            opacity: headerSpring,
            transform: `translateY(${interpolate(headerSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: brandColor,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            {companyName.toUpperCase()} // EXECUTIVE SUMMARY
          </div>
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: SURFACE.text,
              letterSpacing: -2,
            }}
          >
            Key Highlights
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {highlights.map((text, idx) => {
            const rowDelay = 16 + idx * 24;
            const rowSpring = spring({
              frame: frame - rowDelay,
              fps,
              config: { damping: 14, mass: 0.55, stiffness: 120 },
            });
            const checkProg = interpolate(
              frame - (rowDelay + 8),
              [0, 14],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <div
                key={idx}
                style={{
                  padding: "30px 38px",
                  borderRadius: 24,
                  backgroundColor: SURFACE.card,
                  border: `1.5px solid ${SURFACE.border}`,
                  boxShadow: "0 18px 48px rgba(0,0,0,0.42)",
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  opacity: rowSpring,
                  transform: `translateX(${interpolate(rowSpring, [0, 1], [-36, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    backgroundColor: `${brandColor}1F`,
                    border: `2px solid ${brandColor}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 13 L10 18 L19 7"
                      stroke={brandColor}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={26}
                      strokeDashoffset={26 * (1 - checkProg)}
                    />
                  </svg>
                </div>

                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: SURFACE.text,
                    letterSpacing: -0.5,
                  }}
                >
                  {text}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
