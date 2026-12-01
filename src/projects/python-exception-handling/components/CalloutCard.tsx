import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, THEME } from "../constants";

interface CalloutCardProps {
  icon: string;
  title: string;
  subtitle: string;
  accentColor?: string;
  delay?: number;
}

export const CalloutCard: React.FC<CalloutCardProps> = ({
  icon,
  title,
  subtitle,
  accentColor = THEME.pythonBlue,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, mass: 0.6, stiffness: 130 },
  });

  const y = interpolate(s, [0, 1], [16, 0]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 18,
        padding: "20px 26px",
        borderRadius: 16,
        backgroundColor: THEME.surface,
        border: `1px solid ${accentColor}44`,
        boxShadow: `0 12px 32px rgba(0, 0, 0, 0.35)`,
        opacity: s,
        transform: `translateY(${y}px)`,
      }}
    >
      <span style={{ fontSize: 32, lineHeight: 1.1 }}>{icon}</span>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 26,
            fontWeight: 700,
            color: THEME.text,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 22,
            color: THEME.textSecondary,
            lineHeight: 1.4,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};
