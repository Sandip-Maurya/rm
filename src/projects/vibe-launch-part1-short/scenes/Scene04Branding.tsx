import React from "react";
import { CheckCircle2, Globe, Image, Share2, Sparkles, XCircle } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene04Branding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const customDomainActive = frame >= 132;
  const faviconActive = frame >= 186;
  const ogCardVisible = frame >= 242;
  const ogCardRich = frame >= 312;

  const accent = ogCardRich ? COLORS.emerald : COLORS.sky;

  const domainPop = spring({
    frame: Math.max(0, frame - 132),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const ogPop = spring({
    frame: Math.max(0, frame - 242),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge="03 • POLISH"
        headline="Domain, Favicon & OG"
        accentColor={accent}
        stepIndex={3}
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
          gap: 28,
          zIndex: 2,
        }}
      >
        {/* 1. URL & Favicon Bar Card */}
        <div
          style={{
            width: 850,
            padding: "28px 32px",
            borderRadius: 26,
            backgroundColor: COLORS.surface,
            border: `2px solid ${customDomainActive ? COLORS.emerald : COLORS.border}`,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Default URL crossed out */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: customDomainActive ? 0.52 : 1,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <XCircle size={30} color={COLORS.coral} />
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 28,
                  color: COLORS.textMuted,
                  textDecoration: customDomainActive ? "line-through" : "none",
                }}
              >
                vibe-app-x92k.vercel.app
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.coral,
              }}
            >
              DEFAULT
            </span>
          </div>

          {/* Custom Domain + Favicon */}
          {customDomainActive && (
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 18,
                backgroundColor: COLORS.surfaceElevated,
                border: `2px solid ${COLORS.emerald}88`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${interpolate(domainPop, [0, 1], [0.94, 1])})`,
                opacity: domainPop,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: faviconActive
                      ? `linear-gradient(135deg, ${COLORS.sky}, ${COLORS.indigo})`
                      : "rgba(148, 163, 184, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {faviconActive ? (
                    <Sparkles size={30} color="#090D16" />
                  ) : (
                    <Globe size={28} color={COLORS.textMuted} />
                  )}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 34,
                      fontWeight: 700,
                      color: COLORS.text,
                    }}
                  >
                    mybrand.com
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 24,
                      color: faviconActive ? COLORS.emerald : COLORS.textMuted,
                    }}
                  >
                    {faviconActive ? "Custom Favicon ✓" : "Custom Domain ✓"}
                  </div>
                </div>
              </div>

              <CheckCircle2 size={36} color={COLORS.emerald} />
            </div>
          )}
        </div>

        {/* 2. Social Share OG Card */}
        {ogCardVisible && (
          <div
            style={{
              width: 850,
              borderRadius: 28,
              backgroundColor: COLORS.surface,
              border: `3px solid ${ogCardRich ? COLORS.emerald : COLORS.amber}88`,
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
              opacity: ogPop,
              transform: `translateY(${interpolate(ogPop, [0, 1], [20, 0])}px)`,
            }}
          >
            {/* Share Header */}
            <div
              style={{
                padding: "16px 28px",
                backgroundColor: COLORS.surfaceElevated,
                borderBottom: `2px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  color: ogCardRich ? COLORS.emerald : COLORS.amber,
                }}
              >
                <Share2 size={26} />
                <span>SOCIAL SHARE PREVIEW (OG)</span>
              </div>
            </div>

            {/* OG Banner Image Area */}
            <div
              style={{
                height: 330,
                background: ogCardRich
                  ? `linear-gradient(135deg, #0F172A 0%, #1E293B 45%, #0C4A6E 100%)`
                  : "#111827",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                borderBottom: `2px solid ${COLORS.border}`,
                padding: 32,
              }}
            >
              {ogCardRich ? (
                <>
                  <div
                    style={{
                      padding: "8px 20px",
                      borderRadius: 999,
                      backgroundColor: `${COLORS.sky}24`,
                      border: `2px solid ${COLORS.sky}`,
                      fontFamily: FONT.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: COLORS.sky,
                    }}
                  >
                    MYBRAND.COM
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 48,
                      fontWeight: 700,
                      color: COLORS.text,
                      textAlign: "center",
                    }}
                  >
                    Build Better Apps Fast
                  </div>
                </>
              ) : (
                <>
                  <Image size={64} color={COLORS.textMuted} />
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 28,
                      color: COLORS.amber,
                    }}
                  >
                    Missing og:image preview
                  </div>
                </>
              )}
            </div>

            {/* OG Meta Footer */}
            <div style={{ padding: "24px 30px" }}>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.text,
                }}
              >
                {ogCardRich ? "MyBrand — Launch Smarter" : "Create Next App"}
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  color: COLORS.textMuted,
                  marginTop: 6,
                }}
              >
                {ogCardRich
                  ? "Clean link card ready for X, LinkedIn & Slack."
                  : "Default title & empty description..."}
              </div>
            </div>
          </div>
        )}
      </div>

      <BottomPill color={accent} appearFrame={20}>
        <Share2 size={28} color={accent} />
        <span>
          {ogCardRich ? "Rich OG card earns more clicks" : "Upgrade domain, icon & OG card"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
