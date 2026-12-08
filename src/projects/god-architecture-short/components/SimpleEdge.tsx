import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../constants";
import type { EdgeKind } from "../types";

interface SimpleEdgeProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  midY?: number;
  appearFrame?: number;
  drawDuration?: number;
  kind?: EdgeKind;
  color?: string;
  dimmed?: boolean;
  packetSpeed?: number;
  packetCount?: number;
}

const buildPathAndSampler = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  midY?: number
) => {
  const dx = x2 - x1;
  const dy = y2 - y1;

  if (Math.abs(dx) < 2) {
    const length = Math.abs(dy);
    return {
      d: `M ${x1} ${y1} L ${x2} ${y2}`,
      length,
      sample: (t: number) => ({
        x: x1,
        y: y1 + dy * t,
      }),
      midPoint: { x: x1, y: y1 + dy * 0.5 },
      endAngleDeg: dy >= 0 ? 90 : -90,
    };
  }

  const elbowY = midY ?? (y1 + y2) / 2;
  const dirX = dx > 0 ? 1 : -1;
  const r = Math.min(
    18,
    Math.abs(dx) / 2,
    Math.abs(elbowY - y1),
    Math.abs(y2 - elbowY)
  );

  const d = [
    `M ${x1} ${y1}`,
    `L ${x1} ${elbowY - r}`,
    `Q ${x1} ${elbowY} ${x1 + dirX * r} ${elbowY}`,
    `L ${x2 - dirX * r} ${elbowY}`,
    `Q ${x2} ${elbowY} ${x2} ${elbowY + r}`,
    `L ${x2} ${y2}`,
  ].join(" ");

  const seg1 = Math.max(1, Math.abs(elbowY - y1));
  const seg2 = Math.max(1, Math.abs(dx));
  const seg3 = Math.max(1, Math.abs(y2 - elbowY));
  const total = seg1 + seg2 + seg3;

  const sample = (t: number) => {
    const dist = t * total;
    if (dist <= seg1) {
      return { x: x1, y: y1 + (elbowY - y1) * (dist / seg1) };
    }
    if (dist <= seg1 + seg2) {
      return { x: x1 + dx * ((dist - seg1) / seg2), y: elbowY };
    }
    return { x: x2, y: elbowY + (y2 - elbowY) * ((dist - seg1 - seg2) / seg3) };
  };

  return {
    d,
    length: total,
    sample,
    midPoint: sample(0.5),
    endAngleDeg: y2 >= elbowY ? 90 : -90,
  };
};

export const SimpleEdge: React.FC<SimpleEdgeProps> = ({
  x1,
  y1,
  x2,
  y2,
  midY,
  appearFrame = 0,
  drawDuration = 16,
  kind = "sync",
  color,
  dimmed = false,
  packetSpeed = 1.9,
  packetCount = 1,
}) => {
  const frame = useCurrentFrame();

  if (frame < appearFrame) {
    return null;
  }

  const drawProgress =
    appearFrame <= 0
      ? 1
      : interpolate(frame, [appearFrame, appearFrame + drawDuration], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

  const { d, length, sample, midPoint, endAngleDeg } = buildPathAndSampler(
    x1,
    y1,
    x2,
    y2,
    midY
  );

  const resolvedColor =
    kind === "blocked"
      ? COLORS.coral
      : color ?? (kind === "async" ? COLORS.violet : COLORS.sky);

  const opacity = dimmed ? 0.22 : 0.95;

  return (
    <g style={{ opacity }}>
      <path
        d={d}
        fill="none"
        stroke={resolvedColor}
        strokeWidth={8}
        strokeOpacity={0.14}
        strokeDasharray={length}
        strokeDashoffset={length * (1 - drawProgress)}
        strokeLinecap="round"
      />

      <path
        d={d}
        fill="none"
        stroke={resolvedColor}
        strokeWidth={3.5}
        strokeDasharray={kind === "async" ? "10 8" : length}
        strokeDashoffset={
          kind === "async" ? -(frame * 1.1) : length * (1 - drawProgress)
        }
        strokeOpacity={kind === "async" ? drawProgress * 0.95 : 0.95}
        strokeLinecap="round"
      />

      {drawProgress > 0.82 && (
        <polygon
          points="-11,-6.5 2,0 -11,6.5"
          fill={resolvedColor}
          transform={`translate(${x2}, ${y2}) rotate(${endAngleDeg})`}
          opacity={interpolate(drawProgress, [0.82, 1], [0, 1])}
        />
      )}

      {drawProgress >= 1 &&
        Array.from({ length: kind === "blocked" ? 1 : packetCount }).map(
          (_, idx) => {
            const offset = idx / Math.max(1, packetCount);
            const rawCycle =
              ((frame - appearFrame) * (packetSpeed / 100) + offset) % 1;
            const pt =
              kind === "blocked"
                ? sample(0.12 + Math.sin(frame * 0.25) * 0.08 + 0.08)
                : sample(rawCycle);

            return (
              <g key={idx}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={9}
                  fill={resolvedColor}
                  fillOpacity={0.3}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={4.8}
                  fill={kind === "blocked" ? "#FECDD3" : "#FFFFFF"}
                />
              </g>
            );
          }
        )}

      {kind === "blocked" && drawProgress >= 0.9 && (
        <g transform={`translate(${midPoint.x}, ${midPoint.y})`}>
          <circle
            cx={0}
            cy={0}
            r={16}
            fill={COLORS.bg}
            stroke={COLORS.coral}
            strokeWidth={2.5}
          />
          <line
            x1={-6}
            y1={-6}
            x2={6}
            y2={6}
            stroke={COLORS.coral}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <line
            x1={6}
            y1={-6}
            x2={-6}
            y2={6}
            stroke={COLORS.coral}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};
