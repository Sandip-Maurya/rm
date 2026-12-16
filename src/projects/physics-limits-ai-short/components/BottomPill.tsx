import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

interface BottomPillProps {
  color: string;
  bgColor?: string;
  top?: number;
  appearFrame?: number;
  children: React.ReactNode;
}

export const BottomPill: React.FC<BottomPillProps> = ({
  color,
  bgColor = "#0F172A",
  top = 1425,
  appearFrame = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress =
    appearFrame > 0
      ? spring({
          frame: Math.max(0, frame - appearFrame),
          fps,
          config: { damping: 14, stiffness: 180 },
        })
      : 1;

  const opacity = appearFrame > 0 ? interpolate(progress, [0, 1], [0, 1]) : 1;
  const translateY = appearFrame > 0 ? interpolate(progress, [0, 1], [18, 0]) : 0;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        justifyContent: "center",
        zIndex: 6,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "16px 34px",
          borderRadius: 999,
          backgroundColor: bgColor,
          border: `2.5px solid ${color}`,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          fontFamily: FONT.sans,
          fontSize: 34,
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: COLORS.text,
          whiteSpace: "nowrap",
          boxShadow: `0 12px 32px rgba(6, 11, 24, 0.85), 0 0 24px ${color}24`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
