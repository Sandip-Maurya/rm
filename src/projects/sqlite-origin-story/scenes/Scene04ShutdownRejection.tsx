import React from "react";
import { BookOpen, CheckCircle2, XCircle } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import quietDesk2000 from "../content/assets/a04-2000-quiet-desk.jpg";
import { GlassCard, HeroPlate, PillBadge } from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

export const Scene04ShutdownRejection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0-416f): May 2000 contract freeze & no paycheck
  const beat1Opacity = interpolate(frame, [0, 14, 396, 422], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (420-812f): Quiet grit at the lamplit desk -> Aug 2000 v1.0 works
  const beat2Opacity = interpolate(frame, [418, 442, 792, 818], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 (816-1045f): The Navy client still said no
  const beat3Opacity = interpolate(frame, [816, 840], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const extraDim = interpolate(frame, [820, 950], [0.1, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stampProg = spring({
    frame: frame - 932,
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const stampOpacity = interpolate(frame, [930, 944], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgEditorialC, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={quietDesk2000}
        durationInFrames={SCENE_DURATIONS.shutdownRejection}
        startScale={1.0}
        endScale={1.09}
        panX={[0, -18]}
        scrim="left"
        dim={extraDim}
      />

      {/* Left Column Content */}
      <div
        style={{
          position: "absolute",
          top: SAFE_16X9.top,
          bottom: SAFE_16X9.bottom,
          left: SAFE_16X9.left,
          width: 980,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <PillBadge
            accentColor={THEME.amber}
            textColor={THEME.amberText}
            enterFrame={6}
            mono
          >
            MAY – AUGUST 2000
          </PillBadge>
        </div>

        {/* Beat 1: Contract Freeze & $0 Paycheck */}
        {beat1Opacity > 0.01 && (
          <div style={{ opacity: beat1Opacity }}>
            <h1
              style={{
                margin: 0,
                fontSize: 88,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              No work.
              <br />
              <span style={{ color: THEME.coralText }}>
                No paycheck for months.
              </span>
            </h1>

            <div
              style={{
                marginTop: 38,
                display: "flex",
                flexWrap: "wrap",
                gap: 20,
              }}
            >
              <GlassCard
                accentColor={THEME.coral}
                enterFrame={106}
                style={{ padding: "20px 30px" }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 32,
                    fontWeight: 600,
                    color: THEME.coralText,
                  }}
                >
                  MAY 2000 · CONTRACTS FROZEN
                </div>
              </GlassCard>

              <GlassCard
                accentColor={THEME.amber}
                enterFrame={224}
                style={{ padding: "20px 30px" }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 32,
                    fontWeight: 600,
                    color: THEME.amberText,
                  }}
                >
                  $0 INCOME
                </div>
              </GlassCard>
            </div>
          </div>
        )}

        {/* Beat 2: Quiet Grit & August 2000 Working v1.0 */}
        {beat2Opacity > 0.01 && (
          <div style={{ opacity: beat2Opacity }}>
            <blockquote
              style={{
                margin: 0,
                borderLeft: `5px solid ${THEME.amber}`,
                paddingLeft: 30,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 54,
                  fontWeight: 600,
                  fontStyle: "italic",
                  lineHeight: 1.24,
                  color: THEME.text,
                }}
              >
                “Well, I’ll just write that database now.”
              </p>
            </blockquote>

            <div
              style={{
                marginTop: 36,
                display: "flex",
                flexWrap: "wrap",
                gap: 18,
              }}
            >
              <PillBadge
                accentColor={THEME.textDim}
                textColor={THEME.textMuted}
                enterFrame={598}
                style={{ fontSize: 32 }}
              >
                No Funding
              </PillBadge>
              <PillBadge
                accentColor={THEME.textDim}
                textColor={THEME.textMuted}
                enterFrame={638}
                style={{ fontSize: 32 }}
              >
                No Big Team
              </PillBadge>
              <PillBadge
                accentColor={THEME.amber}
                textColor={THEME.amberText}
                enterFrame={698}
                style={{ fontSize: 32 }}
              >
                <BookOpen size={30} color={THEME.amber} />
                One Old Textbook
              </PillBadge>
            </div>

            <div style={{ marginTop: 34 }}>
              <GlassCard
                accentColor={THEME.emerald}
                enterFrame={756}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 18,
                  border: `2px solid ${THEME.emerald}88`,
                }}
              >
                <CheckCircle2 size={40} color={THEME.emerald} strokeWidth={2.3} />
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 34,
                    fontWeight: 600,
                    color: THEME.emeraldText,
                  }}
                >
                  AUG 2000 · SQLite v1.0 WORKED
                </div>
              </GlassCard>
            </div>
          </div>
        )}

        {/* Beat 3: The Heartbreak — Client Still Said No */}
        {beat3Opacity > 0.01 && (
          <div style={{ opacity: beat3Opacity }}>
            <h2
              style={{
                margin: 0,
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              The Navy project
              <br />
              came back.
            </h2>

            <div
              style={{
                marginTop: 44,
                display: "inline-flex",
                alignItems: "center",
                gap: 20,
                padding: "24px 44px",
                borderRadius: 16,
                backgroundColor: "rgba(30, 14, 20, 0.94)",
                border: `3px solid ${THEME.coral}`,
                boxShadow: "0 24px 56px rgba(244, 63, 94, 0.28)",
                opacity: stampOpacity,
                scale: `${interpolate(stampProg, [0, 1], [1.18, 1])}`,
                rotate: "-2deg",
              }}
            >
              <XCircle size={46} color={THEME.coral} strokeWidth={2.4} />
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 48,
                  fontWeight: 700,
                  color: THEME.coralText,
                  letterSpacing: "0.02em",
                }}
              >
                THE CLIENT STILL SAID NO.
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
