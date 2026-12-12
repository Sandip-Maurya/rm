import React from "react";
import { CheckCircle2, Shield, Terminal } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene03InstallSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const step1Show = frame >= 85;
  const step2Show = frame >= 210;
  const step3Show = frame >= 435;
  const highlightRequest = frame >= 585;

  const s1 = spring({ frame: Math.max(0, frame - 85), fps, config: { damping: 14, stiffness: 170 } });
  const s2 = spring({ frame: Math.max(0, frame - 210), fps, config: { damping: 14, stiffness: 170 } });
  const s3 = spring({ frame: Math.max(0, frame - 435), fps, config: { damping: 14, stiffness: 170 } });

  const requestPulse = highlightRequest
    ? 0.65 + 0.35 * Math.sin((frame - 585) * 0.25)
    : 0;

  const activeAccent = highlightRequest
    ? COLORS.amber
    : step3Show
      ? COLORS.emerald
      : COLORS.sky;
  const activeText = highlightRequest
    ? COLORS.amberLight
    : step3Show
      ? COLORS.emeraldLight
      : COLORS.skyLight;

  const centerX = SAFE_ZONE.contentWidth / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={activeAccent} />

      <SceneHeader
        badge="03 • 3-STEP SETUP"
        headline="Install & Wire Up"
        accentColor={activeAccent}
        badgeTextColor={activeText}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: 326,
          paddingLeft: SAFE_ZONE.left,
          width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Step 1: pip install slowapi */}
        <div
          style={{
            width: 830,
            padding: "28px 34px",
            borderRadius: 24,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${step1Show ? COLORS.sky : COLORS.border}`,
            boxShadow: "0 18px 42px rgba(0,0,0,0.48)",
            opacity: step1Show ? interpolate(s1, [0, 1], [0, 1]) : 0.25,
            transform: `translateY(${step1Show ? interpolate(s1, [0, 1], [18, 0]) : 0}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Terminal size={36} color={COLORS.skyLight} />
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              $ pip install slowapi
            </span>
          </div>
          <span
            style={{
              padding: "8px 18px",
              borderRadius: 12,
              backgroundColor: "#0C2538",
              border: `1.5px solid ${COLORS.sky}`,
              fontFamily: FONT.mono,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.skyLight,
            }}
          >
            STEP 1
          </span>
        </div>

        {/* Connector 1 -> 2 */}
        <svg width={SAFE_ZONE.contentWidth} height={92} viewBox={`0 0 ${SAFE_ZONE.contentWidth} 92`}>
          <line
            x1={centerX}
            y1={0}
            x2={centerX}
            y2={92}
            stroke={step2Show ? COLORS.sky : COLORS.border}
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeDasharray="4 16"
            strokeDashoffset={-frame * 2}
          />
        </svg>

        {/* Step 2: Limiter + app.state */}
        <div
          style={{
            width: 830,
            padding: "28px 34px",
            borderRadius: 24,
            backgroundColor: COLORS.surfaceElevated,
            border: `2.5px solid ${step2Show ? COLORS.indigo : COLORS.border}`,
            boxShadow: "0 18px 42px rgba(0,0,0,0.48)",
            opacity: step2Show ? interpolate(s2, [0, 1], [0, 1]) : 0.2,
            transform: `translateY(${step2Show ? interpolate(s2, [0, 1], [18, 0]) : 0}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: COLORS.text,
              }}
            >
              Attach Limiter to FastAPI
            </span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 12,
                backgroundColor: "#1E1B4B",
                border: `1.5px solid ${COLORS.indigo}`,
                fontFamily: FONT.mono,
                fontSize: 26,
                fontWeight: 700,
                color: "#C7D2FE",
              }}
            >
              STEP 2
            </span>
          </div>

          <div
            style={{
              padding: "20px 24px",
              borderRadius: 16,
              backgroundColor: "#070B12",
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT.mono,
              fontSize: 27,
              lineHeight: 1.55,
              color: COLORS.text,
            }}
          >
            <div>
              <span style={{ color: COLORS.skyLight }}>limiter</span> = Limiter(key_func=
              <span style={{ color: COLORS.emeraldLight }}>get_remote_address</span>)
            </div>
            <div>
              <span style={{ color: COLORS.amberLight }}>app.state.limiter</span> = limiter
            </div>
            <div>
              app.add_exception_handler(
              <br />
              {"  "}RateLimitExceeded, handler)
            </div>
          </div>
        </div>

        {/* Connector 2 -> 3 */}
        <svg width={SAFE_ZONE.contentWidth} height={92} viewBox={`0 0 ${SAFE_ZONE.contentWidth} 92`}>
          <line
            x1={centerX}
            y1={0}
            x2={centerX}
            y2={92}
            stroke={step3Show ? COLORS.emerald : COLORS.border}
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeDasharray="4 16"
            strokeDashoffset={-frame * 2}
          />
        </svg>

        {/* Step 3: @limiter.limit + request: Request */}
        <div
          style={{
            width: 830,
            padding: "28px 34px",
            borderRadius: 24,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${highlightRequest ? COLORS.amber : step3Show ? COLORS.emerald : COLORS.border}`,
            boxShadow: "0 20px 48px rgba(0,0,0,0.52)",
            opacity: step3Show ? interpolate(s3, [0, 1], [0, 1]) : 0.2,
            transform: `translateY(${step3Show ? interpolate(s3, [0, 1], [18, 0]) : 0}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Shield size={32} color={COLORS.emeraldLight} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                Decorate Your Route
              </span>
            </div>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 12,
                backgroundColor: "#0B2922",
                border: `1.5px solid ${COLORS.emerald}`,
                fontFamily: FONT.mono,
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.emeraldLight,
              }}
            >
              STEP 3
            </span>
          </div>

          <div
            style={{
              padding: "20px 24px",
              borderRadius: 16,
              backgroundColor: "#070B12",
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT.mono,
              fontSize: 28,
              lineHeight: 1.6,
              color: COLORS.text,
            }}
          >
            <div>
              <span style={{ color: COLORS.skyLight }}>@app.get</span>("/chat")
            </div>
            <div>
              <span style={{ color: COLORS.emeraldLight }}>@limiter.limit</span>("5/minute")
            </div>
            <div>
              async def chat(
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: 8,
                  backgroundColor: highlightRequest ? "#3B2808" : "transparent",
                  border: highlightRequest
                    ? `2px solid rgba(253, 230, 138, ${requestPulse})`
                    : "2px solid transparent",
                  color: highlightRequest ? COLORS.amberLight : COLORS.text,
                  fontWeight: 700,
                }}
              >
                request: Request
              </span>
              ):
            </div>
          </div>
        </div>
      </div>

      <BottomPill borderColor={activeAccent}>
        <CheckCircle2 size={30} color={activeText} />
        <span>
          {highlightRequest
            ? "Always include request: Request in route params!"
            : "3 quick steps to protect any FastAPI route"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
