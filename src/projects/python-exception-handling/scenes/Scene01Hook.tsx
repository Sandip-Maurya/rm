import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { CodePanel } from "../components/CodePanel";
import { SceneHeader } from "../components/SceneHeader";
import { FONT, THEME } from "../constants";
import { SNIPPETS } from "../content/snippets";

const SIDE_DOMAINS = [
  { icon: "🌐", label: "API Client" },
  { icon: "📂", label: "Batch File Processor" },
  { icon: "🗄️", label: "Database Worker" },
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const alertSpring = spring({
    frame: frame - 360,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 130 },
  });

  const pulse = 0.55 + 0.45 * Math.sin((frame / fps) * Math.PI * 3);

  const domainsSpring = spring({
    frame: frame - 475,
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 120 },
  });

  const bannerSpring = spring({
    frame: frame - 915,
    fps,
    config: { damping: 15, mass: 0.65, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ padding: "52px 72px", justifyContent: "space-between" }}>
      <Backdrop accentColor={THEME.coral} />

      <SceneHeader
        eyebrow="PYTHON EXCEPTION HANDLING"
        title="Stop Swallowing Bugs With except: pass"
        accentColor={THEME.coral}
      />

      {/* Split Screen */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.12fr 0.88fr",
          gap: 44,
          alignItems: "center",
          marginTop: 12,
        }}
      >
        {/* Left: Code */}
        <CodePanel
          snippet={SNIPPETS.silentBug}
          enterDelay={8}
          activeLines={frame > 180 ? [5, 6, 7] : undefined}
          fontSize={31}
        />

        {/* Right: 2 AM Alert + Side Story Context */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              padding: "28px 32px",
              borderRadius: 20,
              backgroundColor: "rgba(30, 12, 22, 0.82)",
              border: `1.5px solid rgba(244, 63, 94, ${0.3 + pulse * 0.4})`,
              boxShadow: `0 18px 44px rgba(244, 63, 94, 0.16)`,
              opacity: alertSpring,
              transform: `translateY(${interpolate(alertSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#FDA4AF",
                }}
              >
                🚨 02:00 AM • PROD ALERT
              </span>
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 19,
                  color: THEME.coral,
                  opacity: pulse,
                  fontWeight: 700,
                }}
              >
                SILENT FAILURE
              </span>
            </div>

            <div
              style={{
                marginTop: 14,
                fontFamily: FONT.mono,
                fontSize: 23,
                color: THEME.muted,
                lineHeight: 1.55,
              }}
            >
              <div>&gt; logs: (empty — exception swallowed)</div>
              <div style={{ color: "#FDA4AF" }}>&gt; return value: None</div>
              <div style={{ color: THEME.textSecondary }}>&gt; root cause: typo &quot;dtaa&quot; hidden by except:</div>
            </div>
          </div>

          {/* Real-world side stories */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: domainsSpring,
              transform: `translateY(${interpolate(domainsSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 19,
                color: THEME.muted,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Where this hurts most:
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {SIDE_DOMAINS.map((d, i) => (
                <div
                  key={d.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "13px 20px",
                    borderRadius: 12,
                    backgroundColor: THEME.surface,
                    border: `1px solid ${THEME.borderBright}`,
                    fontFamily: FONT.sans,
                    fontSize: 23,
                    fontWeight: 600,
                    color: THEME.text,
                    opacity: interpolate(
                      frame - (490 + i * 45),
                      [0, 14],
                      [0, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                    ),
                  }}
                >
                  <span>{d.icon}</span>
                  <span>{d.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Roadmap Pill */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 18,
          opacity: bannerSpring,
          transform: `translateY(${interpolate(bannerSpring, [0, 1], [18, 0])}px)`,
        }}
      >
        {["try", "except", "else", "finally", "raise"].map((kw) => (
          <div
            key={kw}
            style={{
              padding: "13px 28px",
              borderRadius: 999,
              backgroundColor: "rgba(56, 189, 248, 0.12)",
              border: `1px solid ${THEME.pythonBlue}55`,
              fontFamily: FONT.mono,
              fontSize: 28,
              fontWeight: 700,
              color: THEME.pythonBlue,
            }}
          >
            {kw}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
