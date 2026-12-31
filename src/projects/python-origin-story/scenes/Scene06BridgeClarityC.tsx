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
  "#include <stdlib.h>",
  "size_t cap = 128, len = 0;",
  "char *buf = malloc(cap);",
  "while (fgets(tmp, 128, fp)) {",
  "  if (len + n + 1 > cap) {",
  "    buf = realloc(buf, cap *= 2);",
  "    if (!buf) return -1;",
  "  }",
  "  memcpy(buf + len, tmp, n + 1);",
  "}",
  "free(buf); fclose(fp);",
];

const C_MODULES = [
  {
    title: "Amoeba OS",
    sub: "1990 System Calls",
    Icon: Cpu,
    color: THEME.cyan,
    textColor: THEME.cyanText,
    x: 270,
    at: 810,
  },
  {
    title: "File & Net I/O",
    sub: "Native C Speed",
    Icon: HardDrive,
    color: THEME.teal,
    textColor: THEME.emeraldText,
    x: 730,
    at: 842,
  },
  {
    title: "Fast Math",
    sub: "C Libraries",
    Icon: Globe,
    color: THEME.emerald,
    textColor: THEME.emeraldText,
    x: 1190,
    at: 874,
  },
  {
    title: "NumPy · PyTorch",
    sub: "Modern Echo (AI)",
    Icon: Sparkles,
    color: THEME.amber,
    textColor: THEME.amberText,
    x: 1650,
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
            padding: `${SAFE_16X9.top}px ${SAFE_16X9.right}px ${SAFE_16X9.bottom}px ${SAFE_16X9.left}px`,
            zIndex: 2,
            opacity: beat1Opacity,
            justifyContent: "space-between",
          }}
        >
          {/* Header */}
          <div style={{ textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
              <PillBadge
                accentColor={THEME.cyan}
                textColor={THEME.cyanText}
                enterFrame={6}
                mono
                style={{ fontSize: 19, padding: "7px 18px" }}
              >
                01 · READABILITY
              </PillBadge>
              <PillBadge
                accentColor={THEME.teal}
                textColor={THEME.textMuted}
                enterFrame={98}
                style={{ fontSize: 19, padding: "7px 18px" }}
              >
                3 months later · Sjoerd Mullender &amp; Jack Jansen
              </PillBadge>
            </div>
            <h1
              style={{
                margin: "18px 0 0",
                fontSize: 60,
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
              gridTemplateColumns: "0.9fr 1.15fr",
              gap: 44,
              alignItems: "center",
            }}
          >
            {/* Left: Dimmed C Boilerplate */}
            <GlassCard
              accentColor={THEME.coral}
              enterFrame={290}
              style={{
                opacity: 0.56,
                backgroundColor: "rgba(15, 23, 42, 0.72)",
                padding: "26px 30px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 21,
                    fontWeight: 600,
                    color: THEME.coralText,
                  }}
                >
                  read_lines.c
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 17,
                    color: THEME.textDim,
                  }}
                >
                  28 lines · manual memory
                </span>
              </div>
              <pre
                style={{
                  margin: 0,
                  fontFamily: FONT_MONO,
                  fontSize: 19,
                  lineHeight: 1.56,
                  color: "#94A3B8",
                }}
              >
                {C_PREVIEW.join("\n")}
              </pre>
            </GlassCard>

            {/* Right: Crisp 3-Line Python Highlight */}
            <GlassCard
              accentColor={THEME.cyan}
              enterFrame={348}
              style={{
                padding: "36px 42px",
                backgroundColor: "rgba(11, 22, 38, 0.96)",
                border: `2px solid ${THEME.cyan}99`,
                boxShadow: "0 28px 64px rgba(56, 189, 248, 0.14)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 24,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 24,
                    fontWeight: 700,
                    color: THEME.cyanText,
                  }}
                >
                  read_lines.py
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 18,
                    fontWeight: 600,
                    color: THEME.emeraldText,
                    padding: "5px 14px",
                    borderRadius: 999,
                    backgroundColor: "rgba(16, 185, 129, 0.14)",
                    border: `1px solid ${THEME.emerald}66`,
                  }}
                >
                  3 lines · plain text
                </span>
              </div>

              <pre
                style={{
                  margin: 0,
                  fontFamily: FONT_MONO,
                  fontSize: 33,
                  fontWeight: 600,
                  lineHeight: 1.72,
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
                  marginTop: 26,
                  paddingTop: 18,
                  borderTop: "1px solid rgba(148,163,184,0.18)",
                  fontSize: 23,
                  color: THEME.textMuted,
                }}
              >
                Clean indentation · Any editor ·{" "}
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
                gap: 20,
                padding: "12px 32px 12px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(15, 23, 42, 0.94)",
                border: `1.5px solid ${THEME.cyan}66`,
                boxShadow: "0 18px 40px rgba(0,0,0,0.48)",
              }}
            >
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 999,
                  overflow: "hidden",
                  border: `2px solid ${THEME.cyan}`,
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
              <span style={{ fontSize: 27, fontWeight: 600, color: THEME.text }}>
                “Code is read much more often than it is written.”{" "}
                <span
                  style={{
                    color: THEME.cyanText,
                    fontFamily: FONT_MONO,
                    fontSize: 20,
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
              top: SAFE_16X9.top,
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
            >
              02 · #1 BREAKTHROUGH
            </PillBadge>
            <h1
              style={{
                margin: "18px 0 0",
                fontSize: 62,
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
              top: 295,
              left: 240,
              right: 240,
              zIndex: 2,
            }}
          >
            <GlassCard
              accentColor={THEME.cyan}
              enterFrame={784}
              style={{
                padding: "32px 48px",
                textAlign: "center",
                backgroundColor: "rgba(11, 24, 42, 0.95)",
                border: `2px solid ${THEME.cyan}88`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  color: THEME.cyanText,
                  textTransform: "uppercase",
                }}
              >
                Readable Python Layer
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 40,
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
                    y1={452}
                    x2={mod.x}
                    y2={610}
                    stroke={mod.color}
                    strokeWidth={3.5}
                    strokeDasharray="10 10"
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                  />
                  <circle cx={mod.x} cy={452} r={6} fill={mod.color} />
                  <circle cx={mod.x} cy={610} r={8} fill={mod.color} />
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
                  top: 616,
                  left: mod.x - 195,
                  width: 390,
                  zIndex: 2,
                }}
              >
                <GlassCard
                  accentColor={mod.color}
                  enterFrame={mod.at}
                  style={{
                    padding: "28px 26px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    backgroundColor:
                      mod.color === THEME.amber
                        ? "rgba(38, 28, 10, 0.90)"
                        : "rgba(15, 23, 42, 0.92)",
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 16,
                      backgroundColor: `${mod.color}22`,
                      border: `1.5px solid ${mod.color}66`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={30} color={mod.textColor} strokeWidth={2} />
                  </div>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 700,
                      color: THEME.text,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {mod.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      fontWeight: 600,
                      color: mod.textColor,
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
              style={{ fontSize: 26, padding: "14px 32px" }}
            >
              Human clarity on top · Native C speed plugged in underneath
            </PillBadge>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
