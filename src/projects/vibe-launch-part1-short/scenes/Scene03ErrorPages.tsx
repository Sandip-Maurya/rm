import React from "react";
import { ArrowLeft, Compass, FileWarning, Globe } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

const BAD_PATH = "/random-broken-page";

export const Scene03ErrorPages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typedChars = Math.floor(
    interpolate(frame, [74, 140], [0, BAD_PATH.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedUrl = `mysite.com${BAD_PATH.slice(0, typedChars)}`;

  const showWhiteCrash = frame >= 145 && frame < 232;
  const showProper404 = frame >= 232;

  const accent = showWhiteCrash ? COLORS.coral : showProper404 ? COLORS.emerald : COLORS.indigo;

  const cardPop = spring({
    frame: Math.max(0, frame - 232),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge="02 • HYGIENE"
        headline="Test Your 404 Page"
        accentColor={accent}
        stepIndex={2}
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
          zIndex: 2,
        }}
      >
        {/* Browser Frame */}
        <div
          style={{
            width: 850,
            height: 940,
            borderRadius: 28,
            backgroundColor: COLORS.surface,
            border: `3px solid ${accent}77`,
            boxShadow: "0 24px 70px rgba(0, 0, 0, 0.55)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Browser Chrome */}
          <div
            style={{
              padding: "20px 26px",
              backgroundColor: COLORS.surfaceElevated,
              borderBottom: `2px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ width: 16, height: 16, borderRadius: 999, backgroundColor: "#EF4444" }} />
              <div style={{ width: 16, height: 16, borderRadius: 999, backgroundColor: "#F59E0B" }} />
              <div style={{ width: 16, height: 16, borderRadius: 999, backgroundColor: "#10B981" }} />
            </div>

            <div
              style={{
                flex: 1,
                padding: "14px 22px",
                borderRadius: 14,
                backgroundColor: COLORS.bg,
                border: `2px solid ${frame >= 74 ? accent : COLORS.border}`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: FONT.mono,
                fontSize: 28,
                color: COLORS.text,
              }}
            >
              <Globe size={26} color={accent} />
              <span>{frame < 74 ? "mysite.com/" : typedUrl}</span>
            </div>
          </div>

          {/* Browser Body */}
          <div
            style={{
              flex: 1,
              backgroundColor: showWhiteCrash ? "#F8FAFC" : COLORS.bg,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 48,
              position: "relative",
            }}
          >
            {!showWhiteCrash && !showProper404 && (
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 36,
                  fontWeight: 600,
                  color: COLORS.textMuted,
                  textAlign: "center",
                }}
              >
                Open a URL that doesn&apos;t exist...
              </div>
            )}

            {showWhiteCrash && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <FileWarning size={86} color="#94A3B8" />
                <div
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 34,
                    fontWeight: 700,
                    color: "#475569",
                  }}
                >
                  Application error
                </div>
                <div
                  style={{
                    padding: "12px 26px",
                    borderRadius: 999,
                    backgroundColor: "#FEE2E2",
                    border: `2px solid ${COLORS.coral}`,
                    fontFamily: FONT.sans,
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#BE123C",
                  }}
                >
                  Blank White Screen!
                </div>
              </div>
            )}

            {showProper404 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 24,
                  opacity: cardPop,
                  transform: `scale(${interpolate(cardPop, [0, 1], [0.9, 1])})`,
                }}
              >
                <div
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: 28,
                    backgroundColor: `${COLORS.emerald}22`,
                    border: `2px solid ${COLORS.emerald}88`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Compass size={58} color={COLORS.emerald} />
                </div>

                <div
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 112,
                    fontWeight: 700,
                    color: COLORS.text,
                    lineHeight: 1,
                  }}
                >
                  404
                </div>

                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 40,
                    fontWeight: 700,
                    color: COLORS.text,
                  }}
                >
                  Page Not Found
                </div>

                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 30,
                    color: COLORS.textMuted,
                    textAlign: "center",
                  }}
                >
                  Clean fallback keeps users on your site
                </div>

                <div
                  style={{
                    marginTop: 12,
                    padding: "18px 36px",
                    borderRadius: 16,
                    backgroundColor: COLORS.emerald,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: FONT.sans,
                    fontSize: 30,
                    fontWeight: 700,
                    color: "#04120C",
                  }}
                >
                  <ArrowLeft size={28} />
                  <span>Back Home</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomPill color={accent} appearFrame={20}>
        <Compass size={28} color={accent} />
        <span>
          {showWhiteCrash
            ? "Never show a dead white screen"
            : "Always ship a custom 404 fallback"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
