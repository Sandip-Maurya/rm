import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../constants";

interface FixBadgeProps {
  label: string;
  color: string;
  delay?: number;
  pulse?: boolean;
}

export const FixBadge: React.FC<FixBadgeProps> = ({
  label,
  color,
  delay = 0,
  pulse = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.55, stiffness: 140 },
  });

  const pulseScale = pulse
    ? 1 + 0.035 * Math.sin(((frame - delay) / fps) * Math.PI * 3.5)
    : 1;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 30px",
        borderRadius: 999,
        backgroundColor: `${color}20`,
        border: `2px solid ${color}77`,
        fontFamily: FONT.mono,
        fontSize: 29,
        fontWeight: 800,
        color,
        letterSpacing: "0.06em",
        opacity: s,
        transform: `scale(${interpolate(s, [0, 1], [0.85, 1]) * pulseScale})`,
      }}
    >
      {label}
    </div>
  );
};
