import React from "react";
import { ArrowDown, CheckCircle2, Eye, Lock, SearchCheck, ShieldAlert } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene06EnvSecrets: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const inspectPhase = frame >= 255;
  const verifiedPhase = frame >= 375;

  const scanProgress = interpolate(frame, [265, 365], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accent = verifiedPhase ? COLORS.emerald : COLORS.amber;

  const badgePop = spring({
    frame: Math.max(0, frame - 375),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge="05 • WARNING"
        headline="Audit Env Secrets"
        accentColor={accent}
        stepIndex={5}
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
          gap: 24,
          zIndex: 2,
        }}
      >
        {/* Top Card: Server .env Vault */}
        <div
          style={{
            width: 850,
            padding: "28px 34px",
            borderRadius: 26,
            backgroundColor: COLORS.surface,
            border: `2px solid ${COLORS.emerald}77`,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Lock size={30} color={COLORS.emerald} />
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.emerald,
                }}
              >
                SERVER .env VAULT
              </span>
            </div>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: `${COLORS.emerald}20`,
                fontFamily: FONT.mono,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.emerald,
              }}
            >
              PRIVATE
            </span>
          </div>

          <div
            style={{
              padding: "18px 22px",
              borderRadius: 16,
              backgroundColor: COLORS.bg,
              border: `2px solid ${COLORS.border}`,
              fontFamily: FONT.mono,
              fontSize: 28,
              color: COLORS.text,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div>OPENAI_API_KEY = sk-••••••••</div>
            <div>STRIPE_SECRET  = rk_••••••••</div>
          </div>
        </div>

        {/* Connector Arrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 22px",
            borderRadius: 999,
            backgroundColor: `${accent}1E`,
            border: `2px solid ${accent}66`,
            fontFamily: FONT.mono,
            fontSize: 24,
            fontWeight: 700,
            color: accent,
          }}
        >
          <ArrowDown size={24} />
          <span>{inspectPhase ? "CHECK PRODUCTION BUILD" : "VERIFY BEFORE DEPLOY"}</span>
        </div>

        {/* Bottom Card: Browser Production Bundle */}
        <div
          style={{
            width: 850,
            padding: "30px 34px",
            borderRadius: 28,
            backgroundColor: COLORS.surface,
            border: `3px solid ${verifiedPhase ? COLORS.emerald : COLORS.amber}88`,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {verifiedPhase ? (
                <SearchCheck size={32} color={COLORS.emerald} />
              ) : (
                <Eye size={32} color={COLORS.amber} />
              )}
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 28,
                  fontWeight: 700,
                  color: verifiedPhase ? COLORS.emerald : COLORS.amber,
                }}
              >
                BROWSER BUNDLE
              </span>
            </div>

            {!verifiedPhase && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: FONT.mono,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.amber,
                }}
              >
                <ShieldAlert size={24} />
                <span>{inspectPhase ? `SCANNING ${Math.round(scanProgress)}%` : "DON'T TRUST BLINDLY"}</span>
              </div>
            )}
          </div>

          {/* Scan Progress Bar */}
          {inspectPhase && !verifiedPhase && (
            <div
              style={{
                height: 14,
                borderRadius: 999,
                backgroundColor: COLORS.bg,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${scanProgress}%`,
                  height: "100%",
                  backgroundColor: COLORS.amber,
                  borderRadius: 999,
                }}
              />
            </div>
          )}

          {/* Inspected Entries */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                padding: "18px 22px",
                borderRadius: 16,
                backgroundColor: COLORS.surfaceElevated,
                border: `2px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: FONT.mono,
                fontSize: 26,
                color: COLORS.text,
              }}
            >
              <span>PUBLIC_APP_URL</span>
              <span style={{ color: COLORS.sky, fontWeight: 700 }}>PUBLIC OK</span>
            </div>

            <div
              style={{
                padding: "18px 22px",
                borderRadius: 16,
                backgroundColor: verifiedPhase ? `${COLORS.emerald}1A` : COLORS.surfaceElevated,
                border: `2px solid ${verifiedPhase ? COLORS.emerald : COLORS.amber}88`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: FONT.mono,
                fontSize: 26,
                color: COLORS.text,
              }}
            >
              <span>API Keys &amp; Secrets</span>
              {verifiedPhase ? (
                <span
                  style={{
                    color: COLORS.emerald,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    transform: `scale(${interpolate(badgePop, [0, 1], [0.85, 1])})`,
                  }}
                >
                  <CheckCircle2 size={26} /> 0 EXPOSED
                </span>
              ) : (
                <span style={{ color: COLORS.amber, fontWeight: 700 }}>AUDITING...</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <BottomPill color={accent} appearFrame={20}>
        <Lock size={28} color={accent} />
        <span>
          {verifiedPhase ? "Zero private keys in browser" : "Verify prod build before sharing"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
