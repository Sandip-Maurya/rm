import React from "react";
import { ArrowDown, ScanLine } from "lucide-react";
import { SiGithub, SiMarkdown, SiTelegram } from "react-icons/si";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ChromeWheelIcon, RemotionPlayIcon } from "../components/BrandIcons";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

const RECAP_LIST = [
  {
    num: "01",
    repo: "morluto/rea",
    role: "X-Ray",
    color: THEME.coral,
    icon: <ScanLine size={40} color={THEME.coral} />,
  },
  {
    num: "02",
    repo: "openclaw/openclaw",
    role: "Phone → PC",
    color: THEME.emerald,
    icon: <SiTelegram size={38} color="#26A5E4" />,
  },
  {
    num: "03",
    repo: "remotion-dev/remotion",
    role: "React → MP4",
    color: THEME.cyan,
    icon: <RemotionPlayIcon size={40} />,
  },
  {
    num: "04",
    repo: "browser-use",
    role: "Chrome",
    color: THEME.amber,
    icon: <ChromeWheelIcon size={40} />,
  },
  {
    num: "05",
    repo: "microsoft/markitdown",
    role: "Docs → MD",
    color: THEME.violet,
    icon: <SiMarkdown size={40} color="#C084FC" />,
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
          gap: 12,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(250, 204, 21, 0.16)",
            border: `2px solid ${THEME.gold}88`,
            fontFamily: FONT.mono,
            fontSize: 28,
            fontWeight: 800,
            color: THEME.gold,
            letterSpacing: "0.06em",
          }}
        >
          <SiGithub size={26} color={THEME.gold} />
          SAVE THIS LIST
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
          Which One Are You{" "}
          <span style={{ color: THEME.cyan }}>Cloning Tonight?</span>
        </div>
      </div>

      {/* Larger 5 Icon-Backed Repo Recap Boxes */}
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
                padding: "26px 26px",
                borderRadius: 22,
                backgroundColor: THEME.surface,
                border: `2.5px solid ${item.color}88`,
                boxShadow: "0 14px 34px rgba(0, 0, 0, 0.4)",
                opacity: s,
                translate: `0px ${interpolate(s, [0, 1], [14, 0])}px`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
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
                    fontFamily: FONT.mono,
                    fontSize: 32,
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
          padding: "24px 28px",
          borderRadius: 24,
          backgroundColor: "rgba(56, 189, 248, 0.16)",
          border: `2px solid ${THEME.cyan}88`,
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
            fontSize: 40,
            fontWeight: 900,
            color: THEME.text,
          }}
        >
          Comment 1–5 Below & Subscribe
        </div>
        <div style={{ translate: `0px ${bounceY}px` }}>
          <ArrowDown size={38} color={THEME.gold} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
