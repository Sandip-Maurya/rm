import React from "react";
import { AlertCircle, CheckCircle2, Smartphone } from "lucide-react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

const MOBILE_CHECKS = [
  { label: "No sideways scroll", frame: 320 },
  { label: "Clean stacked layout", frame: 368 },
  { label: "Buttons fit on screen", frame: 418 },
] as const;

export const Scene02Mobile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shrinkT = interpolate(frame, [177, 222], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const isPhonePhase = frame >= 188;
  const isFixed = frame >= 313;

  const frameWidth = interpolate(shrinkT, [0, 1], [850, 440]);
  const frameHeight = interpolate(shrinkT, [0, 1], [520, 830]);
  const phoneChromeOpacity = interpolate(shrinkT, [0.45, 0.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accent = isFixed ? COLORS.emerald : isPhonePhase ? COLORS.coral : COLORS.sky;

  const overflowBadgePop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge="01 • POLISH"
        headline="Check Mobile First"
        accentColor={accent}
        stepIndex={1}
      />

      <div
        style={{
          position: "absolute",
          top: 326,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          zIndex: 2,
        }}
      >
        {/* Morphing Desktop -> Minimal Phone Frame */}
        <div
          style={{
            width: frameWidth,
            height: frameHeight,
            borderRadius: interpolate(shrinkT, [0, 1], [24, 52]),
            backgroundColor: COLORS.surface,
            border: `${isPhonePhase ? 6 : 3}px solid ${isPhonePhase ? "#475569" : `${accent}88`}`,
            boxShadow: isPhonePhase
              ? `0 0 0 2px ${accent}99, 0 28px 75px rgba(0,0,0,0.65)`
              : "0 24px 70px rgba(0,0,0,0.55)",
            padding: isPhonePhase ? "16px 20px 18px" : "24px 28px",
            position: "relative",
            overflow: isFixed || !isPhonePhase ? "hidden" : "visible",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: isPhonePhase ? 16 : 20 }}>
            {/* Minimal Device Top Chrome: Browser Dots (Desktop) -> Dynamic Island (Phone) */}
            {isPhonePhase ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "2px 8px 6px",
                  opacity: phoneChromeOpacity,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 20,
                    fontWeight: 700,
                    color: COLORS.textMuted,
                  }}
                >
                  9:41
                </span>

                {/* Dynamic Island Pill */}
                <div
                  style={{
                    width: 112,
                    height: 26,
                    borderRadius: 999,
                    backgroundColor: "#04070D",
                    border: "1px solid rgba(148, 163, 184, 0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: 10,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      backgroundColor: "#1E293B",
                    }}
                  />
                </div>

                {/* Minimal Battery Pill */}
                <div
                  style={{
                    width: 30,
                    height: 14,
                    borderRadius: 4,
                    border: "2px solid rgba(148, 163, 184, 0.6)",
                    padding: 2,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: "80%",
                      height: "100%",
                      borderRadius: 2,
                      backgroundColor: COLORS.textMuted,
                    }}
                  />
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#EF4444" }} />
                <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#F59E0B" }} />
                <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#10B981" }} />
              </div>
            )}

            {/* App Top Nav */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 14,
                borderBottom: `2px solid ${COLORS.border}`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 30,
                  fontWeight: 700,
                  color: COLORS.text,
                }}
              >
                VibeApp
              </div>
              <div
                style={{
                  padding: "8px 16px",
                  borderRadius: 12,
                  backgroundColor: `${accent}24`,
                  fontFamily: FONT.mono,
                  fontSize: 24,
                  fontWeight: 700,
                  color: accent,
                }}
              >
                {isFixed ? "MENU" : "Pricing Docs"}
              </div>
            </div>

            {/* Hero Block inside frame */}
            <div
              style={{
                padding: "20px",
                borderRadius: 20,
                backgroundColor: COLORS.surfaceElevated,
                border: `2px solid ${COLORS.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.text,
                }}
              >
                Ship Faster
              </div>
              <div
                style={{
                  width: "78%",
                  height: 14,
                  borderRadius: 8,
                  backgroundColor: "rgba(148, 163, 184, 0.25)",
                }}
              />

              {/* CTA button — pokes outside the right phone edge before fixed */}
              <div
                style={{
                  marginTop: 8,
                  width: isFixed ? "100%" : isPhonePhase ? 465 : 280,
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: isFixed ? COLORS.emerald : isPhonePhase ? COLORS.coral : COLORS.sky,
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#04120C",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  boxShadow:
                    isPhonePhase && !isFixed ? "0 0 0 4px rgba(244, 63, 94, 0.35)" : "none",
                }}
              >
                {isFixed ? "Get Started" : "Get Started Now →"}
              </div>
            </div>

            {/* Two Grid Cards (side-by-side overflow vs clean vertical stack) */}
            <div
              style={{
                display: "flex",
                flexDirection: isFixed ? "column" : "row",
                gap: 14,
              }}
            >
              <div
                style={{
                  flex: 1,
                  minWidth: isFixed ? "100%" : 250,
                  padding: "18px 20px",
                  borderRadius: 18,
                  backgroundColor: COLORS.surfaceElevated,
                  border: `2px solid ${isFixed ? COLORS.emerald : COLORS.border}`,
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 600,
                  color: COLORS.text,
                  whiteSpace: "nowrap",
                }}
              >
                Feature A
              </div>
              <div
                style={{
                  flex: 1,
                  minWidth: isFixed ? "100%" : 250,
                  padding: "18px 20px",
                  borderRadius: 18,
                  backgroundColor: COLORS.surfaceElevated,
                  border: `2px solid ${isFixed ? COLORS.emerald : COLORS.border}`,
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 600,
                  color: COLORS.text,
                  whiteSpace: "nowrap",
                }}
              >
                Feature B
              </div>
            </div>
          </div>

          {/* Minimal Bottom Phone Home Indicator */}
          {isPhonePhase && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                paddingTop: 10,
                opacity: phoneChromeOpacity,
              }}
            >
              <div
                style={{
                  width: 124,
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: "rgba(148, 163, 184, 0.5)",
                }}
              />
            </div>
          )}

          {/* Overflow Alert Badge */}
          {isPhonePhase && !isFixed && (
            <div
              style={{
                position: "absolute",
                right: -136,
                top: 252,
                padding: "12px 22px",
                borderRadius: 16,
                backgroundColor: COLORS.coral,
                color: "#FFFFFF",
                fontFamily: FONT.mono,
                fontSize: 26,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 10,
                transform: `scale(${overflowBadgePop})`,
                boxShadow: "0 12px 30px rgba(244, 63, 94, 0.45)",
              }}
            >
              <AlertCircle size={26} />
              <span>CLIPPED!</span>
            </div>
          )}
        </div>

        {/* Fixed Checklist Row */}
        {isFixed && (
          <div
            style={{
              width: 840,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 14,
            }}
          >
            {MOBILE_CHECKS.map((chk) => {
              const shown = frame >= chk.frame;
              const p = spring({
                frame: Math.max(0, frame - chk.frame),
                fps,
                config: { damping: 14, stiffness: 200 },
              });
              return (
                <div
                  key={chk.label}
                  style={{
                    padding: "14px 22px",
                    borderRadius: 16,
                    backgroundColor: `${COLORS.emerald}1C`,
                    border: `2px solid ${COLORS.emerald}88`,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: FONT.sans,
                    fontSize: 28,
                    fontWeight: 600,
                    color: COLORS.text,
                    opacity: shown ? p : 0,
                    transform: `scale(${shown ? interpolate(p, [0, 1], [0.88, 1]) : 0.88})`,
                  }}
                >
                  <CheckCircle2 size={28} color={COLORS.emerald} />
                  <span>{chk.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomPill color={accent} appearFrame={20}>
        <Smartphone size={28} color={accent} />
        <span>
          {isFixed
            ? "Zero scroll, clean mobile fit"
            : isPhonePhase
              ? "Broken on 390px phone screens"
              : "Test on a real phone width"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
