import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FixBadge } from "../components/FixBadge";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

const LINE_1_CMD = "42 * 10";
const LINE_2_CMD = "_ + 80";

export const Scene04Repl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const cardSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, mass: 0.65, stiffness: 120 },
  });

  // Practice 07 Terminal Typewriter pacing synced to "in the Python REPL, underscore grabs your very last result!"
  const chars1 = Math.floor(
    interpolate(frame, [16, 46], [0, LINE_1_CMD.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const showOut1 = frame >= 58;

  const showPrompt2 = frame >= 95;
  const chars2 = Math.floor(
    interpolate(frame, [105, 145], [0, LINE_2_CMD.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const showOut2 = frame >= 160;

  const tipSpring = spring({
    frame: frame - 115,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
  });

  const typed2 = LINE_2_CMD.slice(0, chars2);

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
      <VerticalBackdrop accentColor={THEME.amber} />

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
          translate: `0px ${interpolate(headerSpring, [0, 1], [-18, 0])}px`,
        }}
      >
        <FixBadge label="03 • PYTHON SHELL SECRET" color={THEME.amber} delay={0} />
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
          REPL <span style={{ color: THEME.amber }}>Last Result</span>
        </div>
      </div>

      {/* Practice 07 Typewriter REPL Terminal */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          backgroundColor: "#070B14",
          border: `2px solid ${THEME.amber}77`,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
          opacity: cardSpring,
          translate: `0px ${interpolate(cardSpring, [0, 1], [30, 0])}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
            backgroundColor: "rgba(30, 41, 59, 0.85)",
            borderBottom: `1px solid ${THEME.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
            <span style={{ marginLeft: 10, fontFamily: FONT.mono, fontSize: 25, fontWeight: 700, color: THEME.textSecondary }}>
              python3 (REPL)
            </span>
          </div>
          <span style={{ fontFamily: FONT.mono, fontSize: 21, fontWeight: 800, color: THEME.amber }}>
            SHELL
          </span>
        </div>

        <div
          style={{
            padding: "32px 28px",
            fontFamily: FONT.mono,
            fontSize: 44,
            fontWeight: 700,
            lineHeight: 1.7,
            minHeight: 330,
          }}
        >
          <div>
            <span style={{ color: THEME.amber }}>{">>> "}</span>
            <span style={{ color: THEME.text }}>{LINE_1_CMD.slice(0, chars1)}</span>
            {!showOut1 && Math.floor(frame / 10) % 2 === 0 && (
              <span style={{ color: THEME.pythonYellow }}>▌</span>
            )}
          </div>

          {showOut1 && (
            <div style={{ color: THEME.pythonBlue, fontWeight: 900 }}>420</div>
          )}

          {showPrompt2 && (
            <div style={{ marginTop: 12 }}>
              <span style={{ color: THEME.amber }}>{">>> "}</span>
              {typed2.startsWith("_") ? (
                <>
                  <span
                    style={{
                      color: THEME.pythonYellow,
                      fontWeight: 900,
                      backgroundColor: "rgba(250, 204, 21, 0.2)",
                      padding: "2px 8px",
                      borderRadius: 8,
                    }}
                  >
                    _
                  </span>
                  <span style={{ color: THEME.text }}>{typed2.slice(1)}</span>
                </>
              ) : (
                <span style={{ color: THEME.text }}>{typed2}</span>
              )}
              {!showOut2 && Math.floor(frame / 10) % 2 === 0 && (
                <span style={{ color: THEME.pythonYellow }}>▌</span>
              )}
            </div>
          )}

          {showOut2 && (
            <div style={{ color: THEME.emerald, fontWeight: 900 }}>500</div>
          )}
        </div>
      </div>

      {/* Bottom Insight Pill */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "24px 28px",
          borderRadius: 22,
          backgroundColor: "rgba(30, 20, 10, 0.88)",
          border: `2px solid ${THEME.amber}88`,
          textAlign: "center",
          opacity: tipSpring,
          translate: `0px ${interpolate(tipSpring, [0, 1], [18, 0])}px`,
        }}
      >
        <div style={{ fontFamily: FONT.sans, fontSize: 34, fontWeight: 800, color: "#FDE68A" }}>
          ⚡ _ holds your last expression (420)
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT.sans, fontSize: 26, color: THEME.textSecondary }}>
          No variable assignment needed in interactive mode.
        </div>
      </div>
    </AbsoluteFill>
  );
};
