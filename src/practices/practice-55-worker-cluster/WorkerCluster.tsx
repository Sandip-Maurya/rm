import React from "react";
import { AlertTriangle, CheckCircle2, Cpu, Database, Network } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SAFE_ZONE } from "./constants";
import type { WorkerClusterProps } from "./types";

const FONT_SANS = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export const WorkerCluster: React.FC<WorkerClusterProps> = ({
  title = "Multi-Worker Trap",
  perWorkerLimit = 5,
  workerCount = 3,
  storeLabel = "Shared Redis Store",
  mergeFrame = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isMerged = frame >= mergeFrame;
  const mergeSpring = spring({
    frame: Math.max(0, frame - mergeFrame),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const accent = isMerged ? COLORS.emerald : COLORS.amber;
  const accentText = isMerged ? COLORS.emeraldLight : COLORS.amberLight;
  const effectiveLimit = isMerged ? perWorkerLimit : perWorkerLimit * workerCount;

  const workers = Array.from({ length: workerCount }, (_, idx) => idx + 1);
  const cardWidth = 280;
  const cardGap = 24;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      {/* Backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage: `radial-gradient(${COLORS.gridDot} 2px, transparent 2px)`,
          backgroundSize: "36px 36px",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: `radial-gradient(circle at 50% 45%, ${accent}14 0%, transparent 60%)`,
        }}
      />

      {/* Safe-Zone Container */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: SAFE_ZONE.top,
          paddingLeft: SAFE_ZONE.left,
          width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
          height: 1920 - SAFE_ZONE.bottom,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Header */}
        <div
          style={{
            width: SAFE_ZONE.contentWidth,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            marginBottom: 48,
          }}
        >
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: COLORS.surface,
              border: `2px solid ${accent}`,
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 700,
              color: accentText,
            }}
          >
            {isMerged ? "SHARED STATE" : "IN-MEMORY DEFAULT"}
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: FONT_SANS,
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: COLORS.text,
              textAlign: "center",
              lineHeight: 1.08,
            }}
          >
            {title}
          </h1>
        </div>

        {/* Load Balancer Node */}
        <div
          style={{
            width: 540,
            padding: "28px 34px",
            borderRadius: 24,
            backgroundColor: COLORS.surfaceElevated,
            border: `2.5px solid ${COLORS.sky}`,
            boxShadow: "0 16px 42px rgba(0,0,0,0.48)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
          }}
        >
          <Network size={40} color={COLORS.skyLight} />
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              color: COLORS.text,
            }}
          >
            Load Balancer
          </span>
        </div>

        {/* Extended Moving Dotted Connectors Top */}
        <svg width={888} height={195} viewBox="0 0 888 195" style={{ display: "block" }}>
          {[140, 444, 748].slice(0, workerCount).map((targetX, idx) => (
            <path
              key={idx}
              d={`M 444 0 L 444 76 L ${targetX} 76 L ${targetX} 195`}
              fill="none"
              stroke={COLORS.sky}
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="5 16"
              strokeDashoffset={-frame * 2.2}
              opacity={0.88}
            />
          ))}
        </svg>

        {/* Worker Cards Row */}
        <div
          style={{
            display: "flex",
            gap: cardGap,
            alignItems: "stretch",
            justifyContent: "center",
          }}
        >
          {workers.map((num, idx) => {
            const cardPop = spring({
              frame: Math.max(0, frame - idx * 8),
              fps,
              config: { damping: 14, stiffness: 170 },
            });
            return (
              <div
                key={num}
                style={{
                  width: cardWidth,
                  padding: "38px 20px",
                  borderRadius: 26,
                  backgroundColor: COLORS.surface,
                  border: `2.5px solid ${isMerged ? COLORS.emerald : COLORS.amber}`,
                  boxShadow: "0 18px 44px rgba(0,0,0,0.5)",
                  transform: `translateY(${interpolate(cardPop, [0, 1], [24, 0])}px)`,
                  opacity: interpolate(cardPop, [0, 1], [0, 1]),
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 22,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Cpu size={30} color={isMerged ? COLORS.emeraldLight : COLORS.skyLight} />
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 30,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: COLORS.text,
                    }}
                  >
                    Worker {num}
                  </span>
                </div>

                <div
                  style={{
                    width: "100%",
                    padding: "20px 14px",
                    borderRadius: 18,
                    backgroundColor: isMerged ? "#0B2922" : "#261C0A",
                    border: `2px solid ${isMerged ? COLORS.emerald : COLORS.amber}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 25,
                      fontWeight: 600,
                      color: COLORS.textSecondary,
                    }}
                  >
                    {isMerged ? "Redis Key" : "Local RAM"}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 36,
                      fontWeight: 700,
                      color: isMerged ? COLORS.emeraldLight : COLORS.amberLight,
                    }}
                  >
                    {isMerged ? "Shared" : `${perWorkerLimit} / ${perWorkerLimit}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extended Moving Dotted Connectors Bottom */}
        <svg width={888} height={215} viewBox="0 0 888 215" style={{ display: "block" }}>
          {[140, 444, 748].slice(0, workerCount).map((srcX, idx) => (
            <path
              key={idx}
              d={`M ${srcX} 0 L ${srcX} 105 L 444 105 L 444 215`}
              fill="none"
              stroke={isMerged ? COLORS.emerald : COLORS.coral}
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="5 16"
              strokeDashoffset={-frame * 2.2}
              opacity={isMerged ? interpolate(mergeSpring, [0, 1], [0.35, 0.95]) : 0.6}
            />
          ))}
        </svg>

        {/* Shared Store Card or Split Warning */}
        <div
          style={{
            width: 780,
            padding: "32px 36px",
            borderRadius: 28,
            backgroundColor: isMerged ? "#0B2922" : "#240E17",
            border: `3px solid ${isMerged ? COLORS.emerald : COLORS.coral}`,
            boxShadow: "0 20px 52px rgba(0,0,0,0.55)",
            transform: isMerged
              ? `scale(${interpolate(mergeSpring, [0, 1], [0.92, 1])})`
              : "scale(1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {isMerged ? (
              <Database size={46} color={COLORS.emeraldLight} />
            ) : (
              <AlertTriangle size={46} color={COLORS.coralLight} />
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 35,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                {isMerged ? storeLabel : "3 Separate Counters"}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 600,
                  color: isMerged ? COLORS.emeraldLight : COLORS.coralLight,
                }}
              >
                {isMerged ? "One Source of Truth" : `${workerCount} × ${perWorkerLimit} leaked!`}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 24px",
              borderRadius: 16,
              backgroundColor: isMerged ? "#103A30" : "#3B1120",
              border: `2px solid ${isMerged ? COLORS.emerald : COLORS.coral}`,
            }}
          >
            {isMerged && <CheckCircle2 size={32} color={COLORS.emeraldLight} />}
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              {effectiveLimit}/min
            </span>
          </div>
        </div>

        {/* Bottom Safe-Zone Pill */}
        <div
          style={{
            marginTop: 52,
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            border: `2px solid ${accent}`,
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.text,
            whiteSpace: "nowrap",
          }}
        >
          {isMerged
            ? "Redis syncs quotas across all workers"
            : `In-memory cap leaks ${effectiveLimit}/min in prod`}
        </div>
      </div>
    </AbsoluteFill>
  );
};
