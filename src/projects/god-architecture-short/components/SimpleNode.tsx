import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../constants";
import type { NodeStatus } from "../types";

interface SimpleNodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  icon: React.ReactNode;
  appearFrame?: number;
  status?: NodeStatus;
  accentColor?: string;
  fontSize?: number;
  children?: React.ReactNode;
}

const getStatusColor = (status: NodeStatus, fallback: string): string => {
  switch (status) {
    case "ok":
      return COLORS.emerald;
    case "error":
      return COLORS.coral;
    default:
      return fallback;
  }
};

export const SimpleNode: React.FC<SimpleNodeProps> = ({
  x,
  y,
  w,
  h,
  label,
  icon,
  appearFrame = 0,
  status = "idle",
  accentColor = COLORS.sky,
  fontSize,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < appearFrame) {
    return null;
  }

  const entrance =
    appearFrame <= 0
      ? 1
      : spring({
          frame: frame - appearFrame,
          fps,
          config: { damping: 14, mass: 0.55, stiffness: 135 },
        });

  const color = getStatusColor(status, accentColor);
  const isError = status === "error";
  const isOk = status === "ok";
  const targetOpacity = status === "dimmed" ? 0.32 : 1;

  const scale = interpolate(entrance, [0, 1], [0.86, 1]);
  const translateY = interpolate(entrance, [0, 1], [16, 0]);

  const bgColor = isError
    ? "rgba(244, 63, 94, 0.16)"
    : isOk
      ? "rgba(16, 185, 129, 0.12)"
      : COLORS.surfaceElevated;

  const borderColor =
    isError || isOk || status === "active" ? color : COLORS.border;

  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        borderRadius: 22,
        backgroundColor: bgColor,
        border: `2.5px solid ${borderColor}`,
        boxShadow:
          isError || isOk
            ? `0 16px 36px rgba(0,0,0,0.45), 0 0 24px ${color}33`
            : "0 14px 30px rgba(0,0,0,0.42)",
        padding: children ? "18px 22px" : "0 16px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: children ? "space-between" : "center",
        alignItems: "center",
        opacity: entrance * targetOpacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        fontFamily: FONT.sans,
        zIndex: 2,
      }}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <span
          style={{
            fontSize: fontSize ?? (children ? 40 : 32),
            fontWeight: 600,
            color: isError ? "#FECDD3" : COLORS.text,
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      </div>

      {children}

      {(isError || isOk) && (
        <div
          style={{
            position: "absolute",
            top: -12,
            right: -12,
            width: 34,
            height: 34,
            borderRadius: "50%",
            backgroundColor: COLORS.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {isError ? (
            <XCircle size={30} color={COLORS.coral} fill="rgba(244,63,94,0.2)" />
          ) : (
            <CheckCircle2
              size={30}
              color={COLORS.emerald}
              fill="rgba(16,185,129,0.2)"
            />
          )}
        </div>
      )}
    </div>
  );
};
