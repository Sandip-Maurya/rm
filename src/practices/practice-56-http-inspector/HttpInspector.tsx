import React from "react";
import { ArrowRight, Globe, ShieldAlert, ShieldCheck } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SAFE_ZONE } from "./constants";
import type { HttpHeaderRow, HttpInspectorProps } from "./types";

const FONT_SANS = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const DEFAULT_HEADERS: HttpHeaderRow[] = [
  { key: "X-RateLimit-Limit", value: "5" },
  { key: "X-RateLimit-Remaining", value: "0", highlight: true },
  { key: "Retry-After", value: "42", highlight: true },
];

export const HttpInspector: React.FC<HttpInspectorProps> = ({
  title = "Standard 429 Headers",
  badge = "RESPONSE HEADERS",
  method = "POST",
  path = "/api/chat",
  statusCode = 429,
  statusText = "Too Many Requests",
  headers = DEFAULT_HEADERS,
  bodyJson = '{\n  "error": "Rate limit exceeded"\n}',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isError = statusCode >= 400;
  const accent = isError ? COLORS.coral : COLORS.emerald;
  const accentText = isError ? COLORS.coralLight : COLORS.emeraldLight;

  const cardPop = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 155 },
  });

  const statusPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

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
            marginBottom: 56,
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
            {badge}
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

        {/* Main Inspector Window */}
        <div
          style={{
            width: 860,
            borderRadius: 30,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${accent}`,
            boxShadow: "0 26px 68px rgba(0,0,0,0.6)",
            overflow: "hidden",
            transform: `translateY(${interpolate(cardPop, [0, 1], [32, 0])}px)`,
            opacity: interpolate(cardPop, [0, 1], [0, 1]),
          }}
        >
          {/* Request Bar */}
          <div
            style={{
              padding: "30px 36px",
              backgroundColor: COLORS.surfaceElevated,
              borderBottom: `2px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Globe size={34} color={COLORS.skyLight} />
              <span
                style={{
                  padding: "10px 20px",
                  borderRadius: 12,
                  backgroundColor: "#0C2538",
                  border: `2px solid ${COLORS.sky}`,
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 700,
                  color: COLORS.skyLight,
                }}
              >
                {method}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 34,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                {path}
              </span>
            </div>
            <ArrowRight size={34} color={COLORS.textSecondary} />
          </div>

          {/* Status Banner */}
          <div
            style={{
              padding: "36px 38px",
              backgroundColor: isError ? "#240E17" : "#0B2922",
              borderBottom: `2px solid ${COLORS.border}`,
              transform: `scale(${interpolate(statusPop, [0, 1], [0.94, 1])})`,
              opacity: interpolate(statusPop, [0, 1], [0, 1]),
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              {isError ? (
                <ShieldAlert size={48} color={accentText} />
              ) : (
                <ShieldCheck size={48} color={accentText} />
              )}
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 54,
                  fontWeight: 700,
                  color: accentText,
                }}
              >
                {statusCode}
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: COLORS.text,
              }}
            >
              {statusText}
            </span>
          </div>

          {/* Headers Table with Generous Row Spacing */}
          <div
            style={{
              padding: "46px 36px",
              display: "flex",
              flexDirection: "column",
              gap: 32,
              borderBottom: `2px solid ${COLORS.border}`,
            }}
          >
            {headers.map((row, idx) => {
              const rowStart = 34 + idx * 14;
              const rowPop = spring({
                frame: Math.max(0, frame - rowStart),
                fps,
                config: { damping: 15, stiffness: 170 },
              });
              const isHighlighted = Boolean(row.highlight);
              return (
                <div
                  key={row.key}
                  style={{
                    padding: "28px 30px",
                    borderRadius: 18,
                    backgroundColor: isHighlighted ? "#261C0A" : COLORS.surfaceElevated,
                    border: `2px solid ${isHighlighted ? COLORS.amber : COLORS.border}`,
                    transform: `translateX(${interpolate(rowPop, [0, 1], [-24, 0])}px)`,
                    opacity: interpolate(rowPop, [0, 1], [0, 1]),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 30,
                      fontWeight: 600,
                      color: isHighlighted ? COLORS.amberLight : COLORS.textSecondary,
                    }}
                  >
                    {row.key}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 34,
                      fontWeight: 700,
                      color: isHighlighted ? COLORS.text : COLORS.text,
                    }}
                  >
                    {row.value}
                  </span>
                </div>
              );
            })}
          </div>

          {/* JSON Body */}
          <div style={{ padding: "28px 38px", backgroundColor: "#070B12" }}>
            <pre
              style={{
                margin: 0,
                fontFamily: FONT_MONO,
                fontSize: 30,
                lineHeight: 1.55,
                color: COLORS.skyLight,
                whiteSpace: "pre-wrap",
              }}
            >
              {bodyJson}
            </pre>
          </div>
        </div>

        {/* Bottom Safe-Zone Pill */}
        <div
          style={{
            marginTop: 58,
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            border: `2px solid ${COLORS.amber}`,
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.text,
            whiteSpace: "nowrap",
          }}
        >
          Clients read Retry-After &amp; back off cleanly
        </div>
      </div>
    </AbsoluteFill>
  );
};
