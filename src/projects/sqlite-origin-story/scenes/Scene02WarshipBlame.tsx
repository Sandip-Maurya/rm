import React from "react";
import { AlertOctagon, ShieldAlert } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import mascotBlame from "../content/assets/a02-mascot-broken-server.jpg";
import richardPortrait from "../content/assets/richard-hipp-2009-real.jpg";
import ussOscarAustin from "../content/assets/uss-oscar-austin-real.jpg";
import {
  EditorialCutout,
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

export const Scene02WarshipBlame: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0-185f): Audience relatable feeling (mascot beside broken red server)
  const beat1Opacity = interpolate(frame, [0, 12, 168, 194], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (180-980f): Real USS Oscar Austin + Real Hero Portrait of D. Richard Hipp
  const beat2BgOpacity = interpolate(frame, [172, 198], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sub-beat 2A (196-566f): Warship & damage control context
  const introStoryOpacity = interpolate(frame, [194, 214, 545, 572], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sub-beat 2B (568-980f): Red server error popup + Richard's real quote
  const errorPopSpring = spring({
    frame: frame - 596,
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const errorOpacity = interpolate(frame, [594, 608], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX =
    frame >= 604 && frame <= 622
      ? Math.sin((frame - 604) * 2.1) * interpolate(frame, [604, 622], [10, 0])
      : 0;

  const notHisOpacity = interpolate(frame, [714, 734], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const quoteOpacity = interpolate(frame, [816, 840], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgEditorialC, fontFamily: FONT_SANS }}>
      {/* Beat 1 Plate: Audience feeling — clay mascot beside flashing red server */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat1Opacity, zIndex: 1 }}>
          <HeroPlate
            src={mascotBlame}
            durationInFrames={195}
            startScale={1.0}
            endScale={1.06}
            panX={[0, -14]}
            scrim="left"
          />

          <AbsoluteFill
            style={{
              padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <div style={{ maxWidth: 920 }}>
              <PillBadge
                accentColor={THEME.coral}
                textColor={THEME.coralText}
                enterFrame={6}
                mono
              >
                THAT FAMILIAR STING
              </PillBadge>
              <h1
                style={{
                  margin: "26px 0 0",
                  fontSize: 84,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: "-0.025em",
                  color: THEME.text,
                }}
              >
                Your best work.
                <br />
                <span style={{ color: THEME.coralText }}>
                  Someone else’s crash.
                </span>
              </h1>
              <p
                style={{
                  margin: "28px 0 0",
                  fontSize: 42,
                  fontWeight: 500,
                  color: THEME.textMuted,
                  lineHeight: 1.32,
                }}
              >
                And somehow, you still take the blame.
              </p>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Beat 2 Plate: Real U.S. Navy Warship USS Oscar Austin (DDG-79) */}
      {beat2BgOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat2BgOpacity, zIndex: 1 }}>
          <HeroPlate
            src={ussOscarAustin}
            startFrame={175}
            durationInFrames={SCENE_DURATIONS.warshipBlame - 175}
            startScale={1.02}
            endScale={1.1}
            panX={[0, -24]}
            scrim="left"
            dim={0.34}
          />

          {/* Real Hero Portrait of D. Richard Hipp pinned on right */}
          <div
            style={{
              position: "absolute",
              right: SAFE_16X9.right,
              top: "50%",
              translate: "0px -50%",
              zIndex: 3,
            }}
          >
            <EditorialCutout
              src={richardPortrait}
              caption="D. Richard Hipp"
              subcaption="Spring 2000 · Creator"
              width={480}
              height={540}
              rotateDeg={1.8}
              enterFrame={192}
              objectPosition="center 20%"
              pinColor={THEME.amber}
            />
          </div>

          {/* Left Column Content */}
          <div
            style={{
              position: "absolute",
              top: SAFE_16X9.top,
              bottom: SAFE_16X9.bottom,
              left: SAFE_16X9.left,
              width: 1120,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <div style={{ marginBottom: 28 }}>
              <PillBadge
                accentColor={THEME.cyan}
                textColor={THEME.cyanText}
                enterFrame={184}
                mono
              >
                SPRING 2000 · USS OSCAR AUSTIN (DDG-79)
              </PillBadge>
            </div>

            {/* Sub-beat 2A: Emergency warship context */}
            {introStoryOpacity > 0.01 && (
              <div style={{ opacity: introStoryOpacity }}>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 82,
                    fontWeight: 700,
                    lineHeight: 1.07,
                    letterSpacing: "-0.025em",
                    color: THEME.text,
                  }}
                >
                  Emergency software
                  <br />
                  <span style={{ color: THEME.cyanText }}>
                    for a Navy warship.
                  </span>
                </h2>

                <div
                  style={{
                    marginTop: 34,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "22px 30px",
                    borderRadius: 18,
                    backgroundColor: THEME.cardBg,
                    border: `1.5px solid ${THEME.amber}66`,
                    maxWidth: 960,
                  }}
                >
                  <ShieldAlert size={40} color={THEME.amber} strokeWidth={2.2} />
                  <div
                    style={{
                      fontSize: 36,
                      fontWeight: 600,
                      color: THEME.textMuted,
                      lineHeight: 1.3,
                    }}
                  >
                    Pipe burst in battle → sailors needed{" "}
                    <span style={{ color: THEME.amberText }}>instant answers.</span>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-beat 2B: Red Error Dialog + Richard's real quote */}
            {errorOpacity > 0.01 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
                {/* Retro-editorial Error Dialog */}
                <div
                  style={{
                    opacity: errorOpacity,
                    scale: `${interpolate(errorPopSpring, [0, 1], [0.9, 1])}`,
                    translate: `${shakeX}px 0px`,
                    maxWidth: 960,
                    borderRadius: 18,
                    overflow: "hidden",
                    backgroundColor: "rgba(24, 15, 22, 0.96)",
                    border: `2.5px solid ${THEME.coral}`,
                    boxShadow: "0 26px 64px rgba(244, 63, 94, 0.30)",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "rgba(244, 63, 94, 0.22)",
                      borderBottom: `1.5px solid ${THEME.coral}66`,
                      padding: "16px 26px",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 600,
                      color: THEME.coralText,
                    }}
                  >
                    <AlertOctagon size={32} color={THEME.coral} strokeWidth={2.4} />
                    SYSTEM ERROR · DATABASE SERVER DOWN
                  </div>
                  <div
                    style={{
                      padding: "30px 32px",
                      fontFamily: FONT_MONO,
                      fontSize: 42,
                      fontWeight: 600,
                      color: THEME.text,
                      lineHeight: 1.25,
                    }}
                  >
                    “Can’t connect to database server.”
                  </div>
                </div>

                {/* Human sting + Verified Quote */}
                <div style={{ opacity: notHisOpacity }}>
                  <div
                    style={{
                      fontSize: 36,
                      fontWeight: 600,
                      color: THEME.textMuted,
                    }}
                  >
                    It wasn’t his server. He didn’t even control it.
                  </div>

                  <blockquote
                    style={{
                      margin: "24px 0 0",
                      opacity: quoteOpacity,
                      borderLeft: `5px solid ${THEME.amber}`,
                      paddingLeft: 28,
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        fontSize: 48,
                        fontWeight: 600,
                        fontStyle: "italic",
                        color: THEME.text,
                        lineHeight: 1.28,
                      }}
                    >
                      “
                      <HighlighterBar startFrame={846} duration={24}>
                        We got the blame all the same.
                      </HighlighterBar>
                      ”
                    </p>
                    <footer
                      style={{
                        marginTop: 14,
                        fontFamily: FONT_MONO,
                        fontSize: 28,
                        fontWeight: 600,
                        color: THEME.amberText,
                      }}
                    >
                      — D. Richard Hipp
                    </footer>
                  </blockquote>
                </div>
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
