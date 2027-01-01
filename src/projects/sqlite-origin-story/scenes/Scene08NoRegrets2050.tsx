import React from "react";
import { CalendarClock, Database, Sparkles, Users } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import mascotSunrise from "../content/assets/a08-mascot-sunrise.jpg";
import airbusA350 from "../content/assets/airbus-a350-real.jpg";
import richardPortrait from "../content/assets/richard-hipp-2009-real.jpg";
import sqliteLogo from "../content/assets/sqlite-logo-pd.svg";
import {
  BlueprintBackdrop,
  EditorialCutout,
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

export const Scene08NoRegrets2050: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0-632f): 1T+ DBs, 3 Engineers, $0 VC + Real Airbus A350 2010 -> 2050 pledge
  const beat1Opacity = interpolate(frame, [0, 14, 610, 638], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (630-874f): Real Hero Tribute — D. Richard Hipp & "There are no regrets."
  const beat2Opacity = interpolate(frame, [628, 654, 852, 880], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 (870-1110f): Closing Audience Mirror — Peaceful Clay Mascot at Sunrise
  const beat3Opacity = interpolate(frame, [868, 898], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const line1Op = interpolate(frame, [890, 914], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Op = interpolate(frame, [934, 958], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line3Op = interpolate(frame, [988, 1012], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line3Scale = spring({
    frame: frame - 988,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const timelineWidth = interpolate(frame, [410, 520], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, fontFamily: FONT_SANS }}>
      {/* Beat 1: Real Airbus A350 + Today's Scale & 2010 -> 2050 Pledge */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat1Opacity, zIndex: 1 }}>
          <HeroPlate
            src={airbusA350}
            durationInFrames={640}
            startScale={1.02}
            endScale={1.1}
            panX={[0, -24]}
            scrim="left"
            dim={0.34}
          />

          <div
            style={{
              position: "absolute",
              top: SAFE_16X9.top,
              bottom: SAFE_16X9.bottom,
              left: SAFE_16X9.left,
              right: SAFE_16X9.right,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 34,
              zIndex: 2,
            }}
          >
            {/* Stat Triad */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 440px))",
                gap: 26,
              }}
            >
              <GlassCard accentColor={THEME.cyan} enterFrame={18}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Database size={32} color={THEME.cyan} />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 600,
                      color: THEME.cyanText,
                    }}
                  >
                    ACTIVE TODAY
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 50,
                    fontWeight: 700,
                    color: THEME.text,
                    whiteSpace: "nowrap",
                  }}
                >
                  1 Trillion+
                </div>
              </GlassCard>

              <GlassCard accentColor={THEME.amber} enterFrame={170}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Users size={32} color={THEME.amber} />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 600,
                      color: THEME.amberText,
                    }}
                  >
                    CORE TEAM
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 50,
                    fontWeight: 700,
                    color: THEME.text,
                    whiteSpace: "nowrap",
                  }}
                >
                  ~3 Engineers
                </div>
              </GlassCard>

              <GlassCard accentColor={THEME.emerald} enterFrame={256}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Sparkles size={32} color={THEME.emerald} />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 600,
                      color: THEME.emeraldText,
                    }}
                  >
                    VENTURE CAPITAL
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 50,
                    fontWeight: 700,
                    color: THEME.text,
                    whiteSpace: "nowrap",
                  }}
                >
                  $0 · No Hype
                </div>
              </GlassCard>
            </div>

            {/* 2010 Airbus -> 2050 Longevity Pledge Card */}
            <GlassCard
              accentColor={THEME.cyan}
              enterFrame={354}
              style={{
                maxWidth: 1180,
                padding: "34px 42px",
                border: `2px solid ${THEME.cyan}88`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <CalendarClock size={38} color={THEME.cyan} />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 32,
                      fontWeight: 700,
                      color: THEME.cyanText,
                    }}
                  >
                    2010 AIRBUS REQUEST → 2050 PROMISE
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "rgba(248, 250, 252, 0.96)",
                    padding: "8px 18px",
                    borderRadius: 12,
                  }}
                >
                  <Img src={sqliteLogo} style={{ height: 42, width: "auto" }} />
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  fontSize: 44,
                  fontWeight: 600,
                  color: THEME.text,
                  lineHeight: 1.28,
                }}
              >
                Supported all the way to{" "}
                <span style={{ color: THEME.amberText }}>2050</span> — so even your
                grandchildren can open your files.
              </div>

              {/* Clean 2000 -> 2010 -> 2050 progress track */}
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: THEME.textMuted }}>2000</span>
                <div
                  style={{
                    flex: 1,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "rgba(148, 163, 184, 0.25)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${timelineWidth}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${THEME.cyan}, ${THEME.amber})`,
                      borderRadius: 999,
                    }}
                  />
                </div>
                <span style={{ color: THEME.amberText }}>2050</span>
              </div>
            </GlassCard>
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 2: Hero Tribute — Real D. Richard Hipp Portrait + "There are no regrets." */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat2Opacity, zIndex: 2 }}>
          <BlueprintBackdrop
            tone="editorial"
            accentGlow="rgba(245, 158, 11, 0.16)"
          />

          <AbsoluteFill
            style={{
              padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 80,
              zIndex: 2,
            }}
          >
            <EditorialCutout
              src={richardPortrait}
              caption="D. Richard Hipp"
              subcaption="Creator of SQLite"
              width={520}
              height={590}
              rotateDeg={-1.5}
              enterFrame={636}
              objectPosition="center 20%"
              pinColor={THEME.amber}
            />

            <div style={{ maxWidth: 960 }}>
              <PillBadge
                accentColor={THEME.amber}
                textColor={THEME.amberText}
                enterFrame={642}
                mono
              >
                WALKING AWAY FROM HUGE BUYOUTS
              </PillBadge>

              <blockquote
                style={{
                  margin: "34px 0 0",
                  borderLeft: `6px solid ${THEME.amber}`,
                  paddingLeft: 36,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: 82,
                    fontWeight: 700,
                    lineHeight: 1.12,
                    letterSpacing: "-0.025em",
                    color: THEME.text,
                  }}
                >
                  “
                  <HighlighterBar startFrame={790} duration={26}>
                    There are no regrets.
                  </HighlighterBar>
                  ”
                </p>
              </blockquote>

              <p
                style={{
                  margin: "30px 0 0",
                  fontSize: 38,
                  fontWeight: 500,
                  color: THEME.textMuted,
                  lineHeight: 1.35,
                }}
              >
                Built with quiet craft. Shared freely with the world.
              </p>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* Beat 3: Closing Audience Mirror — Peaceful Clay Mascot at Sunrise */}
      {beat3Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat3Opacity, zIndex: 3 }}>
          <HeroPlate
            src={mascotSunrise}
            startFrame={868}
            durationInFrames={SCENE_DURATIONS.noRegrets2050 - 868}
            startScale={1.06}
            endScale={1.0}
            scrim="top"
            dim={0.08}
          />

          {/* Clean Upper Half Inspirational Lines (leaving peaceful mascot clear below) */}
          <div
            style={{
              position: "absolute",
              top: SAFE_16X9.top + 16,
              left: SAFE_16X9.left,
              right: SAFE_16X9.right,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 18,
              zIndex: 2,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: THEME.amberText,
                textTransform: "uppercase",
                opacity: line1Op,
              }}
            >
              When Your Hard Season Hits
            </div>

            <div
              style={{
                fontSize: 78,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.08,
                color: THEME.text,
                opacity: line1Op,
              }}
            >
              Keep building.
            </div>

            <div
              style={{
                fontSize: 52,
                fontWeight: 600,
                color: THEME.textMuted,
                opacity: line2Op,
              }}
            >
              Care about the unseen details.
            </div>

            <div
              style={{
                marginTop: 6,
                fontSize: 64,
                fontWeight: 700,
                color: THEME.amberText,
                opacity: line3Op,
                scale: `${interpolate(line3Scale, [0, 1], [0.94, 1])}`,
              }}
            >
              Share generously.
            </div>
          </div>

          {/* Subtle bottom-right year anchor */}
          <div
            style={{
              position: "absolute",
              bottom: 42,
              right: SAFE_16X9.right,
              zIndex: 2,
              opacity: line3Op,
            }}
          >
            <PillBadge
              accentColor={THEME.amber}
              textColor={THEME.amberText}
              enterFrame={1000}
              mono
            >
              SQLite · 2000 → 2050
            </PillBadge>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
