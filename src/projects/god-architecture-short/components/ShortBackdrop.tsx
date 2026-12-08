import React from "react";
import { COLORS } from "../constants";

interface ShortBackdropProps {
  accentColor: string;
}

export const ShortBackdrop: React.FC<ShortBackdropProps> = ({ accentColor }) => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${COLORS.gridDot} 1.6px, transparent 1.6px)`,
          backgroundSize: "34px 34px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 42%, ${accentColor}18 0%, transparent 62%)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
    </>
  );
};
