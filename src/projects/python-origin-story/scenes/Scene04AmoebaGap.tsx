import React from "react";
import { AlertTriangle, Terminal, Wrench } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import guidoPortrait2014 from "../content/assets/guido-portrait-2014.jpg";
import {
  BlueprintBackdrop,
  EditorialCutout,
  GlassCard,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  THEME,
} from "../constants";

const SHELL_LINES = [
  "#!/bin/sh",
  'for f in "$@"; do',
  "  awk '{print $2}' \"$f\" \\",
  '    | sed "s/[^0-9]//g"',
  "done",
];

const C_BOILERPLATE_LINES = [
  "#include <stdio.h>",
  "#include <stdlib.h>",
  "",
  "int read_lines(const char *p) {",
  '  FILE *fp = fopen(p, "r");',
  "  if (!fp) return -1;",
  "  size_t cap = 128, len = 0;",
  "  char *buf = malloc(cap);",
  "  if (!buf) return -1;",
  "  char tmp[128];",
  "  while (fgets(tmp, 128, fp)) {",
  "    size_t n = strlen(tmp);",
  "    if (len + n + 1 > cap) {",
  "      cap *= 2;",
  "      buf = realloc(buf, cap);",
  "      if (!buf) return -1;",
  "    }",
  "    memcpy(buf+len, tmp, n+1);",
  "    len += n;",
  "  }",
  "  process(buf);",
  "  free(buf);",
  "  fclose(fp);",
  "  return 0;",
  "}",
];

function colorizeCLine(line: string): string {
  if (line.startsWith("#include")) return "#7DD3FC";
  if (line.includes("malloc") || line.includes("realloc") || line.includes("free(")) {
    return "#FDA4AF";
  }
  if (line.includes("if (") || line.includes("while (") || line.includes("return ")) {
    return "#FDE68A";
  }
  return "#CBD5E1";
}

