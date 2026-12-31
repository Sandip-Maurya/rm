import React from "react";
import { Cpu, Globe, HardDrive, Sparkles } from "lucide-react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
} from "remotion";
import guidoPycon2024 from "../content/assets/guido-pycon-2024.jpg";
import {
  BlueprintBackdrop,
  GlassCard,
  PillBadge,
} from "../components/StoryStage";
import {
  FONT_MONO,
  FONT_SANS,
  SAFE_16X9,
  THEME,
} from "../constants";

const C_PREVIEW = [
  "#include <stdio.h>",
  "char *buf = malloc(cap);",
  "while (fgets(...)) {",
  "  buf = realloc(buf, ...);",
  "  memcpy(buf + len, ...);",
  "}",
  "free(buf); fclose(fp);",
];

const C_MODULES = [
  {
    title: "Amoeba OS",
    sub: "1990 Syscalls",
    Icon: Cpu,
    color: THEME.cyan,
    textColor: THEME.cyanText,
    x: 265,
    at: 810,
  },
  {
    title: "File & Net",
    sub: "Native C Speed",
    Icon: HardDrive,
    color: THEME.teal,
    textColor: THEME.emeraldText,
    x: 728,
    at: 842,
  },
  {
    title: "Fast Math",
    sub: "C Libraries",
    Icon: Globe,
    color: THEME.emerald,
    textColor: THEME.emeraldText,
    x: 1192,
    at: 874,
  },
  {
    title: "NumPy · AI",
    sub: "Modern AI",
    Icon: Sparkles,
    color: THEME.amber,
    textColor: THEME.amberText,
    x: 1655,
    at: 912,
  },
];

