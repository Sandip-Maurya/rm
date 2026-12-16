import React from "react";
import { SAFE_ZONE } from "../constants";

export const SafeZoneGuide: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 99,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE.top,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          height: 1920 - SAFE_ZONE.top - SAFE_ZONE.bottom,
          border: "2px dashed rgba(56, 189, 248, 0.45)",
          borderRadius: 16,
        }}
      />
    </div>
  );
};
