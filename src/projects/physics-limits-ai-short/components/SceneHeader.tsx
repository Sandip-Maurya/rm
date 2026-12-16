import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

interface SceneHeaderProps {
  badge: string;
  headline: React.ReactNode;
  accentColor: string;
  badgeTextColor?: string;
}

export const SceneHeader: React.FC<SceneHeaderProps> = ({
  badge,
  headline,
  accentColor,
  badgeTextColor = accentColor,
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
        gap: 14,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [12, 0])}px)`,
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "9px 26px",
          borderRadius: 999,
          backgroundColor: "#0F172A",
          border: `2px solid ${accentColor}`,
          fontFamily: FONT.mono,
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: "0.06em",
          color: badgeTextColor,
        }}
      >
        {badge}
      </div>

      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 74,
          fontWeight: 700,
          color: COLORS.text,
          letterSpacing: "-0.02em",
          textAlign: "center",
          lineHeight: 1.06,
        }}
      >
        {headline}
      </div>
    </div>
  );
};
