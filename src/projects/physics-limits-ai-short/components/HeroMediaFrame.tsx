import React from "react";
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SAFE_ZONE } from "../constants";

interface HeroMediaFrameProps {
  src: string;
  top?: number;
  height?: number;
  left?: number;
  width?: number;
  zoomFrom?: number;
  zoomTo?: number;
  durationInFrames: number;
  objectPosition?: string;
  borderColor?: string;
  fadeStartFrame?: number;
  panY?: number;
  swayPx?: number;
  slamOnEnter?: boolean;
  children?: React.ReactNode;
}

/**
 * Shared kinetic viewport for Nano Banana hero renders.
 * Combines smooth entry slam/scale, continuous Ken Burns + organic drift,
 * and clean dark edge framing with zero text overlays.
 */
export const HeroMediaFrame: React.FC<HeroMediaFrameProps> = ({
  src,
  top = 310,
  height = 860,
  left = SAFE_ZONE.left,
  width = SAFE_ZONE.contentWidth,
  zoomFrom = 1.0,
  zoomTo = 1.13,
  durationInFrames,
  objectPosition = "50% 50%",
  borderColor = "rgba(56, 189, 248, 0.38)",
  fadeStartFrame = 0,
  panY = -18,
  swayPx = 10,
  slamOnEnter = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - fadeStartFrame);
  const progress = interpolate(
    localFrame,
    [0, Math.max(1, durationInFrames - fadeStartFrame)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const entrySpring = slamOnEnter
    ? spring({
        frame: localFrame,
        fps,
        config: { damping: 16, stiffness: 140 },
      })
    : 1;

  const entryScale = slamOnEnter ? interpolate(entrySpring, [0, 1], [1.08, 1.0]) : 1.0;
  const kenBurns = interpolate(progress, [0, 1], [zoomFrom, zoomTo]);
  const scale = kenBurns * entryScale;

  const translateY = interpolate(progress, [0, 1], [0, panY]);
  const translateX = Math.sin(localFrame * 0.035) * swayPx;
  const rotateDeg = Math.sin(localFrame * 0.022) * 0.65;

  const opacity =
    fadeStartFrame > 0
      ? interpolate(frame, [fadeStartFrame, fadeStartFrame + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        width,
        height,
        borderRadius: 34,
        overflow: "hidden",
        border: `2.5px solid ${borderColor}`,
        backgroundColor: COLORS.bg,
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
        opacity,
        zIndex: 1,
      }}
    >
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `translate(${translateX}px, ${translateY}px) scale(${scale}) rotate(${rotateDeg}deg)`,
          transformOrigin: "50% 50%",
        }}
      />
      {/* Subtle dark rim vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 55%, rgba(6,11,24,0.55) 100%)",
          pointerEvents: "none",
        }}
      />
      {children}
    </div>
  );
};
