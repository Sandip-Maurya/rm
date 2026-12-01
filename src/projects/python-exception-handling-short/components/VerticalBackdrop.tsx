import React from "react";
import { AbsoluteFill } from "remotion";
import { THEME } from "../constants";

interface VerticalBackdropProps {
  accentColor?: string;
}

export const VerticalBackdrop: React.FC<VerticalBackdropProps> = ({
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
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(148, 163, 184, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}26 0%, transparent 66%)`,
          filter: "blur(45px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180,
          right: -140,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${THEME.violet}18 0%, transparent 70%)`,
          filter: "blur(45px)",
        }}
      />
    </AbsoluteFill>
  );
};
