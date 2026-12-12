import React from "react";
import { AlertTriangle, CheckSquare, Rocket } from "lucide-react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

const CHECK_ITEMS = [
  { num: "1", label: "Mobile 390px Layout", tag: "POLISH", color: COLORS.sky, frame: 112 },
  { num: "2", label: "404 & Error Page", tag: "HYGIENE", color: COLORS.indigo, frame: 126 },
  { num: "3", label: "Domain, Favicon & OG", tag: "POLISH", color: COLORS.sky, frame: 140 },
  { num: "4", label: "Analytics & Legal", tag: "LEGAL", color: COLORS.violet, frame: 154 },
  { num: "5", label: "Env Secrets Audit", tag: "WARNING", color: COLORS.amber, frame: 168 },
] as const;

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isHoldUp = frame >= 72;
  const showChecklist = frame >= 108;

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const stampScale = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: { damping: 11, stiffness: 220 },
  });

  const checklistSlide = interpolate(frame, [108, 126], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={isHoldUp ? COLORS.amber : COLORS.sky} />

      <SceneHeader
        badge={isHoldUp ? "HOLD UP • PRE-LAUNCH" : "VIBE-CODED SITE?"}
        headline={isHoldUp ? "5 Checks Before Publish" : "Launching Tonight?"}
        accentColor={isHoldUp ? COLORS.amber : COLORS.sky}
      />

      <div
        style={{
          position: "absolute",
          top: 360,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 2,
        }}
      >
        {/* Launch Deploy Card */}
        <div
          style={{
            width: 840,
            padding: "34px 38px",
            borderRadius: 28,
            backgroundColor: COLORS.surface,
            border: `2px solid ${isHoldUp ? COLORS.amber : COLORS.border}`,
            boxShadow: isHoldUp
              ? `0 20px 60px rgba(245, 158, 11, 0.18)`
              : "0 20px 50px rgba(0, 0, 0, 0.45)",
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.92, 1])})`,
            opacity: cardEnter,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                backgroundColor: isHoldUp ? `${COLORS.amber}22` : `${COLORS.sky}22`,
                border: `2px solid ${isHoldUp ? COLORS.amber : COLORS.sky}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isHoldUp ? (
                <AlertTriangle size={38} color={COLORS.amber} />
              ) : (
                <Rocket size={38} color={COLORS.sky} />
              )}
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.textMuted,
                }}
              >
                production-build
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.text,
                  marginTop: 4,
                }}
              >
                my-vibe-site.app
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "16px 32px",
              borderRadius: 16,
              backgroundColor: isHoldUp ? "rgba(245, 158, 11, 0.18)" : COLORS.emerald,
              border: isHoldUp ? `2px solid ${COLORS.amber}` : "none",
              fontFamily: FONT.sans,
              fontSize: 30,
              fontWeight: 700,
              color: isHoldUp ? COLORS.amber : "#04120C",
              transform: isHoldUp ? `scale(${interpolate(stampScale, [0, 1], [1.25, 1])})` : "none",
            }}
          >
            {isHoldUp ? "WAIT!" : "PUBLISH"}
          </div>
        </div>

        {/* 5-Check Preview Stack */}
        {showChecklist && (
          <div
            style={{
              width: 840,
              display: "flex",
              flexDirection: "column",
              gap: 18,
              opacity: checklistSlide,
              transform: `translateY(${interpolate(checklistSlide, [0, 1], [18, 0])}px)`,
            }}
          >
            {CHECK_ITEMS.map((item) => {
              const p = spring({
                frame: Math.max(0, frame - item.frame),
                fps,
                config: { damping: 15, stiffness: 190 },
              });
              const visible = frame >= item.frame;
              return (
                <div
                  key={item.num}
                  style={{
                    padding: "22px 28px",
                    borderRadius: 22,
                    backgroundColor: COLORS.surfaceElevated,
                    border: `2px solid ${COLORS.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: visible ? p : 0,
                    transform: `translateX(${visible ? interpolate(p, [0, 1], [-24, 0]) : -24}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        backgroundColor: `${item.color}22`,
                        border: `2px solid ${item.color}77`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT.mono,
                        fontSize: 28,
                        fontWeight: 700,
                        color: item.color,
                      }}
                    >
                      {item.num}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT.sans,
                        fontSize: 34,
                        fontWeight: 600,
                        color: COLORS.text,
                      }}
                    >
                      {item.label}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "8px 18px",
                      borderRadius: 999,
                      backgroundColor: `${item.color}1E`,
                      border: `2px solid ${item.color}66`,
                      fontFamily: FONT.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: item.color,
                    }}
                  >
                    {item.tag}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <BottomPill color={isHoldUp ? COLORS.amber : COLORS.sky} appearFrame={24}>
        <CheckSquare size={30} color={isHoldUp ? COLORS.amber : COLORS.sky} />
        <span>{isHoldUp ? "Run these 5 checks first" : "Part 1 of 2 • Every Site"}</span>
      </BottomPill>
    </AbsoluteFill>
  );
};
