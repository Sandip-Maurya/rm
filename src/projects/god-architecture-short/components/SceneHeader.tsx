import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

interface SceneHeaderProps {
  badge: string;
  headline: string;
  accentColor: string;
}

export const SceneHeader: React.FC<SceneHeaderProps> = ({
  badge,
  headline,
  accentColor,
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
        top: SAFE_ZONE.top + 8,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [10, 0])}px)`,
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "8px 22px",
          borderRadius: 999,
          backgroundColor: `${accentColor}1C`,
          border: `2px solid ${accentColor}88`,
          fontFamily: FONT.mono,
          fontSize: 27,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: accentColor,
        }}
      >
        {badge}
      </div>

      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 68,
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
