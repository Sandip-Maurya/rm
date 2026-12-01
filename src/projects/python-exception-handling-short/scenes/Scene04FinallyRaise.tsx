import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { VerticalCodeCard } from "../components/VerticalCodeCard";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import { SHORT_SNIPPETS } from "../content/snippets";

export const Scene04FinallyRaise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isRaisePhase = frame >= 162;

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const traceSpring = spring({
    frame: frame - 285,
    fps,
    config: { damping: 15, mass: 0.6, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        paddingTop: SAFE_ZONE.top,
        paddingBottom: SAFE_ZONE.bottom,
        paddingLeft: SAFE_ZONE.left,
        paddingRight: SAFE_ZONE.right,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <VerticalBackdrop accentColor={isRaisePhase ? THEME.violet : THEME.pythonYellow} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          textAlign: "center",
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-18, 0])}px)`,
        }}
      >
        <FixBadge
          label={isRaisePhase ? "FIX 03B • FAIL WITH CONTEXT" : "FIX 03A • GUARANTEED CLEANUP"}
          color={isRaisePhase ? THEME.violet : THEME.pythonYellow}
          delay={0}
        />
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 78,
            fontWeight: 900,
            color: THEME.text,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
          }}
        >
          {isRaisePhase ? (
            <>
              Chain Context With{" "}
              <span style={{ fontFamily: FONT.mono, color: THEME.violet }}>from err</span>
            </>
          ) : (
            <>
              Clean Up Inside{" "}
              <span style={{ fontFamily: FONT.mono, color: THEME.pythonYellow }}>finally:</span>
            </>
          )}
        </div>
      </div>

      {/* Code card swaps cleanly between finally and raise from */}
      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        {!isRaisePhase ? (
          <VerticalCodeCard
            snippet={SHORT_SNIPPETS.finallyBlock}
            enterDelay={8}
            activeLines={frame < 75 ? [2, 3] : [4, 5]}
            fontSize={39}
          />
        ) : (
          <VerticalCodeCard
            snippet={SHORT_SNIPPETS.raiseChain}
            enterDelay={162}
            activeLines={frame < 246 ? [1] : frame < 335 ? [2, 3] : [2, 3, 4]}
            fontSize={38}
          />
        )}
      </div>

      {/* Bottom Pill / Traceback Box */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        {!isRaisePhase ? (
          <FixBadge
            label="✅ ALWAYS RUNS — EVEN ON RETURN"
            color={THEME.emerald}
            delay={115}
            pulse
          />
        ) : (
          <div
            style={{
              width: "100%",
              padding: "26px 30px",
              borderRadius: 22,
              backgroundColor: "#0B1020",
              border: `2px solid ${THEME.violet}88`,
              fontFamily: FONT.mono,
              fontSize: 29,
              lineHeight: 1.55,
              opacity: traceSpring,
              transform: `translateY(${interpolate(traceSpring, [0, 1], [16, 0])}px)`,
            }}
          >
            <div style={{ color: THEME.coral }}>ValueError: invalid literal</div>
            <div style={{ color: "#E9D5FF", fontWeight: 700, marginTop: 6 }}>
              ↳ Root cause kept in ConfigError!
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
