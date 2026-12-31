import React from "react";
import { Braces, ListTree, Terminal } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import cwiReal from "../content/assets/a02-cwi-amsterdam-real.jpg";
import guidoReal from "../content/assets/a02b-guido-van-rossum-real.jpg";
import {
  BlueprintBackdrop,
  EditorialCutout,
  GlassCard,
  HandCircle,
  HighlighterBar,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  THEME,
} from "../constants";

const TEAM = [
  "Lambert Meertens",
  "Leo Geurts",
  "Steven Pemberton",
  "Guido van Rossum",
];

const ABC_FEATURES = [
  { Icon: Braces, label: "Clean Indentation", note: "No curly-brace clutter" },
  { Icon: ListTree, label: "Lists & Dicts", note: "High-level from day one" },
  { Icon: Terminal, label: ">>> Prompt", note: "Friendly interactive shell" },
];

export const Scene02CwiAbc: React.FC = () => {
  const frame = useCurrentFrame();

  const teamOpacity = interpolate(frame, [95, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const abcHeadlineOpacity = interpolate(frame, [336, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgEditorialC, fontFamily: FONT_SANS }}>
      <BlueprintBackdrop
        tone="editorial"
        accentGlow="rgba(253, 224, 71, 0.08)"
      />

      {/* Right Side: Real Wikimedia Editorial Collage (CWI + Guido Portrait) */}
      <div
        style={{
          position: "absolute",
          right: SAFE_16X9.right + 10,
          top: 96,
          width: 700,
          height: 820,
          zIndex: 2,
        }}
      >
        <EditorialCutout
          src={cwiReal}
          caption="CWI · Amsterdam"
          width={620}
          height={345}
          rotateDeg={2.4}
          enterFrame={22}
          pinColor={THEME.coral}
          filter="contrast(1.06) saturate(0.72) brightness(0.96)"
          style={{ position: "absolute", right: 0, top: -8 }}
        />

        {/* Pinned Real Guido Portrait (clean head-and-shoulders crop) */}
        <div
          style={{
            position: "absolute",
            left: 10,
            bottom: -10,
          }}
        >
          <EditorialCutout
            src={guidoReal}
            caption="Guido van Rossum"
            width={340}
            height={340}
            rotateDeg={-3.5}
            enterFrame={66}
            objectPosition="50% 14%"
            filter="contrast(1.06) saturate(0.78) sepia(0.10)"
            pinColor={THEME.yellowSolid}
          />
          <HandCircle
            width={225}
            height={225}
            startFrame={105}
            duration={24}
            color={THEME.coral}
            strokeWidth={4.5}
            style={{ top: 20, left: 56, zIndex: 5 }}
          />
        </div>
      </div>

      {/* Left Side: Editorial Dossier Typography */}
      <AbsoluteFill
        style={{
          padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
          zIndex: 2,
          justifyContent: "space-between",
          maxWidth: 1020,
        }}
      >
        <div>
          <PillBadge
            accentColor={THEME.yellowSolid}
            textColor={THEME.amberText}
            enterFrame={8}
            mono
          >
            1982 · CWI AMSTERDAM
          </PillBadge>

          <h1
            style={{
              margin: "24px 0 0",
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: THEME.text,
            }}
          >
            The{" "}
            <HighlighterBar startFrame={348} duration={22}>
              ABC
            </HighlighterBar>{" "}
            Language
          </h1>

          {/* 4 Researchers Strip */}
          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              opacity: teamOpacity,
            }}
          >
            {TEAM.map((name) => {
              const isGuido = name === "Guido van Rossum";
              return (
                <span
                  key={name}
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 600,
                    padding: "8px 16px",
                    borderRadius: 10,
                    backgroundColor: isGuido
                      ? "rgba(253, 224, 71, 0.14)"
                      : "rgba(30, 41, 59, 0.78)",
                    border: `1px solid ${
                      isGuido ? "rgba(253, 224, 71, 0.55)" : "rgba(148,163,184,0.22)"
                    }`,
                    color: isGuido ? THEME.amberText : THEME.textMuted,
                  }}
                >
                  {name}
                </span>
              );
            })}
          </div>

          {/* Subheadline arriving at "ahead of its time" */}
          <p
            style={{
              margin: "30px 0 0",
              fontSize: 30,
              fontWeight: 600,
              color: THEME.cyanText,
              letterSpacing: "-0.01em",
              opacity: abcHeadlineOpacity,
            }}
          >
            4 years of work — genuinely ahead of its time.
          </p>

          {/* Feature Cards */}
          <div
            style={{
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              maxWidth: 700,
            }}
          >
            {ABC_FEATURES.map((feat, idx) => {
              const Icon = feat.Icon;
              const start = 548 + idx * 54;
              return (
                <GlassCard
                  key={feat.label}
                  accentColor={THEME.cyan}
                  enterFrame={start}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    padding: "18px 24px",
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      backgroundColor: "rgba(56, 189, 248, 0.14)",
                      border: `1px solid ${THEME.cyan}55`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={26} color={THEME.cyanText} strokeWidth={2} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: feat.label.startsWith(">>>") ? FONT_MONO : FONT_SANS,
                        fontSize: 28,
                        fontWeight: 600,
                        color: THEME.text,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {feat.label}
                    </div>
                    <div
                      style={{
                        marginTop: 2,
                        fontSize: 21,
                        color: THEME.textDim,
                      }}
                    >
                      {feat.note}
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Takeaway Pill */}
        <div>
          <PillBadge
            accentColor={THEME.emerald}
            textColor={THEME.emeraldText}
            enterFrame={842}
            style={{ fontSize: 26, padding: "14px 28px" }}
          >
            Built for humans — not just compilers.
          </PillBadge>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
