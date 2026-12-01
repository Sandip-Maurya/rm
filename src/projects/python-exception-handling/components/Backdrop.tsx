import React from "react";
import { AbsoluteFill } from "remotion";
import { THEME } from "../constants";

interface BackdropProps {
  accentColor?: string;
}

export const Backdrop: React.FC<BackdropProps> = ({
  accentColor = THEME.pythonBlue,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        overflow: "hidden",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      {/* Subtle engineering grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(148, 163, 184, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient top-left glow */}
      <div
        style={{
          position: "absolute",
          top: -220,
          left: -160,
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}22 0%, transparent 68%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Ambient bottom-right glow */}
      <div
        style={{
          position: "absolute",
          bottom: -260,
          right: -180,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME.violet}18 0%, transparent 70%)`,
          filter: "blur(50px)",
        }}
      />
    </AbsoluteFill>
  );
};
