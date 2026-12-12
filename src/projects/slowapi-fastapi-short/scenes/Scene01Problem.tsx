import React from "react";
import { AlertTriangle, Bot, Database, DollarSign, Server } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene01Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isFlood = frame >= 223;
  const accent = isFlood ? COLORS.coral : COLORS.amber;
  const accentText = isFlood ? COLORS.coralLight : COLORS.amberLight;

  const floodProgress = interpolate(frame, [223, 410], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const billDollars = (0.05 + floodProgress * 47.95).toFixed(2);
  const reqRate = isFlood ? Math.round(60 + floodProgress * 390) : 12;

  const dbPop = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const packetOffsets = [0, 0.5].map((o) => (frame * (isFlood ? 0.036 : 0.018) + o) % 1);
  const centerX = SAFE_ZONE.contentWidth / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge={isFlood ? "01 • THE PROBLEM" : "FASTAPI • NO LIMIT"}
        headline={isFlood ? "Zero Built-In Limit" : "Why Use SlowAPI?"}
        accentColor={accent}
        badgeTextColor={accentText}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: 332,
          paddingLeft: SAFE_ZONE.left,
          width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Traffic Source Card */}
        <div
          style={{
            width: 780,
            padding: "32px 36px",
            borderRadius: 26,
            backgroundColor: COLORS.surfaceElevated,
            border: `2.5px solid ${isFlood ? COLORS.coral : COLORS.sky}`,
            boxShadow: "0 18px 44px rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Bot size={44} color={isFlood ? COLORS.coralLight : COLORS.skyLight} />
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 35,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: COLORS.text,
              }}
            >
              {isFlood ? "Retry Loop / Bot" : "Client Requests"}
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 30,
              fontWeight: 700,
              color: isFlood ? COLORS.coralLight : COLORS.skyLight,
            }}
          >
            {reqRate} req/s
          </span>
        </div>

        {/* Extended Moving Dotted Connector */}
        <div style={{ position: "relative", width: SAFE_ZONE.contentWidth, height: 370 }}>
          <svg
            width={SAFE_ZONE.contentWidth}
            height={370}
            viewBox={`0 0 ${SAFE_ZONE.contentWidth} 370`}
            style={{ position: "absolute", inset: 0 }}
          >
            <line
              x1={centerX}
              y1={0}
              x2={centerX}
              y2={370}
              stroke={isFlood ? COLORS.coral : COLORS.sky}
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="4 18"
              strokeDashoffset={-frame * (isFlood ? 3.2 : 1.6)}
            />
          </svg>
          {packetOffsets.map((t, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                top: interpolate(t, [0, 1], [14, 340]),
                left: centerX - 9,
                width: 18,
                height: 18,
                borderRadius: 999,
                backgroundColor: isFlood ? COLORS.coral : COLORS.sky,
                boxShadow: `0 0 12px ${isFlood ? COLORS.coral : COLORS.sky}`,
              }}
            />
          ))}
        </div>

        {/* FastAPI Route Card */}
        <div
          style={{
            width: 820,
            padding: "32px 36px",
            borderRadius: 26,
            backgroundColor: isFlood ? "#240E17" : COLORS.surface,
            border: `3px solid ${isFlood ? COLORS.coral : COLORS.sky}`,
            boxShadow: "0 20px 52px rgba(0,0,0,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Server size={44} color={isFlood ? COLORS.coralLight : COLORS.skyLight} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 35,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                POST /ai-chat
              </span>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.textSecondary,
                }}
              >
                No rate limit guard
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "12px 22px",
              borderRadius: 16,
              backgroundColor: isFlood ? "#3B1120" : "#151F36",
              border: `2px solid ${isFlood ? COLORS.coral : COLORS.amber}`,
              fontFamily: FONT.mono,
              fontSize: 28,
              fontWeight: 700,
              color: isFlood ? COLORS.coralLight : COLORS.amberLight,
            }}
          >
            {isFlood ? "OVERLOAD" : "UNGUARDED"}
          </div>
        </div>

        {/* Downstream Impact Row (DB + Paid AI Credits) */}
        <svg width={820} height={165} viewBox="0 0 820 165" style={{ display: "block" }}>
          {[200, 620].map((tx, idx) => (
            <path
              key={idx}
              d={`M 410 0 L 410 68 L ${tx} 68 L ${tx} 165`}
              fill="none"
              stroke={isFlood ? COLORS.coral : COLORS.border}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray="5 15"
              strokeDashoffset={-frame * 2.2}
            />
          ))}
        </svg>

        <div
          style={{
            width: 820,
            display: "flex",
            gap: 24,
            opacity: isFlood ? interpolate(dbPop, [0, 1], [0.4, 1]) : 0.65,
            transform: `translateY(${isFlood ? interpolate(dbPop, [0, 1], [14, 0]) : 0}px)`,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "26px 28px",
              borderRadius: 22,
              backgroundColor: isFlood ? "#240E17" : COLORS.surface,
              border: `2.5px solid ${isFlood ? COLORS.coral : COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Database size={34} color={isFlood ? COLORS.coralLight : COLORS.skyLight} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                Database
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 28,
                fontWeight: 700,
                color: isFlood ? COLORS.coralLight : COLORS.textSecondary,
              }}
            >
              {isFlood ? "LOCKED" : "OK"}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              padding: "26px 28px",
              borderRadius: 22,
              backgroundColor: isFlood ? "#261C0A" : COLORS.surface,
              border: `2.5px solid ${isFlood ? COLORS.amber : COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <DollarSign size={34} color={isFlood ? COLORS.amberLight : COLORS.emeraldLight} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                AI Bill
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 30,
                fontWeight: 700,
                color: isFlood ? COLORS.amberLight : COLORS.emeraldLight,
              }}
            >
              ${billDollars}
            </span>
          </div>
        </div>
      </div>

      <BottomPill borderColor={accent}>
        <AlertTriangle size={30} color={accentText} />
        <span>
          {isFlood
            ? "One bot loop spikes CPU & API bills"
            : "FastAPI ships without built-in rate limits"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
