import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

interface BottomPillProps {
  color: string;
  bgColor?: string;
  appearFrame?: number;
  children: React.ReactNode;
}

export const BottomPill: React.FC<BottomPillProps> = ({
  color,
  bgColor = "rgba(15, 23, 42, 0.9)",
  appearFrame = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [appearFrame, appearFrame + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 1410,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        justifyContent: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [10, 0])}px)`,
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "14px 30px",
          borderRadius: 999,
          backgroundColor: bgColor,
          border: `2px solid ${color}88`,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          fontFamily: FONT.sans,
          fontSize: 30,
          fontWeight: 600,
          color: COLORS.text,
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </div>
    </div>
  );
};
