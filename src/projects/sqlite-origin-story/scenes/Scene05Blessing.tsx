import React from "react";
import { HeartHandshake, Lock } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import blessingPaper from "../content/assets/a05-2001-blessing-paper.jpg";
import richardPortrait from "../content/assets/richard-hipp-2009-real.jpg";
import {
  EditorialCutout,
  GlassCard,
  HeroPlate,
  HighlighterBar,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  FONT_SERIF,
  SAFE_16X9,
  SCENE_DURATIONS,
  THEME,
} from "../constants";

export const Scene05Blessing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (0-322f): Months of unpaid effort -> most quit or lock behind paywall
  const beat1Opacity = interpolate(frame, [0, 14, 300, 326], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const strikeWidth = interpolate(frame, [268, 294], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Beat 2 (324-885f): Public Domain + Sept 15, 2001 Blessing + real D. Richard Hipp portrait
  const beat2Opacity = interpolate(frame, [322, 348], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const paperCardProg = spring({
    frame: frame - 350,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const line1Op = interpolate(frame, [555, 578], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Op = interpolate(frame, [642, 668], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line3Op = interpolate(frame, [724, 750], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgEditorialC, fontFamily: FONT_SANS }}>
      <HeroPlate
        src={blessingPaper}
        durationInFrames={SCENE_DURATIONS.blessing}
        startScale={1.02}
        endScale={1.08}
        panX={[-14, 14]}
        scrim="radial"
        dim={0.42}
      />

      {/* Beat 1: The temptation to quit or lock it behind a paywall */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2,
            opacity: beat1Opacity,
          }}
        >
          <GlassCard
            accentColor={THEME.amber}
            enterFrame={6}
            style={{
              maxWidth: 1260,
              padding: "48px 60px",
              textAlign: "center",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              Months of unpaid effort.
              <br />
              <span style={{ color: THEME.coralText }}>Walked right past.</span>
            </h1>

            <div
              style={{
                marginTop: 42,
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
                padding: "20px 38px",
                borderRadius: 16,
                backgroundColor: "rgba(30, 14, 20, 0.92)",
                border: `2px solid ${THEME.coral}88`,
                position: "relative",
                opacity: interpolate(frame, [204, 224], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <Lock size={34} color={THEME.coral} strokeWidth={2.3} />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 36,
                  fontWeight: 600,
                  color: THEME.coralText,
                }}
              >
                QUIT · OR LOCK BEHIND A PAYWALL
              </span>
              {/* Crisp red strikethrough line */}
              <div
                style={{
                  position: "absolute",
                  left: 22,
                  right: 22,
                  top: "50%",
                  height: 6,
                  width: `calc((100% - 44px) * ${strikeWidth / 100})`,
                  backgroundColor: THEME.coral,
                  borderRadius: 4,
                  translate: "0px -50%",
                }}
              />
            </div>
          </GlassCard>
        </AbsoluteFill>
      )}

      {/* Beat 2: Public Domain & Verbatim Sept 15, 2001 Blessing + Real Richard Hipp Portrait */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 56,
            zIndex: 2,
            opacity: beat2Opacity,
          }}
        >
          {/* Left: Real D. Richard Hipp editorial portrait giving full creator credit */}
          <div style={{ flexShrink: 0 }}>
            <EditorialCutout
              src={richardPortrait}
              caption="D. Richard Hipp"
              subcaption="Sept 15, 2001"
              width={470}
              height={530}
              rotateDeg={-2.2}
              enterFrame={332}
              objectPosition="center 20%"
              pinColor={THEME.emerald}
            />
          </div>

          {/* Right: Warm Sunlit Archival Blessing Card */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div>
              <PillBadge
                accentColor={THEME.emerald}
                textColor={THEME.emeraldText}
                enterFrame={356}
                mono
              >
                <HeartHandshake size={30} color={THEME.emerald} />
                SEPT 15, 2001 · PUBLIC DOMAIN
              </PillBadge>
            </div>

            <div
              style={{
                backgroundColor: THEME.paper,
                color: THEME.ink,
                borderRadius: 16,
                padding: "46px 54px",
                border: "2px solid rgba(180, 83, 9, 0.34)",
                boxShadow:
                  "0 30px 70px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255,255,255,0.8)",
                scale: `${interpolate(paperCardProg, [0, 1], [0.95, 1])}`,
                translate: `0px ${interpolate(paperCardProg, [0, 1], [24, 0])}px`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 600,
                  color: "#78350F",
                  opacity: line1Op,
                  marginBottom: 26,
                }}
              >
                /* In place of a legal notice, a blessing:
              </div>

              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 50,
                  fontWeight: 700,
                  lineHeight: 1.38,
                  color: "#0F172A",
                  opacity: line2Op,
                }}
              >
                “
                <HighlighterBar
                  startFrame={660}
                  duration={26}
                  color="rgba(253, 224, 71, 0.65)"
                >
                  May you do good and not evil.
                </HighlighterBar>
              </div>

              <div
                style={{
                  marginTop: 22,
                  fontFamily: FONT_SERIF,
                  fontSize: 50,
                  fontWeight: 700,
                  lineHeight: 1.38,
                  color: "#0F172A",
                  opacity: line3Op,
                }}
              >
                <HighlighterBar
                  startFrame={746}
                  duration={32}
                  color="rgba(253, 224, 71, 0.65)"
                >
                  Share freely,
                </HighlighterBar>{" "}
                never taking more than you give.”
              </div>

              <div
                style={{
                  marginTop: 26,
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 600,
                  color: "#475569",
                  opacity: line3Op,
                }}
              >
                */ — SQLite Source Code Header · Free Forever
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
