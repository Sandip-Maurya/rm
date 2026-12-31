import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO, FONT_SANS, THEME } from "../constants";

export type ScrimMode = "left" | "right" | "bottom" | "top" | "radial" | "sides" | "none";

const SCRIM_GRADIENTS: Record<ScrimMode, string> = {
  left: "linear-gradient(90deg, rgba(9,13,22,0.92) 0%, rgba(9,13,22,0.78) 42%, rgba(9,13,22,0.18) 72%, rgba(9,13,22,0.12) 100%)",
  right:
    "linear-gradient(270deg, rgba(9,13,22,0.92) 0%, rgba(9,13,22,0.78) 44%, rgba(9,13,22,0.18) 74%, rgba(9,13,22,0.12) 100%)",
  bottom:
    "linear-gradient(0deg, rgba(9,13,22,0.94) 0%, rgba(9,13,22,0.68) 38%, rgba(9,13,22,0.14) 72%, rgba(9,13,22,0.28) 100%)",
  top: "linear-gradient(180deg, rgba(9,13,22,0.92) 0%, rgba(9,13,22,0.62) 38%, rgba(9,13,22,0.14) 72%, rgba(9,13,22,0.34) 100%)",
  sides:
    "linear-gradient(90deg, rgba(9,13,22,0.88) 0%, rgba(9,13,22,0.2) 34%, rgba(9,13,22,0.2) 66%, rgba(9,13,22,0.88) 100%)",
  radial:
    "radial-gradient(circle at center, rgba(9,13,22,0.16) 0%, rgba(9,13,22,0.72) 100%)",
  none: "none",
};

interface HeroPlateProps {
  src: string;
  opacity?: number;
  startScale?: number;
  endScale?: number;
  panX?: [number, number];
  panY?: [number, number];
  durationInFrames: number;
  startFrame?: number;
  scrim?: ScrimMode;
  dim?: number;
  objectPosition?: string;
}

