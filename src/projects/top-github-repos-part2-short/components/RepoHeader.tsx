import React from "react";
import { SiGithub } from "react-icons/si";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, THEME, TYPE_SCALE } from "../constants";

type RepoHeaderProps = {
  readonly badge: string;
  readonly title: string;
  readonly repo: string;
  readonly starsTarget: number;
  readonly starsDecimals?: number;
  readonly starsSuffix?: string;
  readonly accentColor: string;
  readonly icon?: React.ReactNode;
  readonly extraTag?: string;
  readonly delay?: number;
};

export const RepoHeader: React.FC<RepoHeaderProps> = ({
  badge,
  title,
  repo,
  starsTarget,
  starsDecimals = 1,
  starsSuffix = "k",
  accentColor,
  icon,
  extraTag,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.58, stiffness: 135 },
  });

  const countProgress = interpolate(frame - delay, [4, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const animatedStars = (starsTarget * countProgress).toFixed(starsDecimals);

  return (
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
        opacity: s,
        translate: `0px ${interpolate(s, [0, 1], [-18, 0])}px`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 28px",
          borderRadius: 999,
          backgroundColor: `${accentColor}24`,
          border: `2px solid ${accentColor}99`,
          fontFamily: FONT.mono,
          fontSize: TYPE_SCALE.sceneBadge,
          fontWeight: 900,
          color: accentColor,
          letterSpacing: "0.06em",
        }}
      >
        {badge}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {icon}
        <span
          style={{
            fontFamily: FONT.sans,
            fontSize: TYPE_SCALE.heroTitle,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 12,
          padding: "10px 22px",
          borderRadius: 18,
          backgroundColor: THEME.surface,
          border: `2px solid ${THEME.borderBright}`,
        }}
      >
        <SiGithub size={30} color={THEME.text} />
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: TYPE_SCALE.repoHandle,
            fontWeight: 800,
            color: THEME.textSecondary,
          }}
        >
          {repo}
        </span>
        <span
          style={{
            padding: "5px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(250, 204, 21, 0.18)",
            border: `1.5px solid ${THEME.gold}99`,
            fontFamily: FONT.mono,
            fontSize: TYPE_SCALE.starsBadge,
            fontWeight: 900,
            color: THEME.gold,
          }}
        >
          ★ {animatedStars}
          {starsSuffix}
        </span>
        {extraTag && (
          <span
            style={{
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: `${accentColor}22`,
              border: `1.5px solid ${accentColor}88`,
              fontFamily: FONT.mono,
              fontSize: TYPE_SCALE.microBadge,
              fontWeight: 900,
              color: accentColor,
            }}
          >
            {extraTag}
          </span>
        )}
      </div>
    </div>
  );
};
