import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

interface SceneHeaderProps {
  badge: string;
  headline: string;
  accentColor: string;
  stepIndex?: number; // 1..5 to show top progress dots
}

export const SceneHeader: React.FC<SceneHeaderProps> = ({
  badge,
  headline,
  accentColor,
  stepIndex,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.top + 8,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [10, 0])}px)`,
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            padding: "8px 22px",
            borderRadius: 999,
            backgroundColor: `${accentColor}1E`,
            border: `2px solid ${accentColor}88`,
            fontFamily: FONT.mono,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: accentColor,
          }}
        >
          {badge}
        </div>

        {stepIndex !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {[1, 2, 3, 4, 5].map((n) => {
              const active = n === stepIndex;
              const done = n < stepIndex;
              return (
                <div
                  key={n}
                  style={{
                    width: active ? 28 : 12,
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: active
                      ? accentColor
                      : done
                        ? COLORS.emerald
                        : "rgba(148, 163, 184, 0.28)",
                  }}
                />
              );
            })}
          </div>
        )}
      </div>

      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 66,
          fontWeight: 700,
          color: COLORS.text,
          letterSpacing: "-0.02em",
          textAlign: "center",
          lineHeight: 1.08,
        }}
      >
        {headline}
      </div>
    </div>
  );
};
