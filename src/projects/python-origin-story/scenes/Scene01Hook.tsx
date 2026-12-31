import React from "react";
import { Brain, Cpu, FlaskConical, Globe } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import mascotCrackedAbc from "../content/assets/a01-mascot-cracked-abc.jpg";
import {
  BlueprintBackdrop,
  HeroPlate,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

const DOMAIN_NODES = [
  { label: "AI", Icon: Brain, color: THEME.cyan, angle: -135 },
  { label: "Science", Icon: FlaskConical, color: THEME.teal, angle: -45 },
  { label: "Web", Icon: Globe, color: THEME.amber, angle: 135 },
  { label: "Systems", Icon: Cpu, color: THEME.emerald, angle: 45 },
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0–150f): Modern Python constellation hook
  const introOpacity = interpolate(frame, [132, 168], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2–4 (148–960f): Pure minimalist clay mascot + cracked ABC stone
  const plateOpacity = interpolate(frame, [142, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beat2TitleOpacity = interpolate(frame, [175, 198, 470, 496], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2TitleY = interpolate(frame, [175, 205], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const beat3Opacity = interpolate(frame, [495, 520, 675, 700], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat3Y = interpolate(frame, [495, 525], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const beat4Opacity = interpolate(frame, [702, 728], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat4Y = interpolate(frame, [702, 734], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const heroTitleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, fontFamily: FONT_SANS }}>
      {/* Beat 1: Dark-Studio 3D-feel Constellation Hook */}
      {introOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: introOpacity, zIndex: 1 }}>
          <BlueprintBackdrop
            tone="studio"
            accentGlow="rgba(56, 189, 248, 0.14)"
          />

          <AbsoluteFill
            style={{
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            {/* Central glowing ring */}
            <div
              style={{
                position: "relative",
                width: 1380,
                height: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Connecting lines */}
              <svg
                width={1380}
                height={800}
                viewBox="0 0 1380 800"
                style={{ position: "absolute", inset: 0 }}
              >
                {DOMAIN_NODES.map((node) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const x = 690 + Math.cos(rad) * 520;
                  const y = 400 + Math.sin(rad) * 290;
                  return (
                    <line
                      key={node.label}
                      x1={690}
                      y1={400}
                      x2={x}
                      y2={y}
                      stroke={`${node.color}77`}
                      strokeWidth={3.5}
                      strokeDasharray="10 10"
                      strokeDashoffset={-frame * 1.4}
                    />
                  );
                })}
              </svg>

              {/* Center hero label */}
              <div
                style={{
                  textAlign: "center",
                  scale: `${interpolate(heroTitleSpring, [0, 1], [0.9, 1])}`,
                  padding: "36px 76px",
                  borderRadius: 28,
                  backgroundColor: "rgba(15, 23, 42, 0.92)",
                  border: `2px solid ${THEME.cyan}77`,
                  boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 30,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    color: THEME.cyanText,
                    textTransform: "uppercase",
                  }}
                >
                  Today
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 104,
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    color: THEME.text,
                    lineHeight: 1.02,
                  }}
                >
                  Python
                </div>
              </div>

              {/* Orbiting domain badges */}
              {DOMAIN_NODES.map((node, i) => {
                const rad = (node.angle * Math.PI) / 180;
                const x = 690 + Math.cos(rad) * 520;
                const y = 400 + Math.sin(rad) * 290;
                const nodeProg = spring({
                  frame: frame - (12 + i * 7),
                  fps,
                  config: { damping: 16, stiffness: 140 },
                });
                const Icon = node.Icon;
                return (
                  <div
                    key={node.label}
                    style={{
                      position: "absolute",
                      left: x,
                      top: y,
                      translate: "-50% -50%",
                      scale: `${nodeProg}`,
                      opacity: nodeProg,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "18px 34px",
                      borderRadius: 999,
                      backgroundColor: "rgba(15, 23, 42, 0.94)",
                      border: `2px solid ${node.color}77`,
                      boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
                      fontSize: 38,
                      fontWeight: 600,
                      color: THEME.text,
                    }}
                  >
                    <Icon size={34} color={node.color} strokeWidth={2.2} />
                    <span>{node.label}</span>
                  </div>
                );
              })}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Beats 2–4: Pure Minimalist Clay Mascot + Cracked 'ABC' Block */}
      <HeroPlate
        src={mascotCrackedAbc}
        opacity={plateOpacity}
        startFrame={142}
        durationInFrames={SCENE_DURATIONS.hook - 142}
        startScale={1.0}
        endScale={1.08}
        panX={[0, -18]}
        scrim="left"
      />

      {/* Beat 2 Text (175–496f) */}
      {beat2TitleOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            justifyContent: "center",
            zIndex: 2,
            opacity: beat2TitleOpacity,
            translate: `0px ${beat2TitleY}px`,
          }}
        >
          <div style={{ maxWidth: 960 }}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: THEME.amberText,
                textTransform: "uppercase",
              }}
            >
              Before Line One
            </div>
            <h1
              style={{
                margin: "20px 0 0",
                fontSize: 96,
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              A 4-Year{" "}
              <span style={{ color: THEME.coralText }}>“Failure”</span>
            </h1>
            <p
              style={{
                margin: "26px 0 0",
                fontSize: 44,
                fontWeight: 500,
                lineHeight: 1.32,
                color: THEME.textMuted,
              }}
            >
              A language almost nobody used — right before Python changed everything.
            </p>
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 3 Text (495–700f): Relatable Pause */}
      {beat3Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            justifyContent: "center",
            zIndex: 2,
            opacity: beat3Opacity,
            translate: `0px ${beat3Y}px`,
          }}
        >
          <div style={{ maxWidth: 940 }}>
            <div
              style={{
                width: 76,
                height: 5,
                borderRadius: 4,
                backgroundColor: THEME.amber,
                marginBottom: 28,
              }}
            />
            <h2
              style={{
                margin: 0,
                fontSize: 82,
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              Have you ever poured years into something…
            </h2>
            <p
              style={{
                margin: "28px 0 0",
                fontSize: 46,
                fontWeight: 500,
                lineHeight: 1.32,
                color: THEME.amberText,
              }}
            >
              and wondered if it was all wasted?
            </p>
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 4 Text (702–960f): Amsterdam 1989 anchor */}
      {beat4Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            justifyContent: "center",
            zIndex: 2,
            opacity: beat4Opacity,
            translate: `0px ${beat4Y}px`,
          }}
        >
          <div style={{ maxWidth: 940 }}>
            <PillBadge
              accentColor={THEME.amber}
              textColor={THEME.amberText}
              enterFrame={706}
              mono
              style={{ fontSize: 30 }}
            >
              AMSTERDAM · 1989
            </PillBadge>
            <h2
              style={{
                margin: "30px 0 0",
                fontSize: 86,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              That frustration changed software forever.
            </h2>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
