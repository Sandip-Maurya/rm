import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  COLORS,
  SAFE_ZONE,
  TONE_STYLES,
  type AccentTone,
} from "./constants";

export interface EvolutionHudProps {
  stageLabel: string;
  title: string;
  statusLabel: string;
  statusTone?: AccentTone;
  totalSteps: number;
  activeStep: number;
  accentColor?: string;
  showSafeZone?: boolean;
  statusKey?: string | number;
}

/**
 * Phone-first 9:16 overlay adhering to the repo's SAFE_ZONE and typography
 * benchmarks: crisp 72px/700 hero headline, 26-32px/600 pills with pastel text
 * over dark interiors, and minimal step dots.
 */
export const EvolutionHud: React.FC<EvolutionHudProps> = ({
  stageLabel,
  title,
  statusLabel,
  statusTone = "sky",
  totalSteps,
  activeStep,
  accentColor,
  showSafeZone = false,
  statusKey,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const headerY = interpolate(headerIn, [0, 1], [18, 0]);
  const tone = TONE_STYLES[statusTone];
  const resolvedDotColor = accentColor ?? tone.dot;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 2 }}>
      {/* Top Safe-Zone Header */}
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE.top,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          opacity: headerIn,
          transform: `translateY(${headerY}px)`,
        }}
      >
        {/* Stage badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(15, 23, 42, 0.86)",
            border: `2px solid ${COLORS.border}`,
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: resolvedDotColor,
              boxShadow: `0 0 10px ${resolvedDotColor}`,
            }}
          />
          <span
            style={{
              fontFamily: "Inter, Segoe UI, system-ui, sans-serif",
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: COLORS.textMuted,
              textTransform: "uppercase",
            }}
          >
            {stageLabel}
          </span>
        </div>

        {/* Hero title */}
        <h1
          style={{
            margin: 0,
            textAlign: "center",
            fontFamily: "Inter, Segoe UI, system-ui, sans-serif",
            fontSize: 72,
            lineHeight: 1.06,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: COLORS.text,
            textShadow: "0 10px 30px rgba(0, 0, 0, 0.65)",
            maxWidth: SAFE_ZONE.contentWidth,
          }}
        >
          {title}
        </h1>
      </div>

      {/* Bottom Safe-Zone Callout + Step Dots */}
      <div
        style={{
          position: "absolute",
          bottom: SAFE_ZONE.bottom + 36,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          key={statusKey ?? statusLabel}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "18px 36px",
            borderRadius: 999,
            backgroundColor: tone.bg,
            border: `2.5px solid ${tone.border}`,
            boxShadow: `0 12px 32px rgba(0, 0, 0, 0.48), 0 0 26px ${tone.hex}22`,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: tone.dot,
              boxShadow: `0 0 12px ${tone.dot}`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "Inter, Segoe UI, system-ui, sans-serif",
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: tone.text,
              whiteSpace: "nowrap",
            }}
          >
            {statusLabel}
          </span>
        </div>

        {/* Minimal progress dots */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          {Array.from({ length: totalSteps }).map((_, idx) => {
            const isCurrent = idx === activeStep;
            const isDone = idx < activeStep;
            return (
              <span
                key={idx}
                style={{
                  width: isCurrent ? 38 : 12,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: isCurrent
                    ? resolvedDotColor
                    : isDone
                      ? "rgba(226, 232, 240, 0.72)"
                      : "rgba(148, 163, 184, 0.28)",
                  boxShadow: isCurrent ? `0 0 12px ${resolvedDotColor}` : "none",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Optional debug safe-zone guide */}
      {showSafeZone && (
        <div
          style={{
            position: "absolute",
            top: SAFE_ZONE.top,
            bottom: SAFE_ZONE.bottom,
            left: SAFE_ZONE.left,
            right: SAFE_ZONE.right,
            border: "2px dashed rgba(244, 63, 94, 0.55)",
            borderRadius: 16,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