export const Scene06BridgeClarityC: React.FC = () => {
  const frame = useCurrentFrame();

  // Beat 1 (0–778f): C vs 3-Line Python Readability + Guido PEP 8 Quote
  const beat1Opacity = interpolate(frame, [752, 782], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (764–1120f): 2D Modular Python -> C Extensions Architecture Diagram
  const beat2Opacity = interpolate(frame, [764, 794], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pep8Opacity = interpolate(frame, [548, 576], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dashOffset = -(frame * 1.4);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgStudioA, fontFamily: FONT_SANS }}>
      <BlueprintBackdrop
        tone="studio"
        accentGlow="rgba(56, 189, 248, 0.12)"
      />

      {/* Beat 1: Human Readability — 28 Lines of C vs 3 Lines of Python */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_16X9.top - 12}px 64px ${SAFE_16X9.bottom - 12}px`,
            zIndex: 2,
            opacity: beat1Opacity,
            justifyContent: "space-between",
          }}
        >
          {/* Header */}
          <div style={{ textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <PillBadge
                accentColor={THEME.cyan}
                textColor={THEME.cyanText}
                enterFrame={6}
                mono
                style={{ fontSize: 30, padding: "10px 26px" }}
              >
                01 · READABILITY
              </PillBadge>
            </div>
            <h1
              style={{
                margin: "18px 0 0",
                fontSize: 78,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              Human Clarity — Without the Cage
            </h1>
          </div>

          {/* Side-by-Side Code Comparison */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "0.68fr 1.32fr",
              gap: 36,
              alignItems: "stretch",
            }}
          >
            {/* Left: Dimmed C Boilerplate Foil + Big Callout Stamp */}
            <GlassCard
              accentColor={THEME.coral}
              enterFrame={290}
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: "rgba(15, 23, 42, 0.80)",
                padding: "26px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                  opacity: 0.75,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 600,
                    color: THEME.coralText,
                  }}
                >
                  read_lines.c
                </span>
              </div>
              <pre
                style={{
                  margin: 0,
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  lineHeight: 1.62,
                  color: "#94A3B8",
                  opacity: 0.35,
                  whiteSpace: "pre",
                  overflow: "hidden",
                }}
              >
                {C_PREVIEW.join("\n")}
              </pre>

              {/* Centered dark-coral stamp */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    padding: "22px 32px",
                    borderRadius: 18,
                    backgroundColor: "rgba(38, 14, 24, 0.94)",
                    border: `2px solid ${THEME.coral}`,
                    boxShadow: "0 20px 44px rgba(0,0,0,0.6)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 40,
                      fontWeight: 700,
                      color: THEME.coralText,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    28 LINES OF C
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 28,
                      fontWeight: 600,
                      color: THEME.textMuted,
                    }}
                  >
                    Manual memory
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Right: Crisp 3-Line Python Highlight */}
            <GlassCard
              accentColor={THEME.cyan}
              enterFrame={348}
              style={{
                padding: "36px 44px",
                backgroundColor: "rgba(11, 22, 38, 0.96)",
                border: `2px solid ${THEME.cyan}99`,
                boxShadow: "0 28px 64px rgba(56, 189, 248, 0.14)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 22,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 32,
                    fontWeight: 700,
                    color: THEME.cyanText,
                  }}
                >
                  read_lines.py
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                    fontWeight: 600,
                    color: THEME.emeraldText,
                    padding: "6px 20px",
                    borderRadius: 999,
                    backgroundColor: "rgba(16, 185, 129, 0.14)",
                    border: `1.5px solid ${THEME.emerald}66`,
                  }}
                >
                  3 LINES
                </span>
              </div>

              <pre
                style={{
                  margin: 0,
                  fontFamily: FONT_MONO,
                  fontSize: 46,
                  fontWeight: 600,
                  lineHeight: 1.62,
                  color: THEME.text,
                }}
              >
                <span style={{ color: THEME.cyanText }}>with</span> open(
                <span style={{ color: THEME.amberText }}>"log.txt"</span>){" "}
                <span style={{ color: THEME.cyanText }}>as</span> file:{"\n"}
                {"    "}
                <span style={{ color: THEME.cyanText }}>for</span> line{" "}
                <span style={{ color: THEME.cyanText }}>in</span> file:{"\n"}
                {"        "}process(line)
              </pre>

              <div
                style={{
                  marginTop: 28,
                  paddingTop: 20,
                  borderTop: "1px solid rgba(148,163,184,0.18)",
                  fontSize: 32,
                  fontWeight: 500,
                  color: THEME.textMuted,
                }}
              >
                Clean syntax · Any editor ·{" "}
                <span style={{ color: THEME.emeraldText, fontWeight: 600 }}>
                  Zero cage.
                </span>
              </div>
            </GlassCard>
          </div>

          {/* Bottom PEP 8 Quote with Real Guido Avatar */}
          <div style={{ display: "flex", justifyContent: "center", opacity: pep8Opacity }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 22,
                padding: "12px 36px 12px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(15, 23, 42, 0.94)",
                border: `1.5px solid ${THEME.cyan}66`,
                boxShadow: "0 18px 40px rgba(0,0,0,0.48)",
              }}
            >
              <div
                style={{
                  width: 74,
                  height: 74,
                  borderRadius: 999,
                  overflow: "hidden",
                  border: `2.5px solid ${THEME.cyan}`,
                  flexShrink: 0,
                }}
              >
                <Img
                  src={guidoPycon2024}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 22%",
                  }}
                />
              </div>
              <span style={{ fontSize: 36, fontWeight: 600, color: THEME.text }}>
                “Code is read much more often than it is written.”{" "}
                <span
                  style={{
                    color: THEME.cyanText,
                    fontFamily: FONT_MONO,
                    fontSize: 28,
                  }}
                >
                  · PEP 8
                </span>
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 2: 2D Modular Python → C Extensions Architecture Diagram */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill style={{ opacity: beat2Opacity, zIndex: 3 }}>
          {/* Header */}
          <div
            style={{
              position: "absolute",
              top: SAFE_16X9.top - 10,
              left: SAFE_16X9.left,
              right: SAFE_16X9.right,
              textAlign: "center",
              zIndex: 2,
            }}
          >
            <PillBadge
              accentColor={THEME.amber}
              textColor={THEME.amberText}
              enterFrame={772}
              mono
              style={{ fontSize: 30 }}
            >
              02 · #1 BREAKTHROUGH
            </PillBadge>
            <h1
              style={{
                margin: "18px 0 0",
                fontSize: 80,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: THEME.text,
              }}
            >
              Open C Extensibility
            </h1>
          </div>

          {/* Wide Python Layer Top Bar */}
          <div
            style={{
              position: "absolute",
              top: 268,
              left: 140,
              right: 140,
              zIndex: 2,
            }}
          >
            <GlassCard
              accentColor={THEME.cyan}
              enterFrame={784}
              style={{
                padding: "28px 40px",
                textAlign: "center",
                backgroundColor: "rgba(11, 24, 42, 0.95)",
                border: `2px solid ${THEME.cyan}88`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 28,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: THEME.cyanText,
                  textTransform: "uppercase",
                }}
              >
                Readable Python Layer
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 52,
                  fontWeight: 700,
                  color: THEME.text,
                  letterSpacing: "-0.02em",
                }}
              >
                Simple scripts — open extension ports
              </div>
            </GlassCard>
          </div>

          {/* Animated Vertical Dotted Connectors */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 1,
            }}
          >
            {C_MODULES.map((mod) => {
              const lineOp = interpolate(frame, [mod.at - 10, mod.at + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <g key={mod.title} opacity={lineOp}>
                  <line
                    x1={mod.x}
                    y1={426}
                    x2={mod.x}
                    y2={576}
                    stroke={mod.color}
                    strokeWidth={4}
                    strokeDasharray="10 10"
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                  />
                  <circle cx={mod.x} cy={426} r={7} fill={mod.color} />
                  <circle cx={mod.x} cy={576} r={9} fill={mod.color} />
                </g>
              );
            })}
          </svg>

          {/* 4 C Extension Module Cards */}
          {C_MODULES.map((mod) => {
            const Icon = mod.Icon;
            return (
              <div
                key={mod.title}
                style={{
                  position: "absolute",
                  top: 582,
                  left: mod.x - 212,
                  width: 424,
                  zIndex: 2,
                }}
              >
                <GlassCard
                  accentColor={mod.color}
                  enterFrame={mod.at}
                  style={{
                    padding: "30px 24px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                    backgroundColor:
                      mod.color === THEME.amber
                        ? "rgba(38, 28, 10, 0.90)"
                        : "rgba(15, 23, 42, 0.92)",
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 18,
                      backgroundColor: `${mod.color}22`,
                      border: `1.5px solid ${mod.color}66`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={36} color={mod.textColor} strokeWidth={2.1} />
                  </div>
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 700,
                      color: THEME.text,
                      letterSpacing: "-0.015em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {mod.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 600,
                      color: mod.textColor,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {mod.sub}
                  </div>
                </GlassCard>
              </div>
            );
          })}

          {/* Bottom Summary Pill */}
          <div
            style={{
              position: "absolute",
              bottom: SAFE_16X9.bottom + 8,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <PillBadge
              accentColor={THEME.emerald}
              textColor={THEME.emeraldText}
              enterFrame={965}
              style={{ fontSize: 34, padding: "16px 36px" }}
            >
              Human clarity on top · Native C underneath
            </PillBadge>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
