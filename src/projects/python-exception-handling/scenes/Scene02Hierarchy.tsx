import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { CalloutCard } from "../components/CalloutCard";
import { SceneHeader } from "../components/SceneHeader";
import { FONT, THEME } from "../constants";

const CALL_STACK = ["main()", "boot_app()", "load_config()", "int(data['port'])"];

const EXCEPTION_CHILDREN = [
  {
    group: "OSError",
    examples: ["FileNotFoundError", "PermissionError"],
    color: THEME.pythonBlue,
  },
  {
    group: "LookupError",
    examples: ["KeyError", "IndexError"],
    color: THEME.pythonYellow,
  },
  {
    group: "ValueError / TypeError",
    examples: ["int('abc')", "None + 1"],
    color: THEME.emerald,
  },
];

export const Scene02Hierarchy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stackStep = interpolate(frame, [205, 360], [3, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const baseSpring = spring({
    frame: frame - 375,
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 120 },
  });

  const excSpring = spring({
    frame: frame - 595,
    fps,
    config: { damping: 16, mass: 0.7, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ padding: "52px 72px", justifyContent: "space-between" }}>
      <Backdrop accentColor={THEME.amber} />

      <SceneHeader
        eyebrow="01 • THE MENTAL MODEL"
        title="Runtime Signals & The Exception Hierarchy"
        accentColor={THEME.amber}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "0.78fr 1.22fr",
          gap: 44,
          alignItems: "center",
        }}
      >
        {/* Left: Call Stack Bubbling Up */}
        <div
          style={{
            padding: 28,
            borderRadius: 20,
            backgroundColor: THEME.surface,
            border: `1.5px solid ${THEME.borderBright}`,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 21,
              fontWeight: 700,
              color: THEME.amber,
              letterSpacing: "0.08em",
              marginBottom: 4,
            }}
          >
            CALL STACK (BUBBLING UP ↑)
          </div>

          {CALL_STACK.map((fnName, idx) => {
            const dist = Math.abs(stackStep - idx);
            const active = dist < 0.65;
            return (
              <div
                key={fnName}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 20px",
                  borderRadius: 12,
                  backgroundColor: active
                    ? "rgba(245, 158, 11, 0.18)"
                    : "rgba(15, 23, 42, 0.7)",
                  border: `1.5px solid ${active ? THEME.amber : THEME.border}`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 26,
                    fontWeight: 600,
                    color: active ? "#FDE68A" : THEME.textSecondary,
                  }}
                >
                  {fnName}
                </span>
                {active && (
                  <span
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: THEME.coral,
                    }}
                  >
                    ⚡ ValueError
                  </span>
                )}
              </div>
            );
          })}

          <div
            style={{
              marginTop: 8,
              fontFamily: FONT.sans,
              fontSize: 21,
              color: THEME.muted,
              lineHeight: 1.45,
            }}
          >
            Code parsed fine — an exception is a runtime signal unwinding frames until caught.
          </div>
        </div>

        {/* Right: Hierarchy Tree */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* BaseException */}
          <div
            style={{
              padding: "24px 28px",
              borderRadius: 18,
              backgroundColor: "rgba(30, 12, 22, 0.86)",
              border: `1.5px solid ${THEME.coral}66`,
              opacity: baseSpring,
              transform: `translateY(${interpolate(baseSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: FONT.mono, fontSize: 32, fontWeight: 700, color: "#FDA4AF" }}>
                BaseException
              </span>
              <span
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  backgroundColor: "rgba(244, 63, 94, 0.2)",
                  color: "#FDA4AF",
                  fontFamily: FONT.sans,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                ⛔ Do NOT catch with bare except:
              </span>
            </div>
            <div
              style={{
                marginTop: 12,
                display: "flex",
                gap: 18,
                fontFamily: FONT.mono,
                fontSize: 22,
                color: THEME.textSecondary,
              }}
            >
              <span>• KeyboardInterrupt (Ctrl+C)</span>
              <span>• SystemExit</span>
            </div>
          </div>

          {/* Exception */}
          <div
            style={{
              padding: "24px 28px",
              borderRadius: 18,
              backgroundColor: THEME.surface,
              border: `1.5px solid ${THEME.pythonBlue}66`,
              opacity: excSpring,
              transform: `translateY(${interpolate(excSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: FONT.mono, fontSize: 32, fontWeight: 700, color: THEME.pythonBlue }}>
                ↳ Exception
              </span>
              <span
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  backgroundColor: "rgba(16, 185, 129, 0.18)",
                  color: "#6EE7B7",
                  fontFamily: FONT.sans,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                ✅ Catch root for app errors
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 14,
                marginTop: 18,
              }}
            >
              {EXCEPTION_CHILDREN.map((node, i) => {
                const startFrames = [820, 975, 1115];
                const cardOpacity = interpolate(
                  frame - (startFrames[i] ?? 820),
                  [0, 16],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                return (
                  <div
                    key={node.group}
                    style={{
                      padding: "16px 18px",
                      borderRadius: 12,
                      backgroundColor: "rgba(15, 23, 42, 0.85)",
                      border: `1px solid ${node.color}55`,
                      opacity: cardOpacity,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONT.mono,
                        fontSize: 22,
                        fontWeight: 700,
                        color: node.color,
                        marginBottom: 8,
                      }}
                    >
                      {node.group}
                    </div>
                    {node.examples.map((ex) => (
                      <div
                        key={ex}
                        style={{
                          fontFamily: FONT.mono,
                          fontSize: 19,
                          color: THEME.textSecondary,
                          lineHeight: 1.5,
                        }}
                      >
                        • {ex}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <CalloutCard
        icon="💡"
        title="Key Takeaway"
        subtitle="Catching Exception lets Ctrl+C (KeyboardInterrupt) and sys.exit() pass through cleanly. Bare except: traps everything."
        accentColor={THEME.amber}
        delay={1165}
      />
    </AbsoluteFill>
  );
};
