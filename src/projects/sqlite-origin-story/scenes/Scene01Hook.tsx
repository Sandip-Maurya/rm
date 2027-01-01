import React from "react";
import {
  AlertTriangle,
  Globe,
  Image as ImageIcon,
  MessageSquare,
  Plane,
  Wallet,
} from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import duskPhone from "../content/assets/a01a-dusk-phone.jpg";
import dataConstellation from "../content/assets/a01a-data-constellation.jpg";
import richardPortrait from "../content/assets/richard-hipp-2009-real.jpg";
import { SqliteBrandMark } from "../components/SqliteBrandMark";
import {
  GlassCard,
  HeroPlate,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  SAFE_16X9,
  THEME,
} from "../constants";

const EVERYDAY_APPS = [
  { label: "Messages", Icon: MessageSquare, color: THEME.cyan, enter: 62 },
  { label: "Photos", Icon: ImageIcon, color: THEME.teal, enter: 88 },
  { label: "Browser", Icon: Globe, color: THEME.amber, enter: 114 },
  { label: "Planes", Icon: Plane, color: THEME.emerald, enter: 140 },
];

/**
 * Scene 1 — 3-Beat Cinema Hook (915f)
 * Beat 1 (0–204f): Dusk phone close-up + floating everyday app pills
 * Beat 2 (204–536f): Dark-studio orbital data core + 1 TRILLION+ + seamless SQLite mark
 * Beat 3 (536–915f): Warm amber tension teasing Year 2000 + real Richard Hipp portrait + two blows
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat opacities with crisp cross-cuts matching spoken pauses
  const beat1Opacity = interpolate(frame, [0, 12, 190, 208], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beat2Opacity = interpolate(frame, [200, 218, 520, 540], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beat3Opacity = interpolate(frame, [532, 554], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 counter animation (0.1 -> 1 TRILLION+)
  const counterProgress = interpolate(frame, [214, 294], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const counterVal = Math.max(0.1, counterProgress).toFixed(1);
  const counterDisplay =
    counterProgress >= 0.99 ? "1 TRILLION+" : `${counterVal} TRILLION`;

  const sqliteReveal = spring({
    frame: frame - 355,
    fps,
    config: { damping: 18, stiffness: 130 },
  });
  const sqliteOpacity = interpolate(frame, [355, 372], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const neverHeardOpacity = interpolate(frame, [440, 464], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 portrait entry
  const portraitProg = spring({
    frame: frame - 562,
    fps,
    config: { damping: 20, stiffness: 110 },
  });
  const portraitOpacity = interpolate(frame, [558, 582], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const yearWatermarkX = interpolate(frame, [532, 915], [30, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, fontFamily: FONT_SANS }}>
      {/* ================= BEAT 1: DUSK PHONE CINEMA PLATE ================= */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat1Opacity, zIndex: 1 }}>
          <HeroPlate
            src={duskPhone}
            durationInFrames={215}
            startScale={1.0}
            endScale={1.07}
            panX={[0, -18]}
            scrim="left"
            dim={0.06}
            objectPosition="right center"
          />

          {/* Soft ambient cyan/amber glow pulsing behind the phone */}
          <AbsoluteFill
            style={{
              background:
                "radial-gradient(circle at 69% 48%, rgba(56, 189, 248, 0.14), rgba(245, 158, 11, 0.08) 28%, transparent 56%)",
              zIndex: 1,
              pointerEvents: "none",
            }}
          />

          {/* Subtle floating icon pills left + hero headline */}
          <AbsoluteFill
            style={{
              padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <div style={{ maxWidth: 920 }}>
              <PillBadge
                accentColor={THEME.cyan}
                textColor={THEME.cyanText}
                enterFrame={4}
                mono
              >
                RIGHT IN YOUR HAND
              </PillBadge>

              <h1
                style={{
                  margin: "28px 0 0",
                  fontSize: 94,
                  fontWeight: 700,
                  lineHeight: 1.04,
                  letterSpacing: "-0.025em",
                  color: THEME.text,
                  textShadow: "0 18px 48px rgba(0, 0, 0, 0.55)",
                }}
              >
                Look at the phone
                <br />
                <span style={{ color: THEME.cyanText }}>in your hand.</span>
              </h1>

              <div
                style={{
                  marginTop: 48,
                  display: "grid",
                  gridTemplateColumns: "repeat(2, max-content)",
                  gap: 22,
                }}
              >
                {EVERYDAY_APPS.map(({ label, Icon, color, enter }) => {
                  const prog = spring({
                    frame: frame - enter,
                    fps,
                    config: { damping: 16, stiffness: 150 },
                  });
                  const op = interpolate(frame, [enter, enter + 12], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  return (
                    <div
                      key={label}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 16,
                        padding: "18px 34px",
                        borderRadius: 999,
                        backgroundColor: "rgba(15, 23, 42, 0.84)",
                        border: `1.5px solid ${color}77`,
                        boxShadow: `0 16px 36px rgba(0,0,0,0.48), 0 0 24px ${color}1A`,
                        backdropFilter: "blur(12px)",
                        fontSize: 36,
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        color: THEME.text,
                        opacity: op,
                        scale: `${interpolate(prog, [0, 1], [0.88, 1])}`,
                      }}
                    >
                      <Icon size={34} color={color} strokeWidth={2.2} />
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </AbsoluteFill>

          {/* Subtle glowing connector arcs pointing toward the phone */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              pointerEvents: "none",
              opacity: interpolate(frame, [105, 130], [0, 0.72], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <path
              d="M 650 660 Q 900 570 1125 495"
              fill="none"
              stroke={THEME.cyan}
              strokeWidth={3}
              strokeDasharray="10 12"
              strokeDashoffset={-(frame * 1.5)}
              strokeLinecap="round"
            />
            <path
              d="M 650 755 Q 920 690 1140 545"
              fill="none"
              stroke={THEME.amber}
              strokeWidth={3}
              strokeDasharray="10 12"
              strokeDashoffset={-(frame * 1.3)}
              strokeLinecap="round"
            />
            <circle cx={1125} cy={495} r={7} fill={THEME.cyan} />
            <circle cx={1140} cy={545} r={7} fill={THEME.amber} />
          </svg>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 2: GLOBAL DATA CONSTELLATION ================= */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat2Opacity, zIndex: 1 }}>
          <HeroPlate
            src={dataConstellation}
            startFrame={200}
            durationInFrames={345}
            startScale={1.0}
            endScale={1.09}
            panX={[12, -16]}
            scrim="left"
            dim={0.04}
            objectPosition="right center"
          />

          <AbsoluteFill
            style={{
              padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <div style={{ maxWidth: 980 }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: THEME.cyanText,
                  textTransform: "uppercase",
                }}
              >
                Active Worldwide Today
              </div>

              <div
                style={{
                  marginTop: 14,
                  fontSize: 118,
                  fontWeight: 700,
                  lineHeight: 0.98,
                  letterSpacing: "-0.03em",
                  color: THEME.text,
                  textShadow: "0 18px 60px rgba(56, 189, 248, 0.25)",
                }}
              >
                {counterDisplay}
              </div>

              <div
                style={{
                  marginTop: 16,
                  fontSize: 44,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: THEME.textMuted,
                }}
              >
                databases running across the planet
              </div>

              {/* Sleek dark-integrated SQLite feather mark (NO white box!) */}
              <div
                style={{
                  marginTop: 48,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 34,
                  padding: "24px 40px",
                  borderRadius: 24,
                  backgroundColor: "rgba(9, 13, 22, 0.78)",
                  border: `1.5px solid ${THEME.cyan}66`,
                  boxShadow:
                    "0 24px 64px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255,255,255,0.08)",
                  backdropFilter: "blur(14px)",
                  opacity: sqliteOpacity,
                  scale: `${interpolate(sqliteReveal, [0, 1], [0.92, 1])}`,
                }}
              >
                <SqliteBrandMark size={84} />
                <div
                  style={{
                    borderLeft: "1.5px solid rgba(148, 163, 184, 0.34)",
                    paddingLeft: 30,
                    fontFamily: FONT_MONO,
                    fontSize: 30,
                    fontWeight: 600,
                    color: THEME.cyanText,
                    whiteSpace: "nowrap",
                  }}
                >
                  One Tiny Engine
                </div>
              </div>

              <p
                style={{
                  margin: "42px 0 0",
                  fontSize: 40,
                  fontWeight: 600,
                  color: THEME.amberText,
                  letterSpacing: "-0.01em",
                  opacity: neverHeardOpacity,
                }}
              >
                Most people have never even heard its name.
              </p>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 3: AMBER TENSION · YEAR 2000 & HERO ================= */}
      {beat3Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: beat3Opacity,
            backgroundColor: "#0D0B0A",
            zIndex: 1,
            overflow: "hidden",
          }}
        >
          {/* Warm editorial amber atmospheric wash */}
          <AbsoluteFill
            style={{
              background: `
                radial-gradient(circle at 74% 48%, rgba(245, 158, 11, 0.24), transparent 52%),
                radial-gradient(circle at 18% 72%, rgba(244, 63, 94, 0.16), transparent 46%),
                linear-gradient(135deg, #0B0D14 0%, #15100D 52%, #0B0C10 100%)
              `,
              zIndex: 0,
            }}
          />

          {/* Subtle dark architectural grid */}
          <AbsoluteFill
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(253, 230, 138, 0.04) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(253, 230, 138, 0.04) 1px, transparent 1px)
              `,
              backgroundSize: "84px 84px",
              zIndex: 0,
            }}
          />

          {/* Giant subtle ghost year watermark */}
          <div
            style={{
              position: "absolute",
              top: 38,
              left: 88,
              fontFamily: FONT_SERIF,
              fontSize: 280,
              fontWeight: 700,
              color: "rgba(253, 230, 138, 0.055)",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              translate: `${yearWatermarkX}px 0px`,
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            2000
          </div>

          <AbsoluteFill
            style={{
              padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 64,
              zIndex: 2,
            }}
          >
            {/* Left column: Year 2000 + Two human blows */}
            <div style={{ flex: 1, maxWidth: 960 }}>
              <PillBadge
                accentColor={THEME.amber}
                textColor={THEME.amberText}
                enterFrame={560}
                mono
              >
                YEAR 2000 · NO SILICON VALLEY GIANT
              </PillBadge>

              <h2
                style={{
                  margin: "28px 0 0",
                  fontSize: 84,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: "-0.025em",
                  color: THEME.text,
                }}
              >
                Born from two feelings
                <br />
                <span style={{ color: THEME.amberText }}>we all know.</span>
              </h2>

              <div
                style={{
                  marginTop: 46,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <GlassCard
                  accentColor={THEME.coral}
                  enterFrame={690}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    padding: "28px 34px",
                    backgroundColor: "rgba(28, 14, 18, 0.88)",
                  }}
                >
                  <AlertTriangle
                    size={42}
                    color={THEME.coral}
                    strokeWidth={2.2}
                    style={{ flexShrink: 0 }}
                  />
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 600,
                      color: THEME.coralText,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Blamed for someone else’s crash
                  </div>
                </GlassCard>

                <GlassCard
                  accentColor={THEME.amber}
                  enterFrame={780}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    padding: "28px 34px",
                    backgroundColor: "rgba(28, 20, 12, 0.88)",
                  }}
                >
                  <Wallet
                    size={42}
                    color={THEME.amber}
                    strokeWidth={2.2}
                    style={{ flexShrink: 0 }}
                  />
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 600,
                      color: THEME.amberText,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Suddenly losing your paycheck
                  </div>
                </GlassCard>
              </div>
            </div>

            {/* Right column: Framed cinema portrait of D. Richard Hipp */}
            <div
              style={{
                width: 560,
                flexShrink: 0,
                borderRadius: 28,
                overflow: "hidden",
                border: `2px solid ${THEME.amber}99`,
                backgroundColor: "#14110F",
                boxShadow:
                  "0 36px 90px rgba(0, 0, 0, 0.68), 0 0 60px rgba(245, 158, 11, 0.16)",
                opacity: portraitOpacity,
                scale: `${interpolate(portraitProg, [0, 1], [0.94, 1])}`,
                translate: `0px ${interpolate(portraitProg, [0, 1], [26, 0])}px`,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 620,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <Img
                  src={richardPortrait}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "42% 16%",
                    scale: "1.92",
                    transformOrigin: "42% 20%",
                    filter: "contrast(1.06) saturate(0.86) sepia(0.14) brightness(0.90)",
                  }}
                />
                {/* Warm bottom & subtle top gradient fade into cinema frame */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(0deg, rgba(16, 12, 10, 0.96) 0%, rgba(16, 12, 10, 0.35) 28%, transparent 56%, rgba(20, 14, 10, 0.30) 100%)",
                  }}
                />
              </div>

              <div
                style={{
                  padding: "24px 32px 30px",
                  backgroundColor: "#100C0A",
                  borderTop: `1px solid ${THEME.amber}44`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_SERIF,
                    fontSize: 42,
                    fontWeight: 700,
                    color: THEME.text,
                    letterSpacing: "-0.01em",
                  }}
                >
                  D. Richard Hipp
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 600,
                    color: THEME.amberText,
                  }}
                >
                  CREATOR · SQLITE (2000)
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
