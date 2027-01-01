import React from "react";
import { Laptop, MessageCircle, Smartphone, Tablet } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import deviceRipple from "../content/assets/a06-device-ripple.jpg";
import { GlassCard, HeroPlate, PillBadge } from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

const MILESTONES = [
  {
    year: "2001",
    brand: "Motorola",
    sub: "Early Mobile",
    color: THEME.amber,
    text: THEME.amberText,
    Icon: Tablet,
    enter: 320,
  },
  {
    year: "2005",
    brand: "Apple Mac OS",
    sub: "Built Straight In",
    color: THEME.cyan,
    text: THEME.cyanText,
    Icon: Laptop,
    enter: 382,
  },
  {
    year: "2007",
    brand: "iPhone",
    sub: "Every Pocket",
    color: THEME.teal,
    text: "#99F6E4",
    Icon: Smartphone,
    enter: 496,
  },
  {
    year: "2008",
    brand: "Google Android",
    sub: "Global Scale",
    color: THEME.emerald,
    text: THEME.emeraldText,
    Icon: Smartphone,
    enter: 584,
  },
];

export const Scene06QuietRipple: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0-304f): Stranger's Palm Pilot forum post
  const beat1Opacity = interpolate(frame, [0, 14, 286, 312], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (306-930f): Rising milestone wave (2001 -> 2005 -> 2007 -> 2008) + Millions of pockets
  const beat2Opacity = interpolate(frame, [304, 326], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const closingBannerOp = interpolate(frame, [732, 756], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineProgress = interpolate(frame, [330, 620], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioA, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={deviceRipple}
        durationInFrames={SCENE_DURATIONS.quietRipple}
        startScale={1.03}
        endScale={1.09}
        panX={[-24, 24]}
        scrim="top"
        dim={0.14}
      />

      {/* Top Safe Header */}
      <div
        style={{
          position: "absolute",
          top: SAFE_16X9.top,
          left: SAFE_16X9.left,
          right: SAFE_16X9.right,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 3,
        }}
      >
        <PillBadge
          accentColor={THEME.cyan}
          textColor={THEME.cyanText}
          enterFrame={4}
          mono
        >
          2001 – 2008 · THE QUIET RIPPLE
        </PillBadge>
      </div>

      {/* Beat 1: Stranger's Palm Pilot discovery */}
      {beat1Opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 190,
            left: SAFE_16X9.left,
            right: SAFE_16X9.right,
            display: "flex",
            justifyContent: "center",
            zIndex: 2,
            opacity: beat1Opacity,
          }}
        >
          <GlassCard
            accentColor={THEME.amber}
            enterFrame={78}
            style={{
              maxWidth: 1360,
              padding: "36px 48px",
              border: `2px solid ${THEME.amber}88`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: FONT_MONO,
                fontSize: 28,
                fontWeight: 600,
                color: THEME.amberText,
                marginBottom: 18,
              }}
            >
              <MessageCircle size={32} color={THEME.amber} />
              ONLINE POST · EARLY STRANGER
            </div>
            <div
              style={{
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1.24,
                color: THEME.text,
              }}
            >
              “Wow, I’ve got an SQL database running on my{" "}
              <span style={{ color: THEME.cyanText }}>Palm Pilot.</span>”
            </div>
          </GlassCard>
        </div>
      )}

      {/* Beat 2: 4-Stage Milestone Wave across Upper Half (keeping 3D devices clear below) */}
      {beat2Opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 182,
            left: SAFE_16X9.left,
            right: SAFE_16X9.right,
            zIndex: 2,
            opacity: beat2Opacity,
          }}
        >
          {/* Glowing horizontal connector track */}
          <div
            style={{
              position: "relative",
              height: 6,
              margin: "0 90px 28px",
              backgroundColor: "rgba(148, 163, 184, 0.22)",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${lineProgress}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${THEME.amber}, ${THEME.cyan}, ${THEME.emerald})`,
                borderRadius: 999,
              }}
            />
          </div>

          {/* 4 Large Readable Year Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 28,
            }}
          >
            {MILESTONES.map((item) => {
              const prog = spring({
                frame: frame - item.enter,
                fps,
                config: { damping: 16, stiffness: 150 },
              });
              const op = interpolate(frame, [item.enter, item.enter + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const Icon = item.Icon;
              return (
                <div
                  key={item.year}
                  style={{
                    backgroundColor: THEME.cardBg,
                    border: `2px solid ${item.color}88`,
                    borderRadius: 20,
                    padding: "26px 28px",
                    boxShadow: "0 20px 44px rgba(0,0,0,0.52)",
                    opacity: op,
                    scale: `${interpolate(prog, [0, 1], [0.9, 1])}`,
                    translate: `0px ${interpolate(prog, [0, 1], [24, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 42,
                        fontWeight: 700,
                        color: item.text,
                      }}
                    >
                      {item.year}
                    </span>
                    <Icon size={36} color={item.color} strokeWidth={2.2} />
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontSize: 38,
                      fontWeight: 600,
                      color: THEME.text,
                      lineHeight: 1.15,
                    }}
                  >
                    {item.brand}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 28,
                      fontWeight: 500,
                      color: THEME.textMuted,
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Closing Ripple Banner */}
          <div
            style={{
              marginTop: 34,
              display: "flex",
              justifyContent: "center",
              opacity: closingBannerOp,
            }}
          >
            <div
              style={{
                padding: "18px 40px",
                borderRadius: 999,
                backgroundColor: "rgba(15, 23, 42, 0.94)",
                border: `2px solid ${THEME.amber}88`,
                fontSize: 36,
                fontWeight: 600,
                color: THEME.text,
                boxShadow: "0 18px 42px rgba(0,0,0,0.5)",
              }}
            >
              One rejected tool →{" "}
              <span style={{ color: THEME.amberText }}>
                millions of pockets around the world.
              </span>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
