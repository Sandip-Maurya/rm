import React from "react";
import { ArrowDown, GitBranch, Globe, Layers } from "lucide-react";
import { SiGithub } from "react-icons/si";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME, TYPE_SCALE } from "../constants";
import tldrawIcon from "../content/assets/03-tldraw/icon.svg";
import fastmcpIcon from "../content/assets/04-fastmcp/favicon-dark.svg";

const RECAP_LIST = [
  {
    num: "01",
    repo: "ahmedkhaleel2004/gitdiagram",
    shortRepo: "gitdiagram",
    role: "Repo → Map",
    color: THEME.violet,
    icon: <GitBranch size={40} color={THEME.violet} />,
  },
  {
    num: "02",
    repo: "unclecode/crawl4ai",
    shortRepo: "crawl4ai",
    role: "Web → MD",
    color: THEME.emerald,
    icon: <Globe size={40} color={THEME.emerald} />,
  },
  {
    num: "03",
    repo: "PrefectHQ/fastmcp",
    shortRepo: "fastmcp",
    role: "Py → Tools",
    color: THEME.cyan,
    icon: (
      <Img
        src={fastmcpIcon}
        style={{ width: 40, height: 40, borderRadius: 8, objectFit: "contain" }}
      />
    ),
  },
  {
    num: "04",
    repo: "tldraw/tldraw",
    shortRepo: "tldraw",
    role: "Canvas SDK",
    color: THEME.amber,
    icon: (
      <Img
        src={tldrawIcon}
        style={{ width: 40, height: 40, borderRadius: 8, objectFit: "contain" }}
      />
    ),
  },
  {
    num: "05",
    repo: "marimo-team/marimo",
    shortRepo: "marimo",
    role: "Reactive .py",
    color: THEME.coral,
    icon: <Layers size={40} color={THEME.coral} />,
  },
];

export const Scene07Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bounceY = Math.sin((frame / fps) * Math.PI * 3.4) * 7;
  const ctaSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 140 },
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
      <VerticalBackdrop accentColor={THEME.gold} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(250, 204, 21, 0.18)",
            border: `2.5px solid ${THEME.gold}99`,
            fontFamily: FONT.mono,
            fontSize: TYPE_SCALE.sceneBadge,
            fontWeight: 900,
            color: THEME.gold,
            letterSpacing: "0.06em",
          }}
        >
          <SiGithub size={28} color={THEME.gold} />
          PART 2 RECAP
        </div>

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 80,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.03,
            letterSpacing: "-0.03em",
          }}
        >
          Which One Are You{" "}
          <span style={{ color: THEME.cyan }}>Trying First?</span>
        </div>
      </div>

      {/* 5 Bold Recap Cards */}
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
        {RECAP_LIST.map((item, idx) => {
          const s = spring({
            frame: frame - idx * 4,
            fps,
            config: { damping: 15, mass: 0.58, stiffness: 145 },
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
                translate: `0px ${interpolate(s, [0, 1], [14, 0])}px`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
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
                    fontFamily: FONT.mono,
                    fontSize: 34,
                    fontWeight: 900,
                    color: THEME.text,
                  }}
                >
                  {item.repo}
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 800,
                  color: item.color,
                  flexShrink: 0,
                }}
              >
                {item.role}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "22px 28px",
          borderRadius: 24,
          backgroundColor: "rgba(56, 189, 248, 0.18)",
          border: `2.5px solid ${THEME.cyan}99`,
          textAlign: "center",
          opacity: ctaSpring,
          translate: `0px ${interpolate(ctaSpring, [0, 1], [18, 0])}px`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 42,
            fontWeight: 900,
            color: THEME.text,
          }}
        >
          Comment 1–5 &amp; Subscribe!
        </div>
        <div style={{ translate: `0px ${bounceY}px` }}>
          <ArrowDown size={38} color={THEME.gold} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
