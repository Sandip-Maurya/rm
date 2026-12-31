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

const ABC_FEATURES = [
  { Icon: Braces, label: "Clean Indentation" },
  { Icon: ListTree, label: "Lists & Dicts" },
  { Icon: Terminal, label: ">>> Interactive Shell" },
];

export const Scene02CwiAbc: React.FC = () => {
  const frame = useCurrentFrame();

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
          right: SAFE_16X9.right - 10,
          top: 88,
          width: 680,
          height: 840,
          zIndex: 2,
        }}
      >
        <EditorialCutout
          src={cwiReal}
          caption="CWI · Amsterdam"
          width={620}
          height={340}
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
            width={370}
            height={340}
            rotateDeg={-3.5}
            enterFrame={66}
            objectPosition="50% 14%"
            filter="contrast(1.06) saturate(0.78) sepia(0.10)"
            pinColor={THEME.yellowSolid}
          />
          <HandCircle
            width={230}
            height={230}
            startFrame={105}
            duration={24}
            color={THEME.coral}
            strokeWidth={4.5}
            style={{ top: 20, left: 70, zIndex: 5 }}
          />
        </div>
      </div>

      {/* Left Side: Editorial Dossier Typography */}
      <AbsoluteFill
        style={{
          padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
          zIndex: 2,
          justifyContent: "space-between",
          maxWidth: 1040,
        }}
      >
        <div>
          <PillBadge
            accentColor={THEME.yellowSolid}
            textColor={THEME.amberText}
            enterFrame={8}
            mono
            style={{ fontSize: 28 }}
          >
            1982 · CWI AMSTERDAM
          </PillBadge>

          <h1
            style={{
              margin: "28px 0 0",
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.04,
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

          {/* Subheadline arriving at "ahead of its time" */}
          <p
            style={{
              margin: "28px 0 0",
              fontSize: 38,
              fontWeight: 600,
              color: THEME.cyanText,
              letterSpacing: "-0.01em",
              opacity: abcHeadlineOpacity,
            }}
          >
            4 years of work — ahead of its time.
          </p>

          {/* Feature Cards */}
          <div
            style={{
              marginTop: 40,
              display: "flex",
              flexDirection: "column",
              gap: 22,
              maxWidth: 740,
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
                    gap: 22,
                    padding: "20px 28px",
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 16,
                      backgroundColor: "rgba(56, 189, 248, 0.14)",
                      border: `1.5px solid ${THEME.cyan}55`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={34} color={THEME.cyanText} strokeWidth={2.1} />
                  </div>
                  <div
                    style={{
                      fontFamily: feat.label.startsWith(">>>") ? FONT_MONO : FONT_SANS,
                      fontSize: 38,
                      fontWeight: 600,
                      color: THEME.text,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {feat.label}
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
            style={{ fontSize: 34, padding: "16px 32px" }}
          >
            Built for humans — not just compilers.
          </PillBadge>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
