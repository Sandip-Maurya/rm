import React from "react";
import { Cloud, MessageCircle, Server, ShieldCheck } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene07VerdictCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const edgePop = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });
  const appPop = spring({ frame: Math.max(0, frame - 65), fps, config: { damping: 14, stiffness: 165 } });
  const apiPop = spring({ frame: Math.max(0, frame - 130), fps, config: { damping: 14, stiffness: 165 } });
  const ctaShow = frame >= 320;
  const ctaPop = spring({ frame: Math.max(0, frame - 320), fps, config: { damping: 12, stiffness: 185 } });

  const centerX = SAFE_ZONE.contentWidth / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={COLORS.emerald} />

      <SceneHeader
        badge="07 • BEST PRACTICE"
        headline="Layer Your Defense"
        accentColor={COLORS.emerald}
        badgeTextColor={COLORS.emeraldLight}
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
        {/* Layer 1: Edge Gateway */}
        <div
          style={{
            width: 820,
            padding: "30px 36px",
            borderRadius: 26,
            backgroundColor: "#0C2538",
            border: `2.5px solid ${COLORS.sky}`,
            boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
            transform: `translateY(${interpolate(edgePop, [0, 1], [20, 0])}px)`,
            opacity: interpolate(edgePop, [0, 1], [0, 1]),
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Cloud size={44} color={COLORS.skyLight} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 35,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                Cloudflare / NGINX
              </span>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.skyLight,
                }}
              >
                Edge DDoS &amp; Bots
              </span>
            </div>
          </div>

          <span
            style={{
              padding: "10px 22px",
              borderRadius: 14,
              backgroundColor: COLORS.surface,
              border: `2px solid ${COLORS.sky}`,
              fontFamily: FONT.mono,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.skyLight,
            }}
          >
            EDGE
          </span>
        </div>

        {/* Moving Dotted Connector 1 */}
        <svg width={SAFE_ZONE.contentWidth} height={200} viewBox={`0 0 ${SAFE_ZONE.contentWidth} 200`}>
          <line
            x1={centerX}
            y1={0}
            x2={centerX}
            y2={200}
            stroke={COLORS.emerald}
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray="4 18"
            strokeDashoffset={-frame * 2.2}
          />
        </svg>

        {/* Layer 2: SlowAPI + Redis */}
        <div
          style={{
            width: 820,
            padding: "30px 36px",
            borderRadius: 26,
            backgroundColor: "#0B2922",
            border: `2.5px solid ${COLORS.emerald}`,
            boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
            transform: `translateY(${interpolate(appPop, [0, 1], [20, 0])}px)`,
            opacity: interpolate(appPop, [0, 1], [0, 1]),
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <ShieldCheck size={44} color={COLORS.emeraldLight} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 35,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                SlowAPI + Redis
              </span>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.emeraldLight,
                }}
              >
                Per-User App Quotas
              </span>
            </div>
          </div>

          <span
            style={{
              padding: "10px 22px",
              borderRadius: 14,
              backgroundColor: COLORS.surface,
              border: `2px solid ${COLORS.emerald}`,
              fontFamily: FONT.mono,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.emeraldLight,
            }}
          >
            APP
          </span>
        </div>

        {/* Moving Dotted Connector 2 */}
        <svg width={SAFE_ZONE.contentWidth} height={200} viewBox={`0 0 ${SAFE_ZONE.contentWidth} 200`}>
          <line
            x1={centerX}
            y1={0}
            x2={centerX}
            y2={200}
            stroke={COLORS.amber}
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray="4 18"
            strokeDashoffset={-frame * 2.2}
          />
        </svg>

        {/* Layer 3: FastAPI Routes */}
        <div
          style={{
            width: 820,
            padding: "30px 36px",
            borderRadius: 26,
            backgroundColor: COLORS.surfaceElevated,
            border: `2.5px solid ${COLORS.amber}`,
            boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
            transform: `translateY(${interpolate(apiPop, [0, 1], [20, 0])}px)`,
            opacity: interpolate(apiPop, [0, 1], [0, 1]),
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Server size={44} color={COLORS.amberLight} />
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 35,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: COLORS.text,
              }}
            >
              Protected FastAPI Routes
            </span>
          </div>

          <span
            style={{
              padding: "10px 22px",
              borderRadius: 14,
              backgroundColor: "#0B2922",
              border: `2px solid ${COLORS.emerald}`,
              fontFamily: FONT.mono,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.emeraldLight,
            }}
          >
            SAFE
          </span>
        </div>
      </div>

      {/* Final CTA Bottom Pill */}
      <BottomPill borderColor={ctaShow ? COLORS.amber : COLORS.emerald}>
        <MessageCircle
          size={30}
          color={ctaShow ? COLORS.amberLight : COLORS.emeraldLight}
          style={{
            transform: ctaShow ? `scale(${interpolate(ctaPop, [0, 1], [0.85, 1])})` : "scale(1)",
          }}
        />
        <span>
          {ctaShow
            ? "Which layer do you protect first? Comment!"
            : "Edge blocks floods • SlowAPI enforces quotas"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
