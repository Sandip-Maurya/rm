import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { CalloutCard } from "../components/CalloutCard";
import { CodePanel } from "../components/CodePanel";
import { SceneHeader } from "../components/SceneHeader";
import { FONT, THEME } from "../constants";
import { SNIPPETS } from "../content/snippets";

const BUCKETS = [
  {
    name: "FileNotFoundError",
    action: "Tell user config.json is missing",
    color: THEME.pythonBlue,
    startFrame: 525,
    lines: [5, 6],
  },
  {
    name: "json.JSONDecodeError",
    action: "Report broken JSON syntax",
    color: THEME.pythonYellow,
    startFrame: 595,
    lines: [7, 8],
  },
  {
    name: "(KeyError, ValueError)",
    action: "Handle missing key or invalid port",
    color: THEME.emerald,
    startFrame: 655,
    lines: [9, 10],
  },
  {
    name: "Exception as e",
    action: "Bottom safety net + logger.exception()",
    color: THEME.amber,
    startFrame: 770,
    lines: [11, 12],
  },
];

export const Scene03SpecificVsGeneral: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeLines =
    frame < 525
      ? [1, 2, 3, 4]
      : frame < 595
      ? [5, 6]
      : frame < 655
      ? [7, 8]
      : frame < 770
      ? [9, 10]
      : [11, 12];

  const apiSpring = spring({
    frame: frame - 374,
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ padding: "52px 72px", justifyContent: "space-between" }}>
      <Backdrop accentColor={THEME.pythonBlue} />

      <SceneHeader
        eyebrow="02 • RULE ONE: ORDER MATTERS"
        title="Catch Specific Exceptions Before General Ones"
        accentColor={THEME.pythonBlue}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.08fr 0.92fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        <CodePanel
          snippet={SNIPPETS.specificOrder}
          enterDelay={8}
          activeLines={activeLines}
          fontSize={24}
        />

        {/* Right: Waterfall Sieve + API Side Note */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 20,
              color: THEME.pythonBlue,
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
          >
            TOP-DOWN MATCH WATERFALL ↓
          </div>

          {BUCKETS.map((b, idx) => {
            const s = spring({
              frame: frame - b.startFrame,
              fps,
              config: { damping: 15, mass: 0.65, stiffness: 125 },
            });
            return (
              <div
                key={b.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 22px",
                  borderRadius: 14,
                  backgroundColor: THEME.surface,
                  borderLeft: `5px solid ${b.color}`,
                  borderTop: `1px solid ${THEME.border}`,
                  borderRight: `1px solid ${THEME.border}`,
                  borderBottom: `1px solid ${THEME.border}`,
                  opacity: interpolate(s, [0, 1], [0.15, 1]),
                  transform: `translateX(${interpolate(s, [0, 1], [24, 0])}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: b.color,
                    }}
                  >
                    {idx + 1}. {b.name}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 20,
                      color: THEME.textSecondary,
                      marginTop: 4,
                    }}
                  >
                    {b.action}
                  </div>
                </div>
              </div>
            );
          })}

          <div
            style={{
              marginTop: 6,
              opacity: apiSpring,
              transform: `translateY(${interpolate(apiSpring, [0, 1], [14, 0])}px)`,
            }}
          >
            <CalloutCard
              icon="🌐"
              title="Same pattern in an API client"
              subtitle="Separate requests.Timeout (retry!) from ValueError (bad payload—don't retry)."
              accentColor={THEME.pythonBlue}
              delay={374}
            />
          </div>
        </div>
      </div>

      <CalloutCard
        icon="⚠️"
        title="Never put except Exception: at the top"
        subtitle="Python checks except clauses top-to-bottom — a broad catch at the top makes specific blocks unreachable."
        accentColor={THEME.amber}
        delay={905}
      />
    </AbsoluteFill>
  );
};
