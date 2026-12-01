import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { CalloutCard } from "../components/CalloutCard";
import { CodePanel } from "../components/CodePanel";
import { SceneHeader } from "../components/SceneHeader";
import { FONT, THEME } from "../constants";
import { SNIPPETS } from "../content/snippets";

const PATHS = [
  {
    title: "1. Happy Path",
    detail: "try succeeds without error",
    color: THEME.emerald,
    delay: 235,
  },
  {
    title: "2. Caught / Uncaught Error",
    detail: "ConfigError or RuntimeError raised",
    color: THEME.coral,
    delay: 325,
  },
  {
    title: "3. Early return",
    detail: "return apply_settings(cfg) inside try",
    color: THEME.pythonYellow,
    delay: 425,
  },
];

export const Scene05FinallyBlock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const convergeSpring = spring({
    frame: frame - 510,
    fps,
    config: { damping: 14, mass: 0.65, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ padding: "52px 72px", justifyContent: "space-between" }}>
      <Backdrop accentColor={THEME.pythonYellow} />

      <SceneHeader
        eyebrow="04 • RULE THREE: GUARANTEED CLEANUP"
        title="finally: Always Executes — No Excuses"
        accentColor={THEME.pythonYellow}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.02fr 0.98fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        <CodePanel snippet={SNIPPETS.finallyLock} enterDelay={8} fontSize={28} />

        {/* Right: 3 Execution Tracks -> finally */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 20,
              color: THEME.pythonYellow,
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
          >
            ALL EXECUTION PATHS CONVERGE ↓
          </div>

          {PATHS.map((p) => {
            const s = spring({
              frame: frame - p.delay,
              fps,
              config: { damping: 16, mass: 0.65, stiffness: 125 },
            });
            return (
              <div
                key={p.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 22px",
                  borderRadius: 14,
                  backgroundColor: THEME.surface,
                  borderLeft: `5px solid ${p.color}`,
                  borderTop: `1px solid ${THEME.border}`,
                  borderRight: `1px solid ${THEME.border}`,
                  borderBottom: `1px solid ${THEME.border}`,
                  opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [20, 0])}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 25,
                      fontWeight: 700,
                      color: p.color,
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 19,
                      color: THEME.textSecondary,
                      marginTop: 4,
                    }}
                  >
                    {p.detail}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: THEME.emerald,
                  }}
                >
                  → finally ✅
                </span>
              </div>
            );
          })}

          <div
            style={{
              marginTop: 4,
              padding: "18px 24px",
              borderRadius: 16,
              backgroundColor: "rgba(6, 36, 28, 0.86)",
              border: `1.5px solid ${THEME.emerald}66`,
              opacity: convergeSpring,
              transform: `scale(${interpolate(convergeSpring, [0, 1], [0.95, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT.mono,
                fontSize: 25,
                fontWeight: 700,
                color: "#6EE7B7",
              }}
            >
              finally: lock.release()
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 21,
                color: THEME.textSecondary,
                marginTop: 6,
              }}
            >
              Prevents stuck locks, leaked file handles, and hanging DB transactions.
            </div>
          </div>
        </div>
      </div>

      <CalloutCard
        icon="🗄️"
        title="Pro Tip: Use with for standard resources"
        subtitle="Writing try / finally just to open & close a file or DB transaction? A with context manager handles cleanup automatically."
        accentColor={THEME.pythonYellow}
        delay={595}
      />
    </AbsoluteFill>
  );
};
