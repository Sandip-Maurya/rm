import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

interface SceneHeaderProps {
  badge: string;
  headline: string;
  accentColor: string;
  badgeTextColor?: string;
}

export const SceneHeader: React.FC<SceneHeaderProps> = ({
  badge,
  headline,
  accentColor,
  badgeTextColor = COLORS.text,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.top,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [10, 0])}px)`,
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "10px 26px",
          borderRadius: 999,
          backgroundColor: COLORS.surface,
          border: `2px solid ${accentColor}`,
          fontFamily: FONT.mono,
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: badgeTextColor,
        }}
      >
        {badge}
      </div>

      <h1
        style={{
          margin: 0,
          fontFamily: FONT.sans,
          fontSize: 68,
          fontWeight: 700,
          color: COLORS.text,
          letterSpacing: "-0.02em",
          textAlign: "center",
          lineHeight: 1.08,
        }}
      >
        {headline}
      </h1>
    </div>
  );
};
