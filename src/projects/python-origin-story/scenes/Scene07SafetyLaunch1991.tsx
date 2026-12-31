import React from "react";
import { Boxes, Database, ShieldCheck } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import usenetCutout from "../content/assets/a08-1991-usenet-cutout.jpg";
import guidoPycon2024 from "../content/assets/guido-pycon-2024.jpg";
import {
  BlueprintBackdrop,
  EditorialCutout,
  GlassCard,
  HandCircle,
  HeroPlate,
  HighlighterBar,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  THEME,
} from "../constants";

const SAFETY_PILLARS = [
  {
    Icon: Database,
    title: "Built-In Types",
    mono: "list · dict · str",
    desc: "Clean everyday structures.",
    color: THEME.cyan,
    textColor: THEME.cyanText,
    at: 70,
  },
  {
    Icon: Boxes,
    title: "Modules",
    mono: "import ...",
    desc: "Reusable modular code.",
    color: THEME.teal,
    textColor: THEME.emeraldText,
    at: 138,
  },
  {
    Icon: ShieldCheck,
    title: "Safe Errors",
    mono: "try / except",
    desc: "No silent crashes.",
    color: THEME.emerald,
    textColor: THEME.emeraldText,
    at: 204,
  },
];

export const Scene07SafetyLaunch1991: React.FC = () => {
  const frame = useCurrentFrame();

  // Beat 1 (0–410f): 3 Safety Pillars
  const beat1Opacity = interpolate(frame, [388, 418], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (404–995f): 1991 alt.sources editorial launch
  const beat2Opacity = interpolate(frame, [404, 434], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated 01 -> 21 shar archive counter
  const archiveCount = Math.round(
    interpolate(frame, [518, 690], [1, 21], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    })
  );

  const closingOpacity = interpolate(frame, [742, 772], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioA, fontFamily: FONT_SANS }}>
      {/* Beat 1: Day-One Safety Cards */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat1Opacity, zIndex: 1 }}>
          <BlueprintBackdrop
            tone="studio"
            accentGlow="rgba(16, 185, 129, 0.12)"
          />
          <AbsoluteFill
            style={{
              padding: `${SAFE_16X9.top}px 64px ${SAFE_16X9.bottom}px`,
              justifyContent: "center",
              alignItems: "center",
              zIndex: 2,
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <PillBadge
                accentColor={THEME.emerald}
                textColor={THEME.emeraldText}
                enterFrame={6}
                mono
                style={{ fontSize: 30 }}
              >
                03 · DAY-ONE SAFETY
              </PillBadge>
              <h1
                style={{
                  margin: "22px 0 0",
                  fontSize: 82,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  color: THEME.text,
                }}
              >
                Built for Real-World Work
              </h1>
            </div>

            <div
              style={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 32,
              }}
            >
              {SAFETY_PILLARS.map((item) => {
                const Icon = item.Icon;
                return (
                  <GlassCard
                    key={item.title}
                    accentColor={item.color}
                    enterFrame={item.at}
                    style={{
                      padding: "36px 32px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        width: 74,
                        height: 74,
                        borderRadius: 18,
                        backgroundColor: `${item.color}1E`,
                        border: `1.5px solid ${item.color}66`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={40} color={item.textColor} strokeWidth={2.1} />
                    </div>
                    <div
                      style={{
                        fontSize: 44,
                        fontWeight: 700,
                        color: THEME.text,
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 32,
                        fontWeight: 600,
                        color: item.textColor,
                      }}
                    >
                      {item.mono}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 30,
                        color: THEME.textMuted,
                        lineHeight: 1.32,
                      }}
                    >
                      {item.desc}
                    </p>
                  </GlassCard>
                );
              })}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Beat 2: Feb 20, 1991 Usenet Launch */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat2Opacity, zIndex: 2 }}>
          <HeroPlate
            src={usenetCutout}
            startFrame={404}
            durationInFrames={591}
            startScale={1.0}
            endScale={1.06}
            scrim="left"
          />

          {/* Prominent Real Guido Portrait (PyCon US 2024 — Python shirt!) */}
          <div
            style={{
              position: "absolute",
              bottom: SAFE_16X9.bottom + 18,
              right: SAFE_16X9.right - 24,
              zIndex: 3,
            }}
          >
            <EditorialCutout
              src={guidoPycon2024}
              caption="Guido van Rossum"
              width={380}
              height={370}
              rotateDeg={3.2}
              enterFrame={438}
              objectPosition="50% 18%"
              filter="contrast(1.05) saturate(0.88)"
              pinColor={THEME.yellowSolid}
            />
          </div>

          {/* Left Editorial Dossier */}
          <AbsoluteFill
            style={{
              padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
              justifyContent: "center",
              zIndex: 3,
              maxWidth: 1120,
            }}
          >
            <div style={{ position: "relative", width: "fit-content" }}>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 36,
                  fontWeight: 700,
                  color: THEME.amberText,
                  letterSpacing: "0.06em",
                  padding: "6px 14px",
                  display: "inline-block",
                }}
              >
                FEB 20, 1991
              </span>
              <HandCircle
                width={364}
                height={96}
                startFrame={446}
                duration={22}
                color={THEME.coral}
                strokeWidth={4.5}
                style={{ top: -18, left: -28 }}
              />
            </div>

            <h2
              style={{
                margin: "34px 0 0",
                fontSize: 84,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              <HighlighterBar startFrame={468} duration={22}>
                Python v0.9.0
              </HighlighterBar>
              <br />
              posted to{" "}
              <HighlighterBar startFrame={566} duration={24}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 72 }}>
                  alt.sources
                </span>
              </HighlighterBar>
            </h2>

            {/* 01/21 shar archive counter */}
            <div style={{ marginTop: 42, display: "flex", alignItems: "center", gap: 28 }}>
              <div
                style={{
                  padding: "18px 34px",
                  borderRadius: 18,
                  backgroundColor: "rgba(15, 23, 42, 0.92)",
                  border: `2px solid ${THEME.amber}77`,
                  fontFamily: FONT_MONO,
                  fontSize: 60,
                  fontWeight: 700,
                  color: THEME.amberText,
                  letterSpacing: "0.04em",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {String(archiveCount).padStart(2, "0")} / 21
              </div>
              <div style={{ fontSize: 38, fontWeight: 600, color: THEME.text }}>
                shar archive parts
              </div>
            </div>

            {/* Quiet close */}
            <p
              style={{
                margin: "48px 0 0",
                fontSize: 42,
                fontWeight: 500,
                color: THEME.textMuted,
                lineHeight: 1.32,
                opacity: closingOpacity,
              }}
            >
              No keynote stage. No hype.{" "}
              <span style={{ color: THEME.amberText, fontWeight: 600 }}>
                Just better mornings.
              </span>
            </p>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