export const HeroPlate: React.FC<HeroPlateProps> = ({
  src,
  opacity = 1,
  startScale = 1.0,
  endScale = 1.06,
  panX = [0, 0],
  panY = [0, 0],
  durationInFrames,
  startFrame = 0,
  scrim = "left",
  dim = 0,
  objectPosition = "center center",
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;

  const scale = interpolate(local, [0, durationInFrames], [startScale, endScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const tx = interpolate(local, [0, durationInFrames], panX, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ty = interpolate(local, [0, durationInFrames], panY, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity, zIndex: 0, overflow: "hidden" }}>
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          scale: `${scale}`,
          translate: `${tx}px ${ty}px`,
        }}
      />

      {scrim !== "none" && (
        <AbsoluteFill
          style={{
            background: SCRIM_GRADIENTS[scrim],
            zIndex: 1,
          }}
        />
      )}

      {dim > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(9, 13, 22, ${dim})`,
            zIndex: 1,
          }}
        />
      )}

      {/* Subtle cinema vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(5, 8, 15, 0.56) 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

interface BlueprintBackdropProps {
  tone?: "editorial" | "studio";
  accentGlow?: string;
}

export const BlueprintBackdrop: React.FC<BlueprintBackdropProps> = ({
  tone = "editorial",
  accentGlow = "rgba(56, 189, 248, 0.10)",
}) => {
  const base = tone === "editorial" ? THEME.bgEditorialC : THEME.bgStudioA;
  const line =
    tone === "editorial"
      ? "rgba(255, 255, 255, 0.045)"
      : "rgba(56, 189, 248, 0.065)";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: base,
        zIndex: 0,
        backgroundImage: `
          radial-gradient(circle at 22% 18%, ${accentGlow}, transparent 48%),
          linear-gradient(to right, ${line} 1px, transparent 1px),
          linear-gradient(to bottom, ${line} 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 72px 72px, 72px 72px",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 48%, rgba(5, 8, 15, 0.62) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

interface EditorialCutoutProps {
  src: string;
  caption?: string;
  width: number;
  height: number;
  rotateDeg?: number;
  enterFrame?: number;
  objectPosition?: string;
  filter?: string;
  pinColor?: string;
  style?: React.CSSProperties;
}

export const EditorialCutout: React.FC<EditorialCutoutProps> = ({
  src,
  caption,
  width,
  height,
  rotateDeg = -2.5,
  enterFrame = 0,
  objectPosition = "center center",
  filter = "contrast(1.06) saturate(0.72) sepia(0.14)",
  pinColor = THEME.coral,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const opacity = interpolate(frame, [enterFrame, enterFrame + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(progress, [0, 1], [44, 0]);
  const scale = interpolate(progress, [0, 1], [0.92, 1]);

  return (
    <div
      style={{
        width,
        padding: "14px 14px 18px",
        backgroundColor: "#EFEADF",
        borderRadius: 6,
        boxShadow: "0 28px 64px rgba(0, 0, 0, 0.58), 0 4px 16px rgba(0, 0, 0, 0.35)",
        rotate: `${rotateDeg}deg`,
        translate: `0px ${translateY}px`,
        scale: `${scale}`,
        opacity,
        position: "relative",
        ...style,
      }}
    >
      {/* Subtle push-pin dot */}
      <div
        style={{
          position: "absolute",
          top: -10,
          left: "50%",
          translate: "-50% 0px",
          width: 22,
          height: 22,
          borderRadius: 999,
          backgroundColor: pinColor,
          boxShadow: "0 4px 12px rgba(0,0,0,0.45), inset 0 2px 3px rgba(255,255,255,0.4)",
          zIndex: 3,
        }}
      />
      <div
        style={{
          width: "100%",
          height,
          overflow: "hidden",
          borderRadius: 2,
          backgroundColor: "#1E293B",
        }}
      >
        <Img
          src={src}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
            filter,
          }}
        />
      </div>
      {caption && (
        <div
          style={{
            marginTop: 12,
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 600,
            color: "#1E293B",
            letterSpacing: "0.02em",
            textAlign: "center",
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
};

interface HighlighterBarProps {
  children: React.ReactNode;
  startFrame: number;
  duration?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const HighlighterBar: React.FC<HighlighterBarProps> = ({
  children,
  startFrame,
  duration = 20,
  color = THEME.yellowHighlight,
  style,
}) => {
  const frame = useCurrentFrame();
  const widthPct = interpolate(frame, [startFrame, startFrame + duration], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        padding: "0 8px",
        ...style,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          bottom: 4,
          height: "78%",
          width: `${widthPct}%`,
          backgroundColor: color,
          borderRadius: 4,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};

interface HandCircleProps {
  width: number;
  height: number;
  startFrame: number;
  duration?: number;
  color?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const HandCircle: React.FC<HandCircleProps> = ({
  width,
  height,
  startFrame,
  duration = 24,
  color = THEME.coral,
  strokeWidth = 5,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const rx = width / 2 - strokeWidth;
  const ry = height / 2 - strokeWidth;
  const perimeter = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: "absolute",
        pointerEvents: "none",
        overflow: "visible",
        ...style,
      }}
    >
      <ellipse
        cx={width / 2}
        cy={height / 2}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={perimeter}
        strokeDashoffset={perimeter * (1 - progress)}
        transform={`rotate(-3 ${width / 2} ${height / 2})`}
      />
    </svg>
  );
};

interface GlassCardProps {
  children: React.ReactNode;
  accentColor?: string;
  enterFrame?: number;
  style?: React.CSSProperties;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  accentColor = THEME.cyan,
  enterFrame = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 20, stiffness: 150 },
  });
  const opacity = interpolate(frame, [enterFrame, enterFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ty = interpolate(prog, [0, 1], [24, 0]);

  return (
    <div
      style={{
        backgroundColor: THEME.cardBg,
        border: `1.5px solid ${accentColor}55`,
        boxShadow: `0 20px 44px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)`,
        borderRadius: 18,
        padding: "22px 26px",
        backdropFilter: "blur(12px)",
        fontFamily: FONT_SANS,
        opacity,
        translate: `0px ${ty}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface PillBadgeProps {
  children: React.ReactNode;
  accentColor?: string;
  textColor?: string;
  enterFrame?: number;
  mono?: boolean;
  style?: React.CSSProperties;
}

export const PillBadge: React.FC<PillBadgeProps> = ({
  children,
  accentColor = THEME.cyan,
  textColor = THEME.text,
  enterFrame = 0,
  mono = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [enterFrame, enterFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ty = interpolate(frame, [enterFrame, enterFrame + 16], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 22px",
        borderRadius: 999,
        backgroundColor: "rgba(15, 23, 42, 0.90)",
        border: `1.5px solid ${accentColor}66`,
        color: textColor,
        fontFamily: mono ? FONT_MONO : FONT_SANS,
        fontSize: 22,
        fontWeight: 600,
        letterSpacing: mono ? "0.06em" : "0.01em",
        boxShadow: "0 10px 28px rgba(0,0,0,0.38)",
        opacity,
        translate: `0px ${ty}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

interface DottedArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  startFrame?: number;
  width?: number;
}

export const DottedArrow: React.FC<DottedArrowProps> = ({
  x1,
  y1,
  x2,
  y2,
  color = THEME.cyan,
  startFrame = 0,
  width = 3,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashOffset = -(frame * 1.4);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 2,
        opacity,
      }}
    >
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeDasharray="10 10"
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
      <circle cx={x1} cy={y1} r={5} fill={color} />
      <circle cx={x2} cy={y2} r={7} fill={color} />
    </svg>
  );
};
