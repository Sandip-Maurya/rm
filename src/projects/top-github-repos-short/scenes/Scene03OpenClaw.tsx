import React from "react";
import { CheckCheck, Sparkles, Terminal } from "lucide-react";
import { SiTelegram, SiWhatsapp } from "react-icons/si";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RepoHeader } from "../components/RepoHeader";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

export const Scene03OpenClaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tgCardSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
  });

  const tgUserBubble = spring({
    frame: frame - 74,
    fps,
    config: { damping: 13, mass: 0.55, stiffness: 150 },
  });

  const tgReplyBubble = spring({
    frame: frame - 120,
    fps,
    config: { damping: 14, mass: 0.58, stiffness: 140 },
  });

  const waCardSpring = spring({
    frame: frame - 145,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
  });

  const waUserBubble = spring({
    frame: frame - 178,
    fps,
    config: { damping: 13, mass: 0.55, stiffness: 150 },
  });

  const waSkillReply = spring({
    frame: frame - 220,
    fps,
    config: { damping: 12, mass: 0.55, stiffness: 155 },
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: SAFE_ZONE.top,
        paddingBottom: SAFE_ZONE.bottom,
        paddingLeft: SAFE_ZONE.left,
        paddingRight: SAFE_ZONE.right,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <VerticalBackdrop accentColor={THEME.emerald} />

      <RepoHeader
        badge="02 • AUTONOMOUS GATEWAY"
        title="OpenClaw"
        repo="openclaw/openclaw"
        starsTarget={210}
        starsSuffix="k+"
        accentColor={THEME.emerald}
        icon={
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SiTelegram size={54} color="#26A5E4" />
            <SiWhatsapp size={52} color="#25D366" />
          </div>
        }
      />

      {/* 1. Telegram Chat UI */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          borderRadius: 24,
          backgroundColor: "#0E1621",
          border: "2.5px solid #26A5E4",
          overflow: "hidden",
          boxShadow: "0 20px 52px rgba(0, 0, 0, 0.55)",
          opacity: tgCardSpring,
          translate: `0px ${interpolate(tgCardSpring, [0, 1], [22, 0])}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 22px",
            backgroundColor: "#17212B",
            borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <SiTelegram size={38} color="#26A5E4" />
            <div>
              <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#FFFFFF" }}>
                Telegram • OpenClaw
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 20, color: "#38BDF8" }}>
                online • home-pc shell
              </div>
            </div>
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 20,
              fontWeight: 800,
              color: "#7DD3FC",
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(38, 165, 228, 0.18)",
            }}
          >
            SHELL
          </span>
        </div>

        <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              alignSelf: "flex-end",
              padding: "14px 20px",
              borderRadius: "20px 20px 4px 20px",
              backgroundColor: "#2B5278",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontSize: 28,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity: tgUserBubble,
              scale: `${interpolate(tgUserBubble, [0, 1], [0.9, 1])}`,
            }}
          >
            <span>Fix auth bug & run tests</span>
            <CheckCheck size={22} color="#60A5FA" />
          </div>

          <div
            style={{
              alignSelf: "flex-start",
              padding: "14px 20px",
              borderRadius: "20px 20px 20px 4px",
              backgroundColor: "#182533",
              border: `1.5px solid ${THEME.emerald}88`,
              color: "#6EE7B7",
              fontFamily: FONT.mono,
              fontSize: 24,
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              opacity: tgReplyBubble,
            }}
          >
            <Terminal size={24} color={THEME.emerald} />
            pytest 12/12 passed • pushed ✓
          </div>
        </div>
      </div>

      {/* 2. WhatsApp Chat UI */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          borderRadius: 24,
          backgroundColor: "#0B141A",
          border: "2.5px solid #25D366",
          overflow: "hidden",
          boxShadow: "0 20px 52px rgba(0, 0, 0, 0.55)",
          opacity: waCardSpring,
          translate: `0px ${interpolate(waCardSpring, [0, 1], [22, 0])}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 22px",
            backgroundColor: "#1F2C34",
            borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <SiWhatsapp size={38} color="#25D366" />
            <div>
              <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#FFFFFF" }}>
                WhatsApp • PC Agent
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 20, color: "#86EFAC" }}>
                end-to-end synced
              </div>
            </div>
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 20,
              fontWeight: 800,
              color: "#E9D5FF",
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(168, 85, 247, 0.24)",
              border: `1px solid ${THEME.violet}`,
            }}
          >
            AUTO-SKILL
          </span>
        </div>

        <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              alignSelf: "flex-end",
              padding: "14px 20px",
              borderRadius: "20px 20px 4px 20px",
              backgroundColor: "#005C4B",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontSize: 28,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity: waUserBubble,
              scale: `${interpolate(waUserBubble, [0, 1], [0.9, 1])}`,
            }}
          >
            <span>Deploy Stripe webhook skill</span>
            <CheckCheck size={22} color="#53BDEB" />
          </div>

          <div
            style={{
              alignSelf: "flex-start",
              padding: "16px 20px",
              borderRadius: "20px 20px 20px 4px",
              backgroundColor: "rgba(168, 85, 247, 0.2)",
              border: `2px solid ${THEME.violet}`,
              color: "#F3E8FF",
              fontFamily: FONT.sans,
              fontSize: 27,
              fontWeight: 900,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              opacity: waSkillReply,
              scale: `${interpolate(waSkillReply, [0, 1], [0.9, 1])}`,
              boxShadow: `0 0 28px ${THEME.violet}33`,
            }}
          >
            <Sparkles size={26} color={THEME.gold} />
            <span>Wrote new skill: stripe_hook.md ✓</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
