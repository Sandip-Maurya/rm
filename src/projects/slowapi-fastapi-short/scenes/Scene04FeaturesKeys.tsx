import React from "react";
import { CheckCircle2, HeartPulse, KeyRound, Lock, ShieldAlert, Wifi } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene04FeaturesKeys: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isKeyPhase = frame >= 306;
  const accent = isKeyPhase ? COLORS.sky : COLORS.emerald;
  const accentText = isKeyPhase ? COLORS.skyLight : COLORS.emeraldLight;

  const phasePop = spring({
    frame: isKeyPhase ? Math.max(0, frame - 306) : frame,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  const centerX = SAFE_ZONE.contentWidth / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge={isKeyPhase ? "FEATURE 02 • KEY FUNC" : "FEATURE 01 • PER-ROUTE"}
        headline={isKeyPhase ? "Custom Rate Keys" : "Per-Route & Exempt"}
        accentColor={accent}
        badgeTextColor={accentText}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: 356,
          paddingLeft: SAFE_ZONE.left,
          width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: interpolate(phasePop, [0, 1], [0.25, 1]),
          transform: `translateY(${interpolate(phasePop, [0, 1], [20, 0])}px)`,
        }}
      >
        {!isKeyPhase ? (
          <>
            {/* Card 1: Expensive AI Route */}
            <div
              style={{
                width: 820,
                padding: "44px 38px",
                borderRadius: 28,
                backgroundColor: "#261C0A",
                border: `2.5px solid ${COLORS.amber}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <Lock size={40} color={COLORS.amberLight} />
                  <span
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 35,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: COLORS.text,
                    }}
                  >
                    Expensive Endpoint
                  </span>
                </div>
                <span
                  style={{
                    padding: "10px 22px",
                    borderRadius: 14,
                    backgroundColor: "#3B2808",
                    border: `2px solid ${COLORS.amber}`,
                    fontFamily: FONT.mono,
                    fontSize: 28,
                    fontWeight: 700,
                    color: COLORS.amberLight,
                  }}
                >
                  5 / min
                </span>
              </div>

              <div
                style={{
                  padding: "18px 24px",
                  borderRadius: 16,
                  backgroundColor: "#070B12",
                  fontFamily: FONT.mono,
                  fontSize: 28,
                  color: COLORS.text,
                }}
              >
                <span style={{ color: COLORS.amberLight }}>@limiter.limit</span>("5/minute")
                {"  "}→ POST /ai-chat
              </div>
            </div>

            {/* Extended Moving Dotted Connector */}
            <svg width={SAFE_ZONE.contentWidth} height={350} viewBox={`0 0 ${SAFE_ZONE.contentWidth} 350`}>
              <line
                x1={centerX}
                y1={0}
                x2={centerX}
                y2={350}
                stroke={COLORS.emerald}
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray="4 18"
                strokeDashoffset={-frame * 2.2}
              />
            </svg>

            {/* Card 2: Exempt Health Check */}
            <div
              style={{
                width: 820,
                padding: "44px 38px",
                borderRadius: 28,
                backgroundColor: "#0B2922",
                border: `2.5px solid ${COLORS.emerald}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <HeartPulse size={40} color={COLORS.emeraldLight} />
                  <span
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 35,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: COLORS.text,
                    }}
                  >
                    Health Check Route
                  </span>
                </div>
                <span
                  style={{
                    padding: "10px 22px",
                    borderRadius: 14,
                    backgroundColor: "#103A30",
                    border: `2px solid ${COLORS.emerald}`,
                    fontFamily: FONT.mono,
                    fontSize: 28,
                    fontWeight: 700,
                    color: COLORS.emeraldLight,
                  }}
                >
                  UNLIMITED
                </span>
              </div>

              <div
                style={{
                  padding: "18px 24px",
                  borderRadius: 16,
                  backgroundColor: "#070B12",
                  fontFamily: FONT.mono,
                  fontSize: 28,
                  color: COLORS.text,
                }}
              >
                <span style={{ color: COLORS.emeraldLight }}>@limiter.exempt</span>
                {"  "}→ GET /health
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Card 1: IP-only Trap */}
            <div
              style={{
                width: 820,
                padding: "44px 38px",
                borderRadius: 28,
                backgroundColor: "#240E17",
                border: `2.5px solid ${COLORS.coral}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <Wifi size={40} color={COLORS.coralLight} />
                  <span
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 35,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: COLORS.text,
                    }}
                  >
                    Default: Shared IP
                  </span>
                </div>
                <span
                  style={{
                    padding: "10px 20px",
                    borderRadius: 14,
                    backgroundColor: "#3B1120",
                    border: `2px solid ${COLORS.coral}`,
                    fontFamily: FONT.mono,
                    fontSize: 26,
                    fontWeight: 700,
                    color: COLORS.coralLight,
                  }}
                >
                  1 BUCKET
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 30,
                  fontWeight: 600,
                  color: COLORS.coralLight,
                }}
              >
                Office Wi-Fi users share one quota &amp; get blocked
              </span>
            </div>

            {/* Extended Moving Dotted Connector */}
            <svg width={SAFE_ZONE.contentWidth} height={350} viewBox={`0 0 ${SAFE_ZONE.contentWidth} 350`}>
              <line
                x1={centerX}
                y1={0}
                x2={centerX}
                y2={350}
                stroke={COLORS.sky}
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray="4 18"
                strokeDashoffset={-frame * 2.2}
              />
            </svg>

            {/* Card 2: Custom key_func */}
            <div
              style={{
                width: 820,
                padding: "44px 38px",
                borderRadius: 28,
                backgroundColor: "#0C2538",
                border: `2.5px solid ${COLORS.sky}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <KeyRound size={40} color={COLORS.skyLight} />
                  <span
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 35,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: COLORS.text,
                    }}
                  >
                    Custom key_func
                  </span>
                </div>
                <span
                  style={{
                    padding: "10px 20px",
                    borderRadius: 14,
                    backgroundColor: "#0B2922",
                    border: `2px solid ${COLORS.emerald}`,
                    fontFamily: FONT.mono,
                    fontSize: 26,
                    fontWeight: 700,
                    color: COLORS.emeraldLight,
                  }}
                >
                  PER USER
                </span>
              </div>

              <div
                style={{
                  padding: "18px 24px",
                  borderRadius: 16,
                  backgroundColor: "#070B12",
                  fontFamily: FONT.mono,
                  fontSize: 28,
                  color: COLORS.skyLight,
                }}
              >
                key_func = user_id or api_key
              </div>
            </div>
          </>
        )}
      </div>

      <BottomPill borderColor={accent}>
        {isKeyPhase ? (
          <CheckCircle2 size={30} color={accentText} />
        ) : (
          <ShieldAlert size={30} color={accentText} />
        )}
        <span>
          {isKeyPhase
            ? "Limit by user ID or API key for fair quotas"
            : "Fine-tune limits per endpoint with @limiter"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
