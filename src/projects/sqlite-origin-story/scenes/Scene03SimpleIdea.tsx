import React from "react";
import { FileCode2, ServerCrash, X } from "lucide-react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import serverVsFile from "../content/assets/a03-server-vs-single-file.jpg";
import richardPortrait from "../content/assets/richard-hipp-2009-real.jpg";
import {
  DottedArrow,
  GlassCard,
  HeroPlate,
  HighlighterBar,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

const SIMPLE_PILLS = [
  { label: "No Server", enter: 296, color: THEME.cyan, text: THEME.cyanText },
  { label: "No Network", enter: 340, color: THEME.teal, text: "#99F6E4" },
  { label: "One Simple File", enter: 400, color: THEME.amber, text: THEME.amberText },
];

export const Scene03SimpleIdea: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0-258f): Coworker's joke
  const beat1Opacity = interpolate(frame, [0, 14, 240, 264], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (258-568f): Heavy server vs. One luminous file
  const beat2Opacity = interpolate(frame, [256, 278, 548, 574], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 (570-945f): Experts laugh -> Richard's smiling quote
  const beat3Opacity = interpolate(frame, [568, 590], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stamp1Prog = spring({
    frame: frame - 618,
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const stamp2Prog = spring({
    frame: frame - 672,
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const stampsDim = interpolate(frame, [728, 756], [1, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioA, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={serverVsFile}
        durationInFrames={SCENE_DURATIONS.simpleIdea}
        startScale={1.03}
        endScale={1.08}
        panX={[22, -22]}
        scrim="top"
        dim={0.28}
      />

      {/* Extra gentle bottom scrim for crisp pills & quote card */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(0deg, rgba(9,13,22,0.92) 0%, rgba(9,13,22,0.42) 38%, transparent 72%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Top Header Anchor */}
      <div
        style={{
          position: "absolute",
          top: SAFE_16X9.top,
          left: SAFE_16X9.left,
          right: SAFE_16X9.right,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 3,
        }}
      >
        <PillBadge
          accentColor={THEME.amber}
          textColor={THEME.amberText}
          enterFrame={4}
          mono
        >
          YEAR 2000 · A WILD QUESTION
        </PillBadge>
      </div>

      {/* Beat 1: Coworker's playful challenge */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top + 96}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2,
            opacity: beat1Opacity,
          }}
        >
          <GlassCard
            accentColor={THEME.amber}
            enterFrame={34}
            style={{
              maxWidth: 1220,
              padding: "46px 56px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 30,
                fontWeight: 600,
                color: THEME.amberText,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              A Coworker Joked:
            </div>
            <h1
              style={{
                margin: "22px 0 0",
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              “Richard, why don’t you
              <br />
              <span style={{ color: THEME.cyanText }}>just write your own?”</span>
            </h1>
          </GlassCard>
        </AbsoluteFill>
      )}

      {/* Beat 2: Shadowed Server X -> One Luminous File */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat2Opacity, zIndex: 2 }}>
          <DottedArrow
            x1={790}
            y1={515}
            x2={1120}
            y2={515}
            color={THEME.cyan}
            startFrame={290}
            width={4}
          />

          <div
            style={{
              position: "absolute",
              top: 196,
              left: SAFE_16X9.left,
              right: SAFE_16X9.right,
              textAlign: "center",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: 74,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              What if a database needed{" "}
              <span style={{ color: THEME.cyanText }}>no server at all?</span>
            </h2>
          </div>

          {/* Left Card: Heavy Server */}
          <GlassCard
            accentColor={THEME.coral}
            enterFrame={272}
            style={{
              position: "absolute",
              left: 140,
              top: 390,
              width: 630,
              opacity: 0.92,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <ServerCrash size={44} color={THEME.coral} strokeWidth={2.2} />
              <div style={{ fontSize: 42, fontWeight: 600, color: THEME.coralText }}>
                Heavy DB Server
              </div>
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 34,
                fontWeight: 500,
                color: THEME.textMuted,
              }}
            >
              Network · Complex setup · Crashes
            </div>
          </GlassCard>

          {/* Center X badge over arrow */}
          <div
            style={{
              position: "absolute",
              left: 955,
              top: 515,
              translate: "-50% -50%",
              width: 68,
              height: 68,
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.96)",
              border: `2px solid ${THEME.amber}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 4,
            }}
          >
            <X size={36} color={THEME.amber} strokeWidth={3} />
          </div>

          {/* Right Card: One Simple File */}
          <GlassCard
            accentColor={THEME.cyan}
            enterFrame={390}
            style={{
              position: "absolute",
              right: 140,
              top: 390,
              width: 630,
              border: `2px solid ${THEME.cyan}`,
              boxShadow: "0 24px 58px rgba(56, 189, 248, 0.25)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <FileCode2 size={44} color={THEME.cyan} strokeWidth={2.2} />
              <div style={{ fontSize: 42, fontWeight: 600, color: THEME.text }}>
                One Simple File
              </div>
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 34,
                fontWeight: 500,
                color: THEME.cyanText,
              }}
            >
              Sitting right on the disk. Zero setup.
            </div>
          </GlassCard>

          {/* Bottom 3 clean pills */}
          <div
            style={{
              position: "absolute",
              bottom: 108,
              left: SAFE_16X9.left,
              right: SAFE_16X9.right,
              display: "flex",
              justifyContent: "center",
              gap: 28,
            }}
          >
            {SIMPLE_PILLS.map((pill) => (
              <PillBadge
                key={pill.label}
                accentColor={pill.color}
                textColor={pill.text}
                enterFrame={pill.enter}
                style={{ fontSize: 34, padding: "16px 34px" }}
              >
                {pill.label}
              </PillBadge>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 3: Experts laugh -> Richard Hipp real quote */}
      {beat3Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top + 88}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            justifyContent: "center",
            alignItems: "center",
            gap: 44,
            zIndex: 2,
            opacity: beat3Opacity,
          }}
        >
          {/* Expert Doubt Stamps */}
          <div
            style={{
              display: "flex",
              gap: 48,
              opacity: stampsDim,
            }}
          >
            <div
              style={{
                padding: "18px 40px",
                borderRadius: 14,
                border: `3px solid ${THEME.coral}`,
                backgroundColor: "rgba(24, 15, 22, 0.90)",
                fontFamily: FONT_MONO,
                fontSize: 44,
                fontWeight: 700,
                color: THEME.coralText,
                rotate: "-3deg",
                scale: `${interpolate(stamp1Prog, [0, 1], [1.25, 1])}`,
                opacity: interpolate(frame, [616, 626], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              “IMPOSSIBLE.”
            </div>
            <div
              style={{
                padding: "18px 40px",
                borderRadius: 14,
                border: `3px solid ${THEME.coral}`,
                backgroundColor: "rgba(24, 15, 22, 0.90)",
                fontFamily: FONT_MONO,
                fontSize: 44,
                fontWeight: 700,
                color: THEME.coralText,
                rotate: "2.5deg",
                scale: `${interpolate(stamp2Prog, [0, 1], [1.25, 1])}`,
                opacity: interpolate(frame, [670, 680], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              “A STUPID IDEA.”
            </div>
          </div>

          {/* Real Hero Quote Card with D. Richard Hipp portrait */}
          <GlassCard
            accentColor={THEME.amber}
            enterFrame={730}
            style={{
              maxWidth: 1420,
              padding: "38px 48px",
              display: "flex",
              alignItems: "center",
              gap: 40,
              border: `2px solid ${THEME.amber}88`,
            }}
          >
            <div
              style={{
                width: 176,
                height: 176,
                borderRadius: 999,
                overflow: "hidden",
                border: `4px solid ${THEME.amber}`,
                flexShrink: 0,
                boxShadow: "0 14px 36px rgba(0,0,0,0.5)",
              }}
            >
              <Img
                src={richardPortrait}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 16%",
                  scale: "2.1",
                  transformOrigin: "50% 18%",
                }}
              />
            </div>

            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: 48,
                  fontWeight: 600,
                  fontStyle: "italic",
                  lineHeight: 1.3,
                  color: THEME.text,
                }}
              >
                “
                <HighlighterBar startFrame={790} duration={26}>
                  Fortunately, I didn’t know any experts.
                </HighlighterBar>{" "}
                So I did it anyway.”
              </p>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 600,
                  color: THEME.amberText,
                }}
              >
                — D. Richard Hipp · Creator of SQLite
              </div>
            </div>
          </GlassCard>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
