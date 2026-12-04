import React from "react";
import { ScanLine } from "lucide-react";
import { FaFilePdf } from "react-icons/fa6";
import { SiGithub, SiTelegram } from "react-icons/si";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ChromeWheelIcon, RemotionPlayIcon } from "../components/BrandIcons";
import { TerminalSnippetCard } from "../components/TerminalSnippetCard";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { REPO_SNIPPETS } from "../content/snippets";

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
  });

  const waitSpring = spring({
    frame: frame - 74,
    fps,
    config: { damping: 12, mass: 0.52, stiffness: 160 },
  });

  const oldOpacity = interpolate(frame, [66, 84], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroReveal = spring({
    frame: frame - 78,
    fps,
    config: { damping: 13, mass: 0.58, stiffness: 145 },
  });

  const badgePulse = 1 + 0.03 * Math.sin((frame / fps) * Math.PI * 3.2);

  const items = [
    {
      num: "01",
      name: "REA",
      tag: "X-Ray Apps",
      color: THEME.coral,
      delay: 98,
      icon: <ScanLine size={40} color={THEME.coral} />,
    },
    {
      num: "02",
      name: "OpenClaw",
      tag: "Phone → PC",
      color: THEME.emerald,
      delay: 112,
      icon: <SiTelegram size={38} color="#26A5E4" />,
    },
    {
      num: "03",
      name: "Remotion",
      tag: "Code → MP4",
      color: THEME.cyan,
      delay: 126,
      icon: <RemotionPlayIcon size={40} />,
    },
    {
      num: "04",
      name: "Browser Use",
      tag: "Chrome Eyes",
      color: THEME.amber,
      delay: 140,
      icon: <ChromeWheelIcon size={40} />,
    },
    {
      num: "05",
      name: "MarkItDown",
      tag: "Docs → MD",
      color: THEME.violet,
      delay: 154,
      icon: <FaFilePdf size={38} color="#F43F5E" />,
    },
  ];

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
      <VerticalBackdrop accentColor={THEME.gold} />

      {/* Top Hook Header */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          textAlign: "center",
          opacity: headerSpring,
          translate: `0px ${interpolate(headerSpring, [0, 1], [-20, 0])}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(250, 204, 21, 0.16)",
            border: `2px solid ${THEME.gold}88`,
            fontFamily: FONT.mono,
            fontSize: 28,
            fontWeight: 800,
            color: THEME.gold,
            letterSpacing: "0.06em",
            scale: `${badgePulse}`,
          }}
        >
          <SiGithub size={28} color={THEME.gold} />
          TOP 5 GITHUB REPOS
        </div>

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 74,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
          }}
        >
          Still Using AI Just to{" "}
          <span style={{ color: THEME.cyan }}>Create Code?</span>
        </div>

        <div
          style={{
            padding: "12px 30px",
            borderRadius: 18,
            backgroundColor: "rgba(244, 63, 94, 0.18)",
            border: `2.5px solid ${THEME.coral}`,
            fontFamily: FONT.sans,
            fontSize: 36,
            fontWeight: 900,
            color: "#FDA4AF",
            opacity: waitSpring,
            scale: `${interpolate(waitSpring, [0, 1], [0.85, 1])}`,
            boxShadow: `0 0 36px ${THEME.coral}33`,
          }}
        >
          WAIT — 5 UNFAIR SUPERPOWERS
        </div>
      </div>

      {/* Middle Swap: Old Autocomplete -> Larger Glowing GitHub Hero */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          height: 280,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {oldOpacity > 0.02 && (
          <div style={{ position: "absolute", width: "100%", opacity: oldOpacity }}>
            <TerminalSnippetCard
              snippet={REPO_SNIPPETS.hookOld}
              enterDelay={6}
              activeLines={[3]}
              fontSize={27}
            />
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: heroReveal,
            scale: `${interpolate(heroReveal, [0, 1], [0.7, 1])}`,
          }}
        >
          <div
            style={{
              width: 236,
              height: 236,
              borderRadius: "50%",
              backgroundColor: THEME.bgElevated,
              border: `4px solid ${THEME.cyan}`,
              boxShadow: `0 0 72px ${THEME.cyan}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SiGithub size={142} color={THEME.text} />
          </div>
        </div>
      </div>

      {/* Larger 5 Icon-Backed Repo Cards */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {items.map((item) => {
          const s = spring({
            frame: frame - item.delay,
            fps,
            config: { damping: 14, mass: 0.55, stiffness: 150 },
          });
          return (
            <div
              key={item.num}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "22px 26px",
                borderRadius: 20,
                backgroundColor: THEME.surface,
                border: `2.5px solid ${item.color}88`,
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
                opacity: s,
                translate: `${interpolate(s, [0, 1], [32, 0])}px 0px`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 32,
                    fontWeight: 900,
                    color: item.color,
                  }}
                >
                  {item.num}
                </span>
                {item.icon}
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 40,
                    fontWeight: 900,
                    color: THEME.text,
                  }}
                >
                  {item.name}
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 800,
                  color: item.color,
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: `${item.color}1E`,
                }}
              >
                {item.tag}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
