import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { CalloutCard } from "../components/CalloutCard";
import { CodePanel } from "../components/CodePanel";
import { SceneHeader } from "../components/SceneHeader";
import { FONT, THEME } from "../constants";
import { SNIPPETS } from "../content/snippets";

export const Scene06RaiseAndChain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const traceSpring = spring({
    frame: frame - 540,
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ padding: "52px 72px", justifyContent: "space-between" }}>
      <Backdrop accentColor={THEME.violet} />

      <SceneHeader
        eyebrow="05 • RULE FOUR: FAIL LOUD & CLEAR"
        title="raise, Custom Exceptions & from err"
        accentColor={THEME.violet}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.12fr 0.88fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        <CodePanel snippet={SNIPPETS.raiseChain} enterDelay={8} fontSize={24} />

        {/* Right: Chained Traceback Output */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: traceSpring,
            transform: `translateY(${interpolate(traceSpring, [0, 1], [20, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "26px 30px",
              borderRadius: 18,
              backgroundColor: "#0B1020",
              border: `1.5px solid ${THEME.violet}66`,
              boxShadow: "0 20px 48px rgba(0, 0, 0, 0.5)",
              fontFamily: FONT.mono,
              fontSize: 22,
              lineHeight: 1.6,
            }}
          >
            <div style={{ color: THEME.muted, marginBottom: 12, fontSize: 18 }}>
              TERMINAL TRACEBACK (PRESERVED CAUSE)
            </div>
            <div style={{ color: THEME.coral }}>ValueError: invalid literal for int()</div>
            <div
              style={{
                margin: "10px 0",
                padding: "8px 12px",
                borderRadius: 8,
                backgroundColor: "rgba(168, 85, 247, 0.16)",
                borderLeft: `4px solid ${THEME.violet}`,
                color: "#E9D5FF",
                fontWeight: 700,
              }}
            >
              The above exception was the direct cause of:
            </div>
            <div style={{ color: "#FCA5A5", fontWeight: 700 }}>
              ConfigError: Invalid port
            </div>
          </div>

          <CalloutCard
            icon="🚫"
            title="Stop returning None on invalid input"
            subtitle="Silent None values push crashes ten functions downstream instead of failing at the boundary."
            accentColor={THEME.coral}
            delay={145}
          />
        </div>
      </div>

      <CalloutCard
        icon="🔗"
        title="Why from err matters"
        subtitle="Callers get your clean domain exception (ConfigError), while your logs keep the exact underlying KeyError or ValueError."
        accentColor={THEME.violet}
        delay={680}
      />
    </AbsoluteFill>
  );
};
