import React from "react";
import { Heart, MessageSquare, Play, Share2 } from "lucide-react";
import { SiGithub, SiReact } from "react-icons/si";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RemotionPlayIcon } from "../components/BrandIcons";
import { RepoHeader } from "../components/RepoHeader";
import { TerminalSnippetCard } from "../components/TerminalSnippetCard";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { REPO_SNIPPETS } from "../content/snippets";

export const Scene04Remotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeLines = frame < 168 ? [1, 2, 4, 5] : [3];

  const phoneSpring = spring({
    frame: frame - 140,
    fps,
    config: { damping: 13, mass: 0.56, stiffness: 145 },
  });

  const liveFrame = Math.round(
    interpolate(frame, [0, 358], [861, 1219], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const progressPct = interpolate(frame, [0, 358], [46, 62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const discSpin = (frame * 4) % 360;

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
      <VerticalBackdrop accentColor={THEME.cyan} />

      <RepoHeader
        badge="03 • REACT TO MP4 VIDEO"
        title="Remotion"
        repo="remotion-dev/remotion"
        starsTarget={77}
        starsSuffix="k"
        accentColor={THEME.cyan}
        icon={<RemotionPlayIcon size={58} />}
      />

      {/* Compact React JSX Strip */}
      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <TerminalSnippetCard
          snippet={REPO_SNIPPETS.remotion}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={24}
        />
      </div>

      {/* Option A: Real YouTube Shorts Phone Player Inception */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          opacity: phoneSpring,
          scale: `${interpolate(phoneSpring, [0, 1], [0.88, 1])}`,
        }}
      >
        {/* Left: Mini 9:16 Phone Mockup */}
        <div
          style={{
            position: "relative",
            width: 390,
            height: 620,
            borderRadius: 38,
            backgroundColor: "#050811",
            border: `4px solid ${THEME.cyan}`,
            boxShadow: `0 24px 64px rgba(56, 189, 248, 0.3)`,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "18px 18px 14px",
          }}
        >
          {/* Phone Top Notch + Live Badge */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                borderRadius: 999,
                backgroundColor: "rgba(244, 63, 94, 0.24)",
                border: `1px solid ${THEME.coral}`,
                fontFamily: FONT.mono,
                fontSize: 16,
                fontWeight: 900,
                color: "#FDA4AF",
              }}
            >
              <Play size={14} fill="#FDA4AF" /> LIVE SHORT
            </span>
            <span style={{ fontFamily: FONT.mono, fontSize: 16, fontWeight: 800, color: THEME.cyan }}>
              F:{liveFrame}
            </span>
          </div>

          {/* Miniature Recursive Video Content Inside the Phone */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              paddingRight: 52,
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: "50%",
                backgroundColor: THEME.bgElevated,
                border: `2.5px solid ${THEME.gold}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SiGithub size={46} color={THEME.text} />
            </div>

            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 28,
                fontWeight: 900,
                color: THEME.text,
                textAlign: "center",
                lineHeight: 1.05,
              }}
            >
              5 UNFAIR <span style={{ color: THEME.cyan }}>REPOS</span>
            </div>

            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 7 }}>
              {[
                { label: "01 REA", color: THEME.coral },
                { label: "02 OpenClaw", color: THEME.emerald },
                { label: "03 Remotion", color: THEME.cyan },
                { label: "04 Browser Use", color: THEME.amber },
              ].map((row, idx) => (
                <div
                  key={row.label}
                  style={{
                    padding: "7px 12px",
                    borderRadius: 10,
                    backgroundColor: idx === 2 ? `${row.color}33` : "rgba(15, 23, 42, 0.9)",
                    border: `1.5px solid ${row.color}`,
                    fontFamily: FONT.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    color: THEME.text,
                  }}
                >
                  {row.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right-Side Shorts Action Icons */}
          <div
            style={{
              position: "absolute",
              right: 12,
              bottom: 72,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            {[
              { icon: <Heart size={24} color="#FFFFFF" fill="#F43F5E" />, label: "48K" },
              { icon: <MessageSquare size={24} color="#FFFFFF" />, label: "1.4K" },
              { icon: <Share2 size={24} color="#FFFFFF" />, label: "Share" },
            ].map((act) => (
              <div
                key={act.label}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}
              >
                {act.icon}
                <span style={{ fontFamily: FONT.sans, fontSize: 13, fontWeight: 700, color: "#E2E8F0" }}>
                  {act.label}
                </span>
              </div>
            ))}
            <div style={{ transform: `rotate(${discSpin}deg)` }}>
              <RemotionPlayIcon size={28} />
            </div>
          </div>

          {/* Bottom Caption + Red Shorts Scrubber */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontFamily: FONT.sans, fontSize: 16, fontWeight: 800, color: "#E2E8F0" }}>
              @code • Built in React & Remotion
            </div>
            <div
              style={{
                width: "100%",
                height: 5,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.2)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  height: "100%",
                  backgroundColor: "#EF4444",
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Side Callout Badges */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              padding: "20px 20px",
              borderRadius: 20,
              backgroundColor: "rgba(56, 189, 248, 0.16)",
              border: `2px solid ${THEME.cyan}`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <SiReact size={38} color="#38BDF8" />
            <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 900, color: THEME.text }}>
              React → MP4
            </div>
            <div style={{ fontFamily: FONT.mono, fontSize: 21, color: THEME.cyan }}>
              No timeline editor
            </div>
          </div>

          <div
            style={{
              padding: "20px 20px",
              borderRadius: 20,
              backgroundColor: "rgba(250, 204, 21, 0.14)",
              border: `2px solid ${THEME.gold}`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ fontFamily: FONT.mono, fontSize: 20, fontWeight: 900, color: THEME.gold }}>
              PLOT TWIST
            </div>
            <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: THEME.text, lineHeight: 1.15 }}>
              You’re watching Remotion code right now!
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
