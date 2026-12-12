import React from "react";
import { SAFE_ZONE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../constants";

export const SafeZoneGuide: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.top,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        height: VIDEO_HEIGHT - SAFE_ZONE.top - SAFE_ZONE.bottom,
        border: "2px dashed rgba(56, 189, 248, 0.55)",
        pointerEvents: "none",
        zIndex: 99,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -32,
          right: 0,
          fontSize: 20,
          color: "rgba(56, 189, 248, 0.8)",
          fontFamily: "monospace",
        }}
      >
        {VIDEO_WIDTH}x{VIDEO_HEIGHT} SAFE
      </div>
    </div>
  );
};
