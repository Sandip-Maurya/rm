import React from "react";
import { Ticket } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import christmasDesk from "../content/assets/a06-1989-christmas-desk.jpg";
import {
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

export const Scene05Christmas1989: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const linesOpacity = interpolate(frame, [158, 180, 412, 438], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const quoteOpacity = interpolate(frame, [422, 448, 636, 662], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ticketProg = spring({
    frame: frame - 650,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const ticketOpacity = interpolate(frame, [650, 672], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ticketRotate = interpolate(ticketProg, [0, 1], [10, -2.5]);
  const ticketScale = interpolate(ticketProg, [0, 1], [0.88, 1]);

  const funLineOpacity = interpolate(frame, [902, 926], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const underlinePct = interpolate(frame, [920, 956], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioB, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={christmasDesk}
        durationInFrames={SCENE_DURATIONS.christmas1989}
        startScale={1.0}
        endScale={1.09}
        panX={[0, 18]}
        scrim="right"
      />

      {/* Right Column Content */}
      <div
        style={{
          position: "absolute",
          top: SAFE_16X9.top,
          bottom: SAFE_16X9.bottom,
          right: SAFE_16X9.right - 24,
          width: 780,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        <div style={{ marginBottom: 30 }}>
          <PillBadge
            accentColor={THEME.amber}
            textColor={THEME.amberText}
            enterFrame={10}
            mono
            style={{ fontSize: 28 }}
          >
            DEC 1989 · CHRISTMAS WEEK
          </PillBadge>
        </div>

        {/* Beat 1: Quiet Freedom */}
        {linesOpacity > 0.01 && (
          <div style={{ opacity: linesOpacity, display: "flex", flexDirection: "column", gap: 20 }}>
            <h1
              style={{
                margin: 0,
                fontSize: 88,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              No meetings.
              <br />
              No committee.
            </h1>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: 42,
                fontWeight: 500,
                color: THEME.amberText,
              }}
            >
              Just a home Mac &amp; one quiet week.
            </p>
          </div>
        )}

        {/* Beat 2: Verified Quote */}
        {quoteOpacity > 0.01 && (
          <blockquote
            style={{
              margin: 0,
              opacity: quoteOpacity,
              borderLeft: `5px solid ${THEME.amber}`,
              paddingLeft: 30,
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 46,
                fontWeight: 600,
                fontStyle: "italic",
                lineHeight: 1.32,
                color: THEME.text,
              }}
            >
              “I remembered all my experience and some of my frustration with ABC…{" "}
              <HighlighterBar startFrame={512} duration={22}>
                So I started typing.
              </HighlighterBar>
              ”
            </p>
            <footer
              style={{
                marginTop: 22,
                fontFamily: FONT_MONO,
                fontSize: 28,
                color: THEME.amberText,
              }}
            >
              — Guido van Rossum (2003)
            </footer>
          </blockquote>
        )}

        {/* Beat 3: Playful Monty Python Ticket */}
        {ticketOpacity > 0.01 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 38 }}>
            <div
              style={{
                opacity: ticketOpacity,
                rotate: `${ticketRotate}deg`,
                scale: `${ticketScale}`,
                backgroundColor: "#EFEADF",
                color: "#0F172A",
                borderRadius: 18,
                padding: "30px 40px",
                border: "3px dashed #B45309",
                boxShadow: "0 28px 60px rgba(0,0,0,0.55)",
                maxWidth: 680,
                marginLeft: 28,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#92400E",
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                }}
              >
                <Ticket size={30} color="#92400E" />
                Monty Python’s Flying Circus
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 96,
                  fontWeight: 700,
                  color: "#0F172A",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.0,
                }}
              >
                PYTHON
              </div>
            </div>

            <div style={{ opacity: funLineOpacity }}>
              <p
                style={{
                  margin: 0,
                  fontSize: 46,
                  fontWeight: 600,
                  color: THEME.text,
                  letterSpacing: "-0.015em",
                }}
              >
                Coding was supposed to feel{" "}
                <span style={{ position: "relative", display: "inline-block" }}>
                  <span style={{ color: THEME.amberText }}>fun again.</span>
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: -4,
                      height: 5,
                      borderRadius: 4,
                      width: `${underlinePct}%`,
                      backgroundColor: THEME.coral,
                    }}
                  />
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
