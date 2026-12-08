import React from "react";
import { Database, Layers, MessageSquare, ShieldCheck } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FocusBorder } from "../components/FocusBorder";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";
import type { FocusRect } from "../types";
import { lerpRect } from "../utils";

const PILLARS = [
  {
    key: "db",
    label: "Separate Databases",
    color: COLORS.sky,
    appear: 8,
    y: 410,
    icon: <Database size={44} color={COLORS.sky} />,
  },
  {
    key: "queue",
    label: "Async Queues",
    color: COLORS.violet,
    appear: 63,
    y: 604,
    icon: <Layers size={44} color={COLORS.violet} />,
  },
  {
    key: "contained",
    label: "Contained Failures",
    color: COLORS.emerald,
    appear: 112,
    y: 798,
    icon: <ShieldCheck size={44} color={COLORS.emerald} />,
  },
] as const;

const CARD_X = SAFE_ZONE.centerX - 420;
const CARD_W = 840;
const CARD_H = 152;

const PILLAR_RECTS: FocusRect[] = PILLARS.map((p) => ({
  x: CARD_X - 12,
  y: p.y - 12,
  w: CARD_W + 24,
  h: CARD_H + 24,
  color: p.color,
}));

const CTA_RECT: FocusRect = {
  x: CARD_X - 12,
  y: 1008,
  w: CARD_W + 24,
  h: 288,
  color: COLORS.emerald,
};

export const Scene06SummaryCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaAppear = 180;
  const ctaSpring = spring({
    frame: Math.max(0, frame - ctaAppear),
    fps,
    config: { damping: 14, mass: 0.55, stiffness: 135 },
  });

  const commentPop = spring({
    frame: Math.max(0, frame - 262),
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 165 },
  });

  let focusRect: FocusRect | null = PILLAR_RECTS[0] ?? null;
  let focusOpacity = 0;

  if (frame >= 8 && frame < 63) {
    focusRect = PILLAR_RECTS[0] ?? null;
    focusOpacity = interpolate(frame, [8, 18], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 63 && frame < 112) {
    const t = interpolate(frame, [63, 79], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(PILLAR_RECTS[0]!, PILLAR_RECTS[1]!, t);
    focusOpacity = 1;
  } else if (frame >= 112 && frame < 190) {
    const t = interpolate(frame, [112, 128], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(PILLAR_RECTS[1]!, PILLAR_RECTS[2]!, t);
    focusOpacity = 1;
  } else if (frame >= 190) {
    const t = interpolate(frame, [190, 212], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(PILLAR_RECTS[2]!, CTA_RECT, t);
    focusOpacity = 1;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={COLORS.emerald} />

      <SceneHeader
        badge="06 • TAKEAWAY"
        headline="Design With Boundaries"
        accentColor={COLORS.emerald}
      />

      {PILLARS.map((item) => {
        if (frame < item.appear) {
          return null;
        }
        const enter = spring({
          frame: frame - item.appear,
          fps,
          config: { damping: 14, mass: 0.55, stiffness: 135 },
        });
        return (
          <div
            key={item.key}
            style={{
              position: "absolute",
              left: CARD_X,
              top: item.y,
              width: CARD_W,
              height: CARD_H,
              borderRadius: 24,
              backgroundColor: COLORS.surfaceElevated,
              border: `2.5px solid ${item.color}88`,
              boxShadow: `0 16px 36px rgba(0,0,0,0.42), 0 0 24px ${item.color}22`,
              padding: "0 34px",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              gap: 22,
              opacity: enter,
              transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: 20,
                backgroundColor: `${item.color}1C`,
                border: `2px solid ${item.color}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {item.icon}
            </div>
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 42,
                fontWeight: 600,
                color: COLORS.text,
                letterSpacing: "-0.01em",
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}

      {/* Clean CTA Card */}
      {frame >= ctaAppear && (
        <div
          style={{
            position: "absolute",
            left: CARD_X,
            top: 1020,
            width: CARD_W,
            height: 264,
            borderRadius: 28,
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            border: `2.5px solid ${COLORS.emerald}`,
            boxShadow: "0 20px 44px rgba(16, 185, 129, 0.2)",
            padding: "28px 32px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            opacity: ctaSpring,
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [20, 0])}px)`,
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 48,
              fontWeight: 700,
              color: COLORS.text,
              textAlign: "center",
              letterSpacing: "-0.015em",
            }}
          >
            Which System Next?
          </div>

          <div
            style={{
              padding: "14px 36px",
              borderRadius: 999,
              backgroundColor: COLORS.emerald,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              fontFamily: FONT.sans,
              fontSize: 34,
              fontWeight: 700,
              color: "#052E16",
              transform: `scale(${interpolate(commentPop, [0, 1], [0.92, 1.04])})`,
            }}
          >
            <MessageSquare size={32} color="#052E16" />
            Comment Below!
          </div>
        </div>
      )}

      <FocusBorder rect={focusRect} opacity={focusOpacity} />
    </AbsoluteFill>
  );
};
