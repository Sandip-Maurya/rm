import React from "react";
import { Bug, Clock, Plane, ShieldCheck } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import midnightDevotion from "../content/assets/a07-midnight-devotion.jpg";
import { GlassCard, HeroPlate, PillBadge } from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

const BUG_ITEMS = [
  { id: "#108", label: "Crash on low memory", enter: 136 },
  { id: "#241", label: "Android lock timeout", enter: 174 },
  { id: "#392", label: "Daily inbox flood…", enter: 212 },
];

export const Scene07YearNobodySaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0-436f): Android 2008 bug flood & choosing the hardest road
  const beat1Opacity = interpolate(frame, [0, 14, 418, 444], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (440-1065f): Aviation-grade testing, 12-hour days, 100% coverage -> bugs stopped
  const beat2Opacity = interpolate(frame, [438, 462], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const coveragePct = Math.round(
    interpolate(frame, [520, 938], [18, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }),
  );

  const bugsStoppedProg = spring({
    frame: frame - 946,
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const bugsStoppedOp = interpolate(frame, [944, 964], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioA, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={midnightDevotion}
        durationInFrames={SCENE_DURATIONS.yearNobodySaw}
        startScale={1.0}
        endScale={1.09}
        panX={[0, -20]}
        scrim="left"
        dim={0.14}
      />

      {/* Left Column Content */}
      <div
        style={{
          position: "absolute",
          top: SAFE_16X9.top,
          bottom: SAFE_16X9.bottom,
          left: SAFE_16X9.left,
          width: 1000,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <PillBadge
            accentColor={coveragePct >= 100 ? THEME.emerald : THEME.coral}
            textColor={coveragePct >= 100 ? THEME.emeraldText : THEME.coralText}
            enterFrame={4}
            mono
          >
            2008 – 2009 · THE YEAR NOBODY SAW
          </PillBadge>
        </div>

        {/* Beat 1: Android Bug Flood & Hardest Road */}
        {beat1Opacity > 0.01 && (
          <div style={{ opacity: beat1Opacity }}>
            <h1
              style={{
                margin: 0,
                fontSize: 80,
                fontWeight: 700,
                lineHeight: 1.07,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              Android shipped.
              <br />
              <span style={{ color: THEME.coralText }}>
                Bug reports poured in daily.
              </span>
            </h1>

            <div
              style={{
                marginTop: 34,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                maxWidth: 820,
              }}
            >
              {BUG_ITEMS.map((bug) => (
                <GlassCard
                  key={bug.id}
                  accentColor={THEME.coral}
                  enterFrame={bug.enter}
                  style={{
                    padding: "16px 26px",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <Bug size={32} color={THEME.coral} strokeWidth={2.2} />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 30,
                      fontWeight: 700,
                      color: THEME.coralText,
                    }}
                  >
                    {bug.id}
                  </span>
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 600,
                      color: THEME.text,
                    }}
                  >
                    {bug.label}
                  </span>
                </GlassCard>
              ))}
            </div>

            <div
              style={{
                marginTop: 30,
                fontSize: 38,
                fontWeight: 600,
                color: THEME.amberText,
                opacity: interpolate(frame, [354, 376], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              He gave it away for free. He chose the hardest road.
            </div>
          </div>
        )}

        {/* Beat 2: Aviation-Grade Testing & 12-Hour Grind -> 100% Calm */}
        {beat2Opacity > 0.01 && (
          <div style={{ opacity: beat2Opacity, display: "flex", flexDirection: "column", gap: 28 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 16,
                fontFamily: FONT_MONO,
                fontSize: 32,
                fontWeight: 600,
                color: THEME.cyanText,
              }}
            >
              <Plane size={36} color={THEME.cyan} />
              DO-178B COMMERCIAL AIRPLANE STANDARD
            </div>

            {/* Two Grit Stat Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                maxWidth: 920,
              }}
            >
              <GlassCard accentColor={THEME.amber} enterFrame={690}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Clock size={34} color={THEME.amber} />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 600,
                      color: THEME.amberText,
                    }}
                  >
                    2008 – 2009
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 48,
                    fontWeight: 700,
                    color: THEME.text,
                    whiteSpace: "nowrap",
                  }}
                >
                  12-Hour Days
                </div>
              </GlassCard>

              <GlassCard accentColor={THEME.amber} enterFrame={740}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 600,
                    color: THEME.amberText,
                  }}
                >
                  FOR NEARLY A YEAR
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 48,
                    fontWeight: 700,
                    color: THEME.text,
                    whiteSpace: "nowrap",
                  }}
                >
                  60-Hour Weeks
                </div>
              </GlassCard>
            </div>

            {/* Emerald Test Coverage Progress Bar */}
            <GlassCard
              accentColor={THEME.emerald}
              enterFrame={490}
              style={{ maxWidth: 920, border: `2px solid ${THEME.emerald}88` }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 600,
                    color: THEME.text,
                  }}
                >
                  Every Single Code Path Tested
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 40,
                    fontWeight: 700,
                    color: THEME.emeraldText,
                  }}
                >
                  {coveragePct}%
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: 22,
                  borderRadius: 999,
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  border: "1px solid rgba(148, 163, 184, 0.28)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${coveragePct}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${THEME.cyan}, ${THEME.emerald})`,
                  }}
                />
              </div>
            </GlassCard>

            {/* Earned Resolution: Bug Reports Stopped */}
            <div
              style={{
                opacity: bugsStoppedOp,
                scale: `${interpolate(bugsStoppedProg, [0, 1], [0.92, 1])}`,
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
                padding: "20px 36px",
                borderRadius: 18,
                backgroundColor: "rgba(6, 40, 32, 0.92)",
                border: `2px solid ${THEME.emerald}`,
                boxShadow: "0 20px 48px rgba(16, 185, 129, 0.25)",
                maxWidth: 920,
              }}
            >
              <ShieldCheck size={44} color={THEME.emerald} strokeWidth={2.4} />
              <div
                style={{
                  fontSize: 42,
                  fontWeight: 700,
                  color: THEME.emeraldText,
                }}
              >
                Then one day… the bug reports stopped.
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
