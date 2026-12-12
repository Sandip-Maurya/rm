import React from "react";
import { BarChart3, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

const BARS = [32, 48, 42, 68, 86, 78, 100];

export const Scene05AnalyticsLegal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const analyticsEnter = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const legalEnter = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const privacyOk = frame >= 218;
  const termsOk = frame >= 258;
  const allReady = frame >= 315;

  const visitorCount = Math.round(
    interpolate(frame, [95, 195], [0, 348], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const accent = allReady ? COLORS.emerald : COLORS.violet;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge="04 • LEGAL & DATA"
        headline="Analytics & Legal"
        accentColor={accent}
        stepIndex={4}
      />

      <div
        style={{
          position: "absolute",
          top: 356,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          zIndex: 2,
        }}
      >
        {/* Top Card: Analytics */}
        <div
          style={{
            width: 850,
            padding: "32px 36px",
            borderRadius: 28,
            backgroundColor: COLORS.surface,
            border: `2px solid ${frame >= 95 ? COLORS.sky : COLORS.border}`,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.45)",
            opacity: frame >= 85 ? analyticsEnter : 0.35,
            transform: `translateY(${frame >= 85 ? interpolate(analyticsEnter, [0, 1], [16, 0]) : 16}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  backgroundColor: `${COLORS.sky}22`,
                  border: `2px solid ${COLORS.sky}77`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BarChart3 size={32} color={COLORS.sky} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: COLORS.sky,
                  }}
                >
                  VISITOR ANALYTICS
                </div>
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 38,
                    fontWeight: 700,
                    color: COLORS.text,
                  }}
                >
                  {visitorCount} Today
                </div>
              </div>
            </div>

            <div
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: `${COLORS.emerald}22`,
                border: `2px solid ${COLORS.emerald}`,
                fontFamily: FONT.mono,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.emerald,
              }}
            >
              TRACKING ON
            </div>
          </div>

          {/* 7-Bar Clean Mini Chart */}
          <div
            style={{
              height: 150,
              display: "flex",
              alignItems: "flex-end",
              gap: 20,
              padding: "12px 16px 0",
              borderBottom: `2px solid ${COLORS.border}`,
            }}
          >
            {BARS.map((pct, idx) => {
              const barGrow = interpolate(frame, [95 + idx * 8, 130 + idx * 8], [0.1, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: `${pct * barGrow}%`,
                    borderRadius: "12px 12px 0 0",
                    background: `linear-gradient(180deg, ${COLORS.sky}, ${COLORS.indigo})`,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Bottom Card: Legal Footer Pages */}
        <div
          style={{
            width: 850,
            padding: "32px 36px",
            borderRadius: 28,
            backgroundColor: COLORS.surface,
            border: `2px solid ${termsOk ? COLORS.emerald : COLORS.violet}88`,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.45)",
            opacity: frame >= 190 ? legalEnter : 0,
            transform: `translateY(${frame >= 190 ? interpolate(legalEnter, [0, 1], [24, 0]) : 24}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <ShieldCheck size={32} color={COLORS.violet} />
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.violet,
              }}
            >
              FOOTER LEGAL LINKS
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Privacy Policy Row */}
            <div
              style={{
                padding: "22px 26px",
                borderRadius: 18,
                backgroundColor: COLORS.surfaceElevated,
                border: `2px solid ${privacyOk ? COLORS.emerald : COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <FileText size={32} color={privacyOk ? COLORS.emerald : COLORS.textMuted} />
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 34,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  Privacy Policy
                </span>
              </div>
              {privacyOk && <CheckCircle2 size={36} color={COLORS.emerald} />}
            </div>

            {/* Terms of Service Row */}
            <div
              style={{
                padding: "22px 26px",
                borderRadius: 18,
                backgroundColor: COLORS.surfaceElevated,
                border: `2px solid ${termsOk ? COLORS.emerald : COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <FileText size={32} color={termsOk ? COLORS.emerald : COLORS.textMuted} />
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 34,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  Terms of Service
                </span>
              </div>
              {termsOk && <CheckCircle2 size={36} color={COLORS.emerald} />}
            </div>
          </div>
        </div>
      </div>

      <BottomPill color={accent} appearFrame={20}>
        <ShieldCheck size={28} color={accent} />
        <span>
          {allReady ? "Small details, big protection" : "Track visits + link legal pages"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
