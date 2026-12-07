import React from "react";
import { useCurrentFrame } from "remotion";
import { VIDEO_HEIGHT, VIDEO_WIDTH } from "../constants";
import type { FocusRect } from "../types";

interface FocusBorderProps {
  rect: FocusRect | null;
  opacity?: number;
}

export const FocusBorder: React.FC<FocusBorderProps> = ({
  rect,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();

  if (!rect || opacity <= 0.01) {
    return null;
  }

  const dashOffset = -(frame * 1.8);
  const pulse = 0.86 + Math.sin(frame * 0.16) * 0.14;

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        zIndex: 5,
      }}
    >
      {/* Subtle spotlight tint */}
      <rect
        x={rect.x}
        y={rect.y}
        width={rect.w}
        height={rect.h}
        rx={32}
        fill={rect.color}
        fillOpacity={0.05 * pulse}
      />

      {/* Soft halo */}
      <rect
        x={rect.x}
        y={rect.y}
        width={rect.w}
        height={rect.h}
        rx={32}
        fill="none"
        stroke={rect.color}
        strokeWidth={10}
        strokeOpacity={0.14 * pulse}
      />

      {/* Marching-ants dotted/dashed border */}
      <rect
        x={rect.x}
        y={rect.y}
        width={rect.w}
        height={rect.h}
        rx={32}
        fill="none"
        stroke={rect.color}
        strokeWidth={4}
        strokeDasharray="12 10"
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        strokeOpacity={0.96}
      />
    </svg>
  );
};
