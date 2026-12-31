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
  "#include <string.h>",
  "",
  "int read_lines(const char *path) {",
  "  FILE *fp = fopen(path, \"r\");",
  "  if (!fp) { perror(\"open\"); return -1; }",
  "  size_t cap = 128, len = 0;",
  "  char *buf = malloc(cap);",
  "  if (!buf) { fclose(fp); return -1; }",
  "  char tmp[128];",
  "  while (fgets(tmp, sizeof(tmp), fp)) {",
  "    size_t n = strlen(tmp);",
  "    if (len + n + 1 > cap) {",
  "      cap *= 2;",
  "      char *next = realloc(buf, cap);",
  "      if (!next) { free(buf); return -1; }",
  "      buf = next;",
  "    }",
  "    memcpy(buf + len, tmp, n + 1);",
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
  const cScrollY = interpolate(frame, [735, 1015], [0, -185], {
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
              width: 820,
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
              >
                1986 · AMOEBA OS
              </PillBadge>
              <h1
                style={{
                  margin: "24px 0 0",
                  fontSize: 66,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: "-0.025em",
                  color: THEME.text,
                }}
              >
                Late-80s reality hit hard.
              </h1>
              <p
                style={{
                  margin: "20px 0 0",
                  fontSize: 28,
                  lineHeight: 1.42,
                  color: THEME.textMuted,
                  maxWidth: 740,
                }}
              >
                Building system tools for the Amoeba distributed OS meant
                fighting tedious plumbing every single day.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <GlassCard accentColor={THEME.cyan} enterFrame={192}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    fontWeight: 600,
                    color: THEME.cyanText,
                    letterSpacing: "0.08em",
                  }}
                >
                  MACHINE TIME
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontSize: 40,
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
                style={{ backgroundColor: "rgba(38, 14, 24, 0.88)" }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    fontWeight: 600,
                    color: THEME.coralText,
                    letterSpacing: "0.08em",
                  }}
                >
                  HUMAN TIME
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontSize: 40,
                    fontWeight: 700,
                    color: THEME.text,
                  }}
                >
                  Treated as cheap
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Right Column: Prominent Real Guido Portrait + Amoeba Context Card */}
          <div
            style={{
              width: 720,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 32,
            }}
          >
            <EditorialCutout
              src={guidoPortrait2014}
              caption="Guido van Rossum · CWI Amsterdam"
              width={620}
              height={430}
              rotateDeg={2.2}
              enterFrame={22}
              objectPosition="45% 24%"
              filter="contrast(1.08) saturate(0.55) sepia(0.14)"
              pinColor={THEME.amber}
            />

            <GlassCard
              accentColor={THEME.amber}
              enterFrame={96}
              style={{ width: 620, padding: "18px 26px" }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 600,
                  color: THEME.amberText,
                  letterSpacing: "0.06em",
                }}
              >
                AMOEBA DISTRIBUTED OS · VU &amp; CWI
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 24,
                  fontWeight: 500,
                  color: THEME.textMuted,
                  lineHeight: 1.38,
                }}
              >
                Andrew Tanenbaum &amp; Sape Mullender groups — where Guido hit the
                Shell vs. C wall.
              </div>
            </GlassCard>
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
              padding: `${SAFE_16X9.top - 10}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom - 10}px ${SAFE_16X9.left}px`,
              zIndex: 2,
              justifyContent: "space-between",
            }}
          >
            {/* Header */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  color: THEME.coralText,
                  textTransform: "uppercase",
                }}
              >
                1989 Tooling Gap
              </div>
              <h2
                style={{
                  margin: "10px 0 0",
                  fontSize: 58,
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
                gridTemplateColumns: "1fr 1.12fr",
                gap: 44,
                alignItems: "stretch",
                marginTop: 22,
                marginBottom: 22,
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
                    padding: "16px 24px",
                    backgroundColor: "rgba(38, 28, 10, 0.72)",
                    borderBottom: `1px solid ${THEME.amber}44`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Terminal size={22} color={THEME.amberText} />
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 22,
                        fontWeight: 700,
                        color: THEME.amberText,
                      }}
                    >
                      sh · Unix v7 Shell
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#F43F5E99" }} />
                    <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#F59E0B99" }} />
                    <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#64748B99" }} />
                  </div>
                </div>

                {/* Shell Script Content */}
                <div
                  style={{
                    padding: "30px 30px",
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
                      fontSize: 27,
                      lineHeight: 1.65,
                      color: THEME.amberText,
                    }}
                  >
                    {SHELL_LINES.join("\n")}
                  </pre>

                  {/* Fragile Error Stripe */}
                  <div
                    style={{
                      opacity: shellErrOpacity,
                      padding: "16px 20px",
                      borderRadius: 12,
                      backgroundColor: "rgba(244, 63, 94, 0.16)",
                      border: `1.5px solid ${THEME.coral}77`,
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      color: THEME.coralText,
                    }}
                  >
                    sh: line 4: syntax error · fragile at scale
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
                  <AlertTriangle size={26} color={THEME.amberText} />
                  <span style={{ fontSize: 24, fontWeight: 600, color: THEME.text }}>
                    Quick to start ·{" "}
                    <span style={{ color: THEME.amberText }}>Breaks as logic grows</span>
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
                    padding: "16px 24px",
                    backgroundColor: "rgba(38, 14, 24, 0.78)",
                    borderBottom: `1px solid ${THEME.coral}44`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Wrench size={22} color={THEME.coralText} />
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 22,
                        fontWeight: 700,
                        color: THEME.coralText,
                      }}
                    >
                      read_lines.c · C
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      color: THEME.textDim,
                    }}
                  >
                    28 lines just to read a file
                  </span>
                </div>

                {/* Scrolling C Code Viewport */}
                <div
                  style={{
                    position: "relative",
                    height: 440,
                    overflow: "hidden",
                    padding: "20px 26px",
                  }}
                >
                  <div style={{ translate: `0px ${cScrollY}px` }}>
                    {C_BOILERPLATE_LINES.map((line, i) => (
                      <div
                        key={`${i}-${line}`}
                        style={{
                          display: "flex",
                          gap: 18,
                          fontFamily: FONT_MONO,
                          fontSize: 21,
                          lineHeight: 1.52,
                        }}
                      >
                        <span
                          style={{
                            width: 30,
                            textAlign: "right",
                            color: "#475569",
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
                      height: 70,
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
                  <Wrench size={26} color={THEME.coralText} />
                  <span style={{ fontSize: 24, fontWeight: 600, color: THEME.text }}>
                    Fast &amp; powerful ·{" "}
                    <span style={{ color: THEME.coralText }}>Brutal manual I/O</span>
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
                style={{ fontSize: 26, padding: "12px 30px" }}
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
