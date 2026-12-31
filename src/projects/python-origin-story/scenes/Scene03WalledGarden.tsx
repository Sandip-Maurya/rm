import React from "react";
import { Lock, PlugZap, XCircle } from "lucide-react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
} from "remotion";
import abcGlassCage from "../content/assets/a03-abc-glass-cage.jpg";
import guidoPortrait2014 from "../content/assets/guido-portrait-2014.jpg";
import {
  GlassCard,
  HeroPlate,
  HighlighterBar,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

const FLAWS = [
  { Icon: Lock, title: "Locked Editor", at: 162 },
  { Icon: XCircle, title: "No OS Access", at: 248 },
  { Icon: PlugZap, title: "Zero Extensions", at: 342 },
];

export const Scene03WalledGarden: React.FC = () => {
  const frame = useCurrentFrame();

  const dimAfterFade = interpolate(frame, [742, 845], [0, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const qOpacity = interpolate(frame, [425, 452, 725, 755], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endLineOpacity = interpolate(frame, [746, 774], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introTitleOpacity = interpolate(frame, [0, 16, 402, 428], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioA, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={abcGlassCage}
        durationInFrames={SCENE_DURATIONS.walledGarden}
        startScale={1.0}
        endScale={1.09}
        panY={[0, 14]}
        scrim="top"
        dim={dimAfterFade}
      />

      {/* Top Beat A: Opening Question */}
      {introTitleOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_16X9.top,
            left: SAFE_16X9.left,
            right: SAFE_16X9.right,
            textAlign: "center",
            zIndex: 2,
            opacity: introTitleOpacity,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: THEME.coralText,
              textTransform: "uppercase",
            }}
          >
            The Walled Garden
          </div>
          <h1
            style={{
              margin: "14px 0 0",
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              color: THEME.text,
            }}
          >
            Why did almost nobody use ABC?
          </h1>
        </div>
      )}

      {/* Top Beat B: Verified Guido Quote Banner with Real Portrait */}
      {qOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_16X9.top - 10,
            left: SAFE_16X9.left + 30,
            right: SAFE_16X9.right + 30,
            zIndex: 2,
            opacity: qOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(18, 20, 23, 0.92)",
              border: "1.5px solid rgba(253, 224, 71, 0.42)",
              borderRadius: 22,
              padding: "22px 38px",
              display: "flex",
              alignItems: "center",
              gap: 32,
              boxShadow: "0 24px 50px rgba(0,0,0,0.52)",
            }}
          >
            {/* Circular Real Portrait of Guido */}
            <div
              style={{
                width: 132,
                height: 132,
                borderRadius: 999,
                overflow: "hidden",
                flexShrink: 0,
                border: `3px solid ${THEME.amber}`,
                boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
                backgroundColor: "#1E293B",
              }}
            >
              <Img
                src={guidoPortrait2014}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "44% 26%",
                  filter: "contrast(1.08) saturate(0.65) sepia(0.10)",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <p
                style={{
                  margin: 0,
                  fontSize: 46,
                  fontWeight: 600,
                  lineHeight: 1.28,
                  color: THEME.text,
                  letterSpacing: "-0.015em",
                }}
              >
                “There was a language design team, and{" "}
                <HighlighterBar startFrame={515} duration={24}>
                  they were God.
                </HighlighterBar>
                ”
              </p>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  color: THEME.amberText,
                  letterSpacing: "0.02em",
                }}
              >
                — Guido van Rossum (2003)
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Beat C: Quiet Fade-Out Line */}
      {endLineOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_16X9.top + 32,
            left: SAFE_16X9.left,
            right: SAFE_16X9.right,
            textAlign: "center",
            zIndex: 2,
            opacity: endLineOpacity,
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 74,
              fontWeight: 700,
              color: THEME.textMuted,
              letterSpacing: "-0.025em",
            }}
          >
            After 4 years, ABC quietly faded out.
          </h2>
        </div>
      )}

      {/* Bottom: 3 Coral Failure Badges */}
      <div
        style={{
          position: "absolute",
          bottom: SAFE_16X9.bottom,
          left: SAFE_16X9.left,
          right: SAFE_16X9.right,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 28,
          zIndex: 2,
        }}
      >
        {FLAWS.map((flaw) => {
          const Icon = flaw.Icon;
          return (
            <GlassCard
              key={flaw.title}
              accentColor={THEME.coral}
              enterFrame={flaw.at}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                padding: "24px 28px",
                backgroundColor: "rgba(38, 14, 24, 0.90)",
              }}
            >
              <Icon size={42} color={THEME.coralText} strokeWidth={2.2} />
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 600,
                  color: THEME.text,
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {flaw.title}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
