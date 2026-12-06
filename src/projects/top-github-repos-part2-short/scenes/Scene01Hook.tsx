import React from "react";
import { Bot, GitBranch, Globe, Layers, Network } from "lucide-react";
import { SiGithub } from "react-icons/si";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import fastmcpIcon from "../content/assets/04-fastmcp/favicon-dark.svg";
import tldrawIcon from "../content/assets/03-tldraw/icon.svg";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME, TYPE_SCALE } from "../constants";

const PART2_ITEMS = [
  {
    num: "01",
    name: "GitDiagram",
    tag: "Repo → Map",
    color: THEME.violet,
    delay: 64,
    icon: <GitBranch size={40} color={THEME.violet} />,
  },
  {
    num: "02",
    name: "Crawl4AI",
    tag: "Web → MD",
    color: THEME.emerald,
    delay: 75,
    icon: <Globe size={40} color={THEME.emerald} />,
  },
  {
    num: "03",
    name: "FastMCP",
    tag: "Py → Tools",
    color: THEME.cyan,
    delay: 86,
    icon: (
      <Img
        src={fastmcpIcon}
        style={{ width: 40, height: 40, borderRadius: 8, objectFit: "contain" }}
      />
    ),
  },
  {
    num: "04",
    name: "tldraw",
    tag: "Canvas SDK",
    color: THEME.amber,
    delay: 97,
    icon: (
      <Img
        src={tldrawIcon}
        style={{ width: 40, height: 40, borderRadius: 8, objectFit: "contain" }}
      />
    ),
  },
  {
    num: "05",
    name: "Marimo",
    tag: "Reactive .py",
    color: THEME.coral,
    delay: 108,
    icon: <Layers size={40} color={THEME.coral} />,
  },
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.58, stiffness: 140 },
  });

  // Spoken cue: "Wait!" at frame 38-44, "five more GitHub gems!" at frame 57
  const waitSpring = spring({
    frame: frame - 36,
    fps,
    config: { damping: 12, mass: 0.52, stiffness: 165 },
  });

  const part1Fade = interpolate(frame, [30, 44], [1, 0.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgePulse = 1 + 0.03 * Math.sin((frame / fps) * Math.PI * 3.2);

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
          gap: 18,
          textAlign: "center",
          opacity: headerSpring,
          translate: `0px ${interpolate(headerSpring, [0, 1], [-18, 0])}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(250, 204, 21, 0.18)",
            border: `2.5px solid ${THEME.gold}99`,
            fontFamily: FONT.mono,
            fontSize: TYPE_SCALE.sceneBadge,
            fontWeight: 900,
            color: THEME.gold,
            letterSpacing: "0.06em",
            scale: `${badgePulse}`,
          }}
        >
          <SiGithub size={30} color={THEME.gold} />
          GITHUB GEMS • PART 2
        </div>

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 84,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
          }}
        >
          Loved <span style={{ color: THEME.cyan }}>Part 1?</span>
        </div>

        {/* Part 1 quick callback strip */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
            opacity: part1Fade,
          }}
        >
          {["REA", "OpenClaw", "Remotion", "Browser Use", "MarkItDown"].map((r) => (
            <span
              key={r}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: THEME.surface,
                border: `1.5px solid ${THEME.borderBright}`,
                fontFamily: FONT.mono,
                fontSize: TYPE_SCALE.microBadge,
                fontWeight: 700,
                color: THEME.textSecondary,
              }}
            >
              ✓ {r}
            </span>
          ))}
        </div>

        {/* Larger Bot Box slightly lower to balance vertical rhythm */}
        <div
          style={{
            marginTop: 14,
            width: "100%",
            padding: "22px 32px",
            borderRadius: 24,
            backgroundColor: "rgba(244, 63, 94, 0.22)",
            border: `3px solid ${THEME.coral}`,
            fontFamily: FONT.sans,
            fontSize: 48,
            fontWeight: 900,
            color: "#FDA4AF",
            opacity: waitSpring,
            scale: `${interpolate(waitSpring, [0, 1], [0.84, 1])}`,
            boxShadow: `0 0 46px ${THEME.coral}44`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <Bot size={48} color="#FDA4AF" />
          WAIT — 5 MORE GEMS!
        </div>
      </div>

      {/* 5 Bold Part 2 Repo Cards */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {PART2_ITEMS.map((item) => {
          const s = spring({
            frame: frame - item.delay,
            fps,
            config: { damping: 14, mass: 0.55, stiffness: 155 },
          });
          return (
            <div
              key={item.num}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "24px 26px",
                borderRadius: 22,
                backgroundColor: THEME.surface,
                border: `2.5px solid ${item.color}99`,
                boxShadow: "0 14px 34px rgba(0, 0, 0, 0.45)",
                opacity: s,
                translate: `${interpolate(s, [0, 1], [34, 0])}px 0px`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 34,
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
                    fontSize: 42,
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
                  fontSize: 27,
                  fontWeight: 900,
                  color: item.color,
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: `${item.color}22`,
                  border: `1.5px solid ${item.color}66`,
                }}
              >
                {item.tag}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Continuity Tag */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "14px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(56, 189, 248, 0.16)",
          border: `2px solid ${THEME.cyan}88`,
          fontFamily: FONT.mono,
          fontSize: 28,
          fontWeight: 800,
          color: THEME.cyan,
        }}
      >
        <Network size={28} color={THEME.cyan} />
        ALL OPEN-SOURCE • 2026
      </div>
    </AbsoluteFill>
  );
};
