import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { CalloutCard } from "../components/CalloutCard";
import { CodePanel } from "../components/CodePanel";
import { SceneHeader } from "../components/SceneHeader";
import { FONT, THEME } from "../constants";
import { SNIPPETS } from "../content/snippets";

export const Scene04ElseBlock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const afterSpring = spring({
    frame: frame - 396,
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ padding: "52px 72px", justifyContent: "space-between" }}>
      <Backdrop accentColor={THEME.emerald} />

      <SceneHeader
        eyebrow="03 • RULE TWO: KEEP TRY TINY"
        title="Put Follow-Up Work Inside else:"
        accentColor={THEME.emerald}
      />

      {/* Side-by-side Before / After */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 36,
          alignItems: "start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 22,
              fontWeight: 700,
              color: THEME.coral,
              letterSpacing: "0.08em",
            }}
          >
            ❌ BEFORE — TOO BROAD
          </div>
          <CodePanel snippet={SNIPPETS.elseBefore} enterDelay={8} fontSize={25} />
          <div
            style={{
              padding: "18px 22px",
              borderRadius: 14,
              backgroundColor: "rgba(30, 12, 22, 0.8)",
              border: `1px solid ${THEME.coral}44`,
              fontFamily: FONT.sans,
              fontSize: 22,
              color: "#FDA4AF",
              lineHeight: 1.45,
            }}
          >
            If <code>start_server()</code> throws an unrelated error, it gets caught and misdiagnosed as a bad config!
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: afterSpring,
            transform: `translateY(${interpolate(afterSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 22,
              fontWeight: 700,
              color: THEME.emerald,
              letterSpacing: "0.08em",
            }}
          >
            ✅ AFTER — ISOLATED try + else:
          </div>
          <CodePanel snippet={SNIPPETS.elseAfter} enterDelay={400} fontSize={24} />
          <div
            style={{
              padding: "18px 22px",
              borderRadius: 14,
              backgroundColor: "rgba(6, 36, 28, 0.82)",
              border: `1px solid ${THEME.emerald}55`,
              fontFamily: FONT.sans,
              fontSize: 22,
              color: "#6EE7B7",
              lineHeight: 1.45,
            }}
          >
            <code>else:</code> runs <strong>only</strong> if <code>try</code> raised zero exceptions — real bugs in <code>start_server()</code> surface immediately.
          </div>
        </div>
      </div>

      <CalloutCard
        icon="📂"
        title="Batch file processor parallel"
        subtitle="Parse each file inside try:, then transform & export records inside else: so transform bugs never masquerade as read errors."
        accentColor={THEME.emerald}
        delay={614}
      />
    </AbsoluteFill>
  );
};
