import React from "react";
import { AlertTriangle, Bot, CheckCircle2, Server, ShieldCheck, XOctagon } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SAFE_ZONE } from "./constants";
import type { RateGateProps } from "./types";

const FONT_SANS = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export const RateGate: React.FC<RateGateProps> = ({
  title = "API Rate Limiter",
  limit = 5,
  windowLabel = "5 / min",
  clientLabel = "Bot / Retry Loop",
  gateLabel = "SlowAPI Shield",
  targetLabel = "FastAPI Server",
  blockedStatus = "429 Too Many Requests",
  retryAfter = "Retry-After: 42s",
  shieldAppearFrame = 84,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shieldActive = frame >= shieldAppearFrame;
  const shieldProgress = spring({
    frame: Math.max(0, frame - shieldAppearFrame),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  const postShieldFrames = Math.max(0, frame - shieldAppearFrame);
  const requestStep = Math.floor(postShieldFrames / 16);
  const currentCount = shieldActive ? Math.min(limit, requestStep + 1) : 0;
  const isBlocking = shieldActive && requestStep >= limit;

  const toastPop = spring({
    frame: Math.max(0, frame - (shieldAppearFrame + (limit - 1) * 16)),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const accent = !shieldActive
    ? COLORS.coral
    : isBlocking
      ? COLORS.amber
      : COLORS.emerald;
  const accentText = !shieldActive
    ? COLORS.coralLight
    : isBlocking
      ? COLORS.amberLight
      : COLORS.emeraldLight;

  const trackHeight = 680;
  const shieldTop = 160;
  const centerLineX = SAFE_ZONE.contentWidth / 2;
  const pulseOffsets = [0, 0.5].map((offset) => (frame * 0.028 + offset) % 1);

  const targetError = !shieldActive;
  const targetLoad = targetError ? "98% CPU • $48/hr" : "18ms • 200 OK";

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
              letterSpacing: "0.04em",
            }}
          >
            {shieldActive ? `PROTECTED • ${windowLabel}` : "NO RATE LIMIT"}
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

        {/* Client Node */}
        <div
          style={{
            width: 720,
            padding: "32px 36px",
            borderRadius: 26,
            backgroundColor: COLORS.surfaceElevated,
            border: `2.5px solid ${!shieldActive ? COLORS.coral : COLORS.sky}`,
            boxShadow: "0 18px 44px rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Bot size={46} color={!shieldActive ? COLORS.coralLight : COLORS.skyLight} />
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 35,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: COLORS.text,
                whiteSpace: "nowrap",
              }}
            >
              {clientLabel}
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 30,
              fontWeight: 700,
              color: !shieldActive ? COLORS.coralLight : COLORS.amberLight,
              whiteSpace: "nowrap",
            }}
          >
            400 req/s
          </span>
        </div>

        {/* Extended Vertical Moving Dotted Track + Shield Gate */}
        <div
          style={{
            position: "relative",
            width: SAFE_ZONE.contentWidth,
            height: trackHeight,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Moving Dotted SVG Connectors */}
          <svg
            width={SAFE_ZONE.contentWidth}
            height={trackHeight}
            viewBox={`0 0 ${SAFE_ZONE.contentWidth} ${trackHeight}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <line
              x1={centerLineX}
              y1={0}
              x2={centerLineX}
              y2={shieldActive ? shieldTop : trackHeight}
              stroke={!shieldActive ? COLORS.coral : COLORS.sky}
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="4 18"
              strokeDashoffset={-frame * 2.6}
              opacity={0.9}
            />

            {shieldActive && (
              <line
                x1={centerLineX}
                y1={shieldTop + 132}
                x2={centerLineX}
                y2={trackHeight}
                stroke={COLORS.emerald}
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray="4 18"
                strokeDashoffset={isBlocking ? 0 : -frame * 2.6}
                opacity={isBlocking ? 0.45 : 0.9}
              />
            )}

            {isBlocking && (
              <path
                d={`M ${centerLineX + 145} ${shieldTop + 132} L ${centerLineX + 145} ${shieldTop + 235} Q ${centerLineX + 145} ${shieldTop + 265} ${centerLineX + 175} ${shieldTop + 265} L ${centerLineX + 225} ${shieldTop + 265}`}
                fill="none"
                stroke={COLORS.coralLight}
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray="6 14"
                strokeDashoffset={-frame * 2.4}
                opacity={interpolate(toastPop, [0, 1], [0, 0.95])}
              />
            )}
          </svg>

          {/* Moving request packets */}
          {pulseOffsets.map((t, idx) => {
            const maxY = isBlocking ? shieldTop - 16 : trackHeight - 28;
            const y = interpolate(t, [0, 1], [14, maxY]);
            const packetColor = !shieldActive
              ? COLORS.coral
              : isBlocking
                ? COLORS.coral
                : COLORS.emerald;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  top: y,
                  left: centerLineX - 9,
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  backgroundColor: packetColor,
                  boxShadow: `0 0 12px ${packetColor}`,
                }}
              />
            );
          })}

          {/* Shield Gate Card */}
          {shieldActive && (
            <div
              style={{
                position: "absolute",
                top: shieldTop,
                zIndex: 2,
                width: 720,
                padding: "32px 38px",
                borderRadius: 28,
                backgroundColor: COLORS.surface,
                border: `3px solid ${isBlocking ? COLORS.amber : COLORS.emerald}`,
                boxShadow: "0 20px 52px rgba(0,0,0,0.55)",
                transform: `scale(${interpolate(shieldProgress, [0, 1], [0.78, 1])})`,
                opacity: interpolate(shieldProgress, [0, 1], [0, 1]),
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <ShieldCheck size={48} color={isBlocking ? COLORS.amberLight : COLORS.emeraldLight} />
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
                    {gateLabel}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 600,
                      color: COLORS.textSecondary,
                    }}
                  >
                    Limit: {windowLabel}
                  </span>
                </div>
              </div>

              <div
                style={{
                  padding: "14px 26px",
                  borderRadius: 18,
                  backgroundColor: isBlocking ? "#3B1120" : "#0B2922",
                  border: `2.5px solid ${isBlocking ? COLORS.coral : COLORS.emerald}`,
                  fontFamily: FONT_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.text,
                }}
              >
                {currentCount} / {limit}
              </div>
            </div>
          )}

          {/* 429 Bounce Toast */}
          {isBlocking && (
            <div
              style={{
                position: "absolute",
                bottom: 100,
                right: 12,
                padding: "20px 26px",
                borderRadius: 22,
                backgroundColor: "#260E18",
                border: `2.5px solid ${COLORS.coral}`,
                boxShadow: "0 18px 44px rgba(0, 0, 0, 0.6)",
                transform: `translateY(${interpolate(toastPop, [0, 1], [24, 0])}px) scale(${interpolate(toastPop, [0, 1], [0.9, 1])})`,
                opacity: interpolate(toastPop, [0, 1], [0, 1]),
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <XOctagon size={34} color={COLORS.coralLight} />
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 27,
                    fontWeight: 700,
                    color: COLORS.coralLight,
                    whiteSpace: "nowrap",
                  }}
                >
                  {blockedStatus}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  {retryAfter}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Target Server Node */}
        <div
          style={{
            width: 800,
            padding: "32px 36px",
            borderRadius: 26,
            backgroundColor: targetError ? "#240E17" : COLORS.surfaceElevated,
            border: `3px solid ${targetError ? COLORS.coral : COLORS.emerald}`,
            boxShadow: "0 22px 54px rgba(0, 0, 0, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Server size={46} color={targetError ? COLORS.coralLight : COLORS.emeraldLight} />
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 35,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: COLORS.text,
                whiteSpace: "nowrap",
              }}
            >
              {targetLabel}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 24px",
              borderRadius: 16,
              backgroundColor: targetError ? "#3B1120" : "#0B2922",
              border: `1.5px solid ${targetError ? COLORS.coral : COLORS.emerald}`,
            }}
          >
            {targetError ? (
              <AlertTriangle size={30} color={COLORS.coralLight} />
            ) : (
              <CheckCircle2 size={30} color={COLORS.emeraldLight} />
            )}
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: targetError ? COLORS.coralLight : COLORS.emeraldLight,
                whiteSpace: "nowrap",
              }}
            >
              {targetLoad}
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
          {shieldActive
            ? "Excess requests rejected before touching DB"
            : "Unprotected routes burn CPU & credits fast"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
