import React from "react";
import { ArrowRight, CheckCircle2, Cpu, CreditCard, LockKeyhole } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

const SUMMARY_CHECKS = [
  { label: "Mobile 390px Layout", frame: 6 },
  { label: "Custom 404 Page", frame: 18 },
  { label: "Domain, Favicon & OG", frame: 30 },
  { label: "Analytics & Legal", frame: 42 },
  { label: "Env Secrets Audit", frame: 54 },
] as const;

const PART2_TOPICS = [
  { label: "Auth & RLS", icon: LockKeyhole, color: COLORS.amber, frame: 132 },
  { label: "AI Caps", icon: Cpu, color: COLORS.violet, frame: 162 },
  { label: "Payments", icon: CreditCard, color: COLORS.sky, frame: 192 },
] as const;

export const Scene07Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showPart2 = frame >= 104;
  const accent = showPart2 ? COLORS.sky : COLORS.emerald;

  const part2CardPop = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={accent} />

      <SceneHeader
        badge="5 / 5 • PART 1 DONE"
        headline="Ready to Ship"
        accentColor={COLORS.emerald}
      />

      <div
        style={{
          position: "absolute",
          top: 344,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 2,
        }}
      >
        {/* 5 Completed Checks Summary */}
        <div
          style={{
            width: 850,
            padding: "26px 32px",
            borderRadius: 28,
            backgroundColor: COLORS.surface,
            border: `2px solid ${COLORS.emerald}77`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {SUMMARY_CHECKS.map((item) => {
            const p = spring({
              frame: Math.max(0, frame - item.frame),
              fps,
              config: { damping: 15, stiffness: 210 },
            });
            return (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-18, 0])}px)`,
                }}
              >
                <CheckCircle2 size={32} color={COLORS.emerald} />
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 34,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Part 2 Teaser Card */}
        {showPart2 && (
          <div
            style={{
              width: 850,
              padding: "32px 34px",
              borderRadius: 28,
              backgroundColor: COLORS.surfaceElevated,
              border: `3px solid ${COLORS.sky}88`,
              boxShadow: "0 20px 60px rgba(56, 189, 248, 0.16)",
              opacity: part2CardPop,
              transform: `translateY(${interpolate(part2CardPop, [0, 1], [24, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                fontFamily: FONT.mono,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.sky,
                letterSpacing: "0.06em",
              }}
            >
              COMING IN PART 2
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 16,
              }}
            >
              {PART2_TOPICS.map((topic) => {
                const Icon = topic.icon;
                const shown = frame >= topic.frame;
                const p = spring({
                  frame: Math.max(0, frame - topic.frame),
                  fps,
                  config: { damping: 13, stiffness: 200 },
                });
                return (
                  <div
                    key={topic.label}
                    style={{
                      padding: "16px 26px",
                      borderRadius: 18,
                      backgroundColor: `${topic.color}20`,
                      border: `2px solid ${topic.color}88`,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontFamily: FONT.sans,
                      fontSize: 32,
                      fontWeight: 700,
                      color: COLORS.text,
                      opacity: shown ? p : 0,
                      transform: `scale(${shown ? interpolate(p, [0, 1], [0.88, 1]) : 0.88})`,
                    }}
                  >
                    <Icon size={30} color={topic.color} />
                    <span>{topic.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <BottomPill color={COLORS.sky} appearFrame={110}>
        <span>Follow for Part 2</span>
        <ArrowRight size={28} color={COLORS.sky} />
      </BottomPill>
    </AbsoluteFill>
  );
};