export const Scene04AmoebaGap: React.FC = () => {
  const frame = useCurrentFrame();

  // Horizontal wipe between Beat 1 (Guido + Amoeba OS) and Beat 2 (Shell vs C terminals)
  const wipePct = interpolate(frame, [438, 468], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const beat1Opacity = interpolate(frame, [0, 18, 424, 444], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shellErrOpacity = interpolate(frame, [640, 660], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle auto-scroll inside C terminal to dramatize wall of boilerplate
  const cScrollY = interpolate(frame, [735, 1015], [0, -290], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgEditorialC, fontFamily: FONT_SANS }}>
      {/* Beat 1 (0–446f): Real Guido van Rossum + 1986 Amoeba OS Documentary Scene */}
      <BlueprintBackdrop
        tone="editorial"
        accentGlow="rgba(245, 158, 11, 0.10)"
      />

      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            zIndex: 2,
            opacity: beat1Opacity,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 60,
          }}
        >
          {/* Left Column: Story & Scale Contrast */}
          <div
            style={{
              width: 880,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              paddingTop: 18,
              paddingBottom: 18,
            }}
          >
            <div>
              <PillBadge
                accentColor={THEME.amber}
                textColor={THEME.amberText}
                enterFrame={8}
                mono
                style={{ fontSize: 30 }}
              >
                1986 · AMOEBA OS
              </PillBadge>
              <h1
                style={{
                  margin: "26px 0 0",
                  fontSize: 82,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: "-0.025em",
                  color: THEME.text,
                }}
              >
                Late-80s reality hit hard.
              </h1>
              <p
                style={{
                  margin: "22px 0 0",
                  fontSize: 38,
                  lineHeight: 1.36,
                  color: THEME.textMuted,
                  maxWidth: 820,
                }}
              >
                Building Amoeba OS tools meant fighting tedious plumbing every day.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <GlassCard
                accentColor={THEME.cyan}
                enterFrame={192}
                style={{ padding: "22px 30px" }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 600,
                    color: THEME.cyanText,
                    letterSpacing: "0.06em",
                  }}
                >
                  MACHINE TIME
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 52,
                    fontWeight: 700,
                    color: THEME.text,
                  }}
                >
                  Treated as sacred
                </div>
              </GlassCard>

              <GlassCard
                accentColor={THEME.coral}
                enterFrame={265}
                style={{
                  padding: "22px 30px",
                  backgroundColor: "rgba(38, 14, 24, 0.88)",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 600,
                    color: THEME.coralText,
                    letterSpacing: "0.06em",
                  }}
                >
                  HUMAN TIME
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 52,
                    fontWeight: 700,
                    color: THEME.text,
                  }}
                >
                  Treated as cheap
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Right Column: Prominent Real Guido Portrait */}
          <div
            style={{
              width: 700,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <EditorialCutout
              src={guidoPortrait2014}
              caption="Guido van Rossum · CWI"
              width={660}
              height={540}
              rotateDeg={2.2}
              enterFrame={22}
              objectPosition="45% 24%"
              filter="contrast(1.08) saturate(0.55) sepia(0.14)"
              pinColor={THEME.amber}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 2 (438–1090f): Authentic 1989 Side-by-Side Terminal Windows (ZERO 3D) */}
      {wipePct > 0.1 && (
        <AbsoluteFill
          style={{
            clipPath: `inset(0 ${100 - wipePct}% 0 0)`,
            zIndex: 3,
          }}
        >
          <BlueprintBackdrop
            tone="studio"
            accentGlow="rgba(244, 63, 94, 0.08)"
          />

          <AbsoluteFill
            style={{
              padding: "52px 64px",
              zIndex: 2,
              justifyContent: "space-between",
            }}
          >
            {/* Header */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  color: THEME.coralText,
                  textTransform: "uppercase",
                }}
              >
                1989 Tooling Gap
              </div>
              <h2
                style={{
                  margin: "8px 0 0",
                  fontSize: 74,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  color: THEME.text,
                }}
              >
                Only Two Painful Options
              </h2>
            </div>

            {/* Side-by-Side Terminal Windows */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.08fr",
                gap: 36,
                alignItems: "stretch",
                marginTop: 18,
                marginBottom: 18,
              }}
            >
              {/* Left: Unix v7 Shell Terminal */}
              <GlassCard
                accentColor={THEME.amber}
                enterFrame={535}
                style={{
                  padding: 0,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "rgba(11, 16, 27, 0.96)",
                }}
              >
                {/* Terminal Bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 26px",
                    backgroundColor: "rgba(38, 28, 10, 0.72)",
                    borderBottom: `1px solid ${THEME.amber}44`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Terminal size={28} color={THEME.amberText} />
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 28,
                        fontWeight: 700,
                        color: THEME.amberText,
                      }}
                    >
                      sh · Unix v7
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: "#F43F5E99" }} />
                    <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: "#F59E0B99" }} />
                    <span style={{ width: 14, height: 14, borderRadius: 99, backgroundColor: "#64748B99" }} />
                  </div>
                </div>

                {/* Shell Script Content */}
                <div
                  style={{
                    padding: "28px 28px",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 24,
                  }}
                >
                  <pre
                    style={{
                      margin: 0,
                      fontFamily: FONT_MONO,
                      fontSize: 36,
                      lineHeight: 1.55,
                      color: THEME.amberText,
                    }}
                  >
                    {SHELL_LINES.join("\n")}
                  </pre>

                  {/* Fragile Error Stripe */}
                  <div
                    style={{
                      opacity: shellErrOpacity,
                      padding: "16px 22px",
                      borderRadius: 12,
                      backgroundColor: "rgba(244, 63, 94, 0.16)",
                      border: `1.5px solid ${THEME.coral}77`,
                      fontFamily: FONT_MONO,
                      fontSize: 30,
                      fontWeight: 600,
                      color: THEME.coralText,
                    }}
                  >
                    sh: syntax error · fragile
                  </div>
                </div>

                {/* Footer */}
                <div
                  style={{
                    padding: "18px 26px",
                    borderTop: "1px solid rgba(148,163,184,0.16)",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    backgroundColor: "rgba(38, 28, 10, 0.48)",
                  }}
                >
                  <AlertTriangle size={30} color={THEME.amberText} />
                  <span style={{ fontSize: 32, fontWeight: 600, color: THEME.text }}>
                    Quick start ·{" "}
                    <span style={{ color: THEME.amberText }}>Breaks at scale</span>
                  </span>
                </div>
              </GlassCard>

              {/* Right: Exhausting C Boilerplate Terminal */}
              <GlassCard
                accentColor={THEME.coral}
                enterFrame={698}
                style={{
                  padding: 0,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "rgba(11, 16, 27, 0.96)",
                }}
              >
                {/* Terminal Bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 26px",
                    backgroundColor: "rgba(38, 14, 24, 0.78)",
                    borderBottom: `1px solid ${THEME.coral}44`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Wrench size={28} color={THEME.coralText} />
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 28,
                        fontWeight: 700,
                        color: THEME.coralText,
                      }}
                    >
                      read_lines.c
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 700,
                      color: THEME.coralText,
                      padding: "4px 16px",
                      borderRadius: 999,
                      backgroundColor: "rgba(244, 63, 94, 0.18)",
                      border: `1.5px solid ${THEME.coral}77`,
                    }}
                  >
                    28 LINES
                  </span>
                </div>

                {/* Scrolling C Code Viewport */}
                <div
                  style={{
                    position: "relative",
                    height: 460,
                    overflow: "hidden",
                    padding: "20px 24px",
                  }}
                >
                  <div style={{ translate: `0px ${cScrollY}px` }}>
                    {C_BOILERPLATE_LINES.map((line, i) => (
                      <div
                        key={`${i}-${line}`}
                        style={{
                          display: "flex",
                          gap: 16,
                          fontFamily: FONT_MONO,
                          fontSize: 30,
                          lineHeight: 1.48,
                        }}
                      >
                        <span
                          style={{
                            width: 40,
                            textAlign: "right",
                            color: "#475569",
                            fontSize: 28,
                            userSelect: "none",
                            flexShrink: 0,
                          }}
                        >
                          {i + 1}
                        </span>
                        <span style={{ color: colorizeCLine(line), whiteSpace: "pre" }}>
                          {line || " "}
                        </span>
                      </div>
                    ))}
                  </div>
                  {/* Soft bottom fade */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: 80,
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(11,16,27,0.98) 100%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                {/* Footer */}
                <div
                  style={{
                    padding: "18px 26px",
                    borderTop: "1px solid rgba(148,163,184,0.16)",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    backgroundColor: "rgba(38, 14, 24, 0.54)",
                  }}
                >
                  <Wrench size={30} color={THEME.coralText} />
                  <span style={{ fontSize: 32, fontWeight: 600, color: THEME.text }}>
                    Fast ·{" "}
                    <span style={{ color: THEME.coralText }}>Brutal boilerplate</span>
                  </span>
                </div>
              </GlassCard>
            </div>

            {/* Bottom Summary Pill */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <PillBadge
                accentColor={THEME.coral}
                textColor={THEME.text}
                enterFrame={968}
                style={{ fontSize: 34, padding: "14px 34px" }}
              >
                Fast or easy —{" "}
                <span style={{ color: THEME.coralText }}>never both.</span>
              </PillBadge>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
