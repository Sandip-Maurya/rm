import React from "react";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

interface BottomPillProps {
  borderColor: string;
  children: React.ReactNode;
}

export const BottomPill: React.FC<BottomPillProps> = ({ borderColor, children }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 1410,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        justifyContent: "center",
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "14px 32px",
          borderRadius: 999,
          backgroundColor: COLORS.surface,
          border: `2px solid ${borderColor}`,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          fontFamily: FONT.sans,
          fontSize: 30,
          fontWeight: 600,
          color: COLORS.text,
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </div>
    </div>
  );
};
