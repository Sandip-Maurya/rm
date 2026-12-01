import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, THEME } from "../constants";

interface SceneHeaderProps {
  eyebrow: string;
  title: string;
  accentColor?: string;
}

export const SceneHeader: React.FC<SceneHeaderProps> = ({
  eyebrow,
  title,
  accentColor = THEME.pythonBlue,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 16, mass: 0.6, stiffness: 130 },
  });

  const translateY = interpolate(progress, [0, 1], [-18, 0]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        opacity: progress,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: accentColor,
            boxShadow: `0 0 12px ${accentColor}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 23,
            fontWeight: 700,
            color: accentColor,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </span>
      </div>

      <h1
        style={{
          margin: 0,
          fontFamily: FONT.sans,
          fontSize: 60,
          fontWeight: 800,
          color: THEME.text,
          letterSpacing: "-0.025em",
          lineHeight: 1.12,
        }}
      >
        {title}
      </h1>
    </div>
  );
};
