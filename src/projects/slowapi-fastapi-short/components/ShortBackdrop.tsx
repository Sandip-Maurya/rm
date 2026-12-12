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
          backgroundImage: `radial-gradient(${COLORS.gridDot} 2px, transparent 2px)`,
          backgroundSize: "36px 36px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, ${accentColor}14 0%, transparent 60%)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
    </>
  );
};
