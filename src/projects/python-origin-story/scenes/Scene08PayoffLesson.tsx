import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import mascotWarmMug from "../content/assets/a09-mascot-warm-mug.jpg";
import { HeroPlate, PillBadge } from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

const RIPPLE_NODES = [
  { label: "1991", x: 220, color: THEME.amber },
  { label: "Web", x: 590, color: THEME.cyan },
  { label: "Data", x: 960, color: THEME.teal },
  { label: "Science", x: 1330, color: THEME.emerald },
  { label: "AI", x: 1700, color: THEME.cyan },
];

export const Scene08PayoffLesson: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline ripple across clean upper half (0–285f, softening afterward)
  const rippleProgress = interpolate(frame, [16, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const rippleOpacity = interpolate(frame, [260, 294], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (282–466f): Empathy headline
  const beat2Opacity = interpolate(frame, [282, 312, 456, 486], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Y = interpolate(frame, [282, 318], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Beat 3 (478–850f): Emotional rough-draft payoff
  const beat3Opacity = interpolate(frame, [478, 514], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat3Y = interpolate(frame, [478, 520], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Final calm fade-out to #090D16 (804–850f)
  const endFade = interpolate(frame, [804, 850], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioB, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={mascotWarmMug}
        durationInFrames={SCENE_DURATIONS.payoffLesson}
        startScale={1.0}
        endScale={1.07}
        panY={[0, 16]}
        scrim="top"
      />

      {/* Beat 1: Upper-Half Ripple Timeline */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 0,
          right: 0,
          height: 220,
          zIndex: 2,
          opacity: rippleOpacity,
        }}
      >
        <svg
          width={1920}
          height={180}
          viewBox="0 0 1920 180"
          style={{ position: "absolute", top: 20, left: 0 }}
        >
          <line
            x1={220}
            y1={84}
            x2={220 + (1700 - 220) * rippleProgress}
            y2={84}
            stroke={THEME.cyan}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.78}
          />
          {RIPPLE_NODES.map((node, i) => {
            const appear = spring({
              frame: frame - (14 + i * 28),
              fps,
              config: { damping: 16, stiffness: 130 },
            });
            return (
              <g key={node.label} opacity={appear}>
                <circle
                  cx={node.x}
                  cy={84}
                  r={22}
                  fill={`${node.color}28`}
                />
                <circle cx={node.x} cy={84} r={11} fill={node.color} />
              </g>
            );
          })}
        </svg>

        {RIPPLE_NODES.map((node, i) => {
          const appear = spring({
            frame: frame - (18 + i * 28),
            fps,
            config: { damping: 16, stiffness: 130 },
          });
          return (
            <div
              key={node.label}
              style={{
                position: "absolute",
                left: node.x,
                top: 136,
                translate: "-50% 0px",
                opacity: appear,
                fontFamily: i === 0 ? FONT_MONO : FONT_SANS,
                fontSize: 40,
                fontWeight: 600,
                color: i === 0 ? THEME.amberText : THEME.text,
                whiteSpace: "nowrap",
              }}
            >
              {node.label}
            </div>
          );
        })}
      </div>

      {/* Beat 2: Empathy Headline above Calm Mascot */}
      {beat2Opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 150,
            left: SAFE_16X9.left,
            right: SAFE_16X9.right,
            textAlign: "center",
            zIndex: 2,
            opacity: beat2Opacity,
            translate: `0px ${beat2Y}px`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: THEME.cyanText,
              textTransform: "uppercase",
            }}
          >
            Not Raw Machine Speed
          </div>
          <h1
            style={{
              margin: "20px 0 0",
              fontSize: 86,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: THEME.text,
            }}
          >
            Built for the{" "}
            <span style={{ color: THEME.amberText }}>human</span> at the screen.
          </h1>
        </div>
      )}

      {/* Beat 3: Closing Rough-Draft Lesson */}
      {beat3Opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 112,
            left: SAFE_16X9.left + 80,
            right: SAFE_16X9.right + 80,
            textAlign: "center",
            zIndex: 2,
            opacity: beat3Opacity,
            translate: `0px ${beat3Y}px`,
          }}
        >
          <PillBadge
            accentColor={THEME.amber}
            textColor={THEME.amberText}
            enterFrame={486}
            mono
            style={{ fontSize: 30, padding: "10px 26px" }}
          >
            REMEMBER ABC
          </PillBadge>
          <h2
            style={{
              margin: "24px 0 0",
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: THEME.text,
            }}
          >
            Your failed past isn’t wasted.
          </h2>
          <p
            style={{
              margin: "22px auto 0",
              maxWidth: 1440,
              fontSize: 44,
              fontWeight: 500,
              lineHeight: 1.32,
              color: THEME.amberText,
            }}
          >
            Sometimes it’s just the rough draft for what changes the game.
          </p>
        </div>
      )}

      {/* Gentle End Fade */}
      {endFade > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: THEME.bg,
            opacity: endFade,
            zIndex: 10,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
