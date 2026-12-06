import React from "react";
import { AbsoluteFill } from "remotion";
import { SAFE_ZONE } from "../constants";

export const SafeZoneGuide: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 50 }}>
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE.top,
          bottom: SAFE_ZONE.bottom,
          left: SAFE_ZONE.left,
          right: SAFE_ZONE.right,
          border: "2px dashed rgba(56, 189, 248, 0.55)",
          borderRadius: 16,
        }}
      />
    </AbsoluteFill>
  );
};
