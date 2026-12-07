import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../constants";

interface SimpleBoundaryProps {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  color: string;
  appearFrame?: number;
  dimmed?: boolean;
  tintOpacity?: number;
  labelPosition?: "top-left" | "bottom-center";
}

export const SimpleBoundary: React.FC<SimpleBoundaryProps> = ({
  x,
  y,
  w,
  h,
  label,
  color,
  appearFrame = 0,
  dimmed = false,
  tintOpacity = 0.07,
  labelPosition = "top-left",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearFrame) {
    return null;
  }

  const entrance = spring({
    frame: frame - appearFrame,
    fps,
    config: { damping: 16, mass: 0.6, stiffness: 120 },
  });

  const opacity = entrance * (dimmed ? 0.34 : 1);
  const scale = interpolate(entrance, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 28,
        border: `2.5px dashed ${color}`,
        background: "transparent",
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      {/* Subtle inner zone tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 26,
          backgroundColor: color,
          opacity: tintOpacity,
        }}
      />

      {/* Zone Pill Label */}
      <div
        style={{
          position: "absolute",
          ...(labelPosition === "bottom-center"
            ? {
                bottom: -19,
                left: "50%",
                transform: "translateX(-50%)",
              }
            : {
                top: -18,
                left: 20,
              }),
          padding: "5px 14px",
          borderRadius: 999,
          backgroundColor: COLORS.bg,
          border: `2px solid ${color}`,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: "0.06em",
          color,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    </div>
  );
};
