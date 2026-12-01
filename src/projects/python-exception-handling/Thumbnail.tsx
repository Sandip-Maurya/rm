import React from "react";
import { AbsoluteFill } from "remotion";
import { Backdrop } from "./components/Backdrop";
import { FONT, THEME } from "./constants";

export type ThumbnailVariant = "looks-harmless" | "zero-logs" | "ctrl-c";

export interface ThumbnailProps {
  variant?: ThumbnailVariant;
}

export const Thumbnail: React.FC<ThumbnailProps> = ({
  variant = "looks-harmless",
}) => {
  if (variant === "zero-logs") {
    return (
      <AbsoluteFill
        style={{
          padding: "56px 68px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
        }}
      >
        <Backdrop accentColor={THEME.coral} />

        {/* Left: Zero-Log Mystery */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 26,
            flex: "0 0 46%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(56, 189, 248, 0.14)",
                border: `1.5px solid ${THEME.pythonBlue}66`,
                fontFamily: FONT.mono,
                fontSize: 22,
                fontWeight: 700,
                color: THEME.pythonBlue,
                letterSpacing: "0.08em",
              }}
            >
              PYTHON
            </div>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(244, 63, 94, 0.15)",
                border: `1.5px solid ${THEME.coral}66`,
                fontFamily: FONT.mono,
                fontSize: 22,
                fontWeight: 700,
                color: "#FDA4AF",
              }}
            >
              except: pass
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 94,
              fontWeight: 900,
              lineHeight: 1.03,
              letterSpacing: "-0.035em",
              color: THEME.text,
            }}
          >
            <div>Zero Logs.</div>
            <div style={{ color: THEME.coral }}>2 AM.</div>
          </div>

          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 30,
              fontWeight: 600,
              color: THEME.textSecondary,
            }}
          >
            How production silently broke
          </div>
        </div>

        {/* Right: Empty Terminal Mystery */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            flex: 1,
            transform: "rotate(-1.5deg)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -18,
              borderRadius: 34,
              background: `radial-gradient(circle at 55% 60%, ${THEME.coral}35, transparent 70%)`,
              filter: "blur(24px)",
            }}
          />
          <div
            style={{
              position: "relative",
              backgroundColor: "#060913",
              border: `2px solid ${THEME.coral}88`,
              borderRadius: 24,
              overflow: "hidden",
              boxShadow: "0 30px 70px rgba(0, 0, 0, 0.65)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 24px",
                backgroundColor: "rgba(30, 41, 59, 0.8)",
                borderBottom: `1px solid ${THEME.border}`,
              }}
            >
              <div style={{ display: "flex", gap: 10 }}>
                <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#EF4444" }} />
                <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#10B981" }} />
              </div>
              <span style={{ fontFamily: FONT.mono, fontSize: 20, color: THEME.muted, fontWeight: 600 }}>
                prod.log
              </span>
            </div>

            <div
              style={{
                padding: "36px 34px",
                fontFamily: FONT.mono,
                fontSize: 34,
                lineHeight: 1.75,
                fontWeight: 600,
              }}
            >
              <div style={{ color: THEME.muted }}>&gt; status: FAILED</div>
              <div style={{ color: "#FDA4AF" }}>&gt; logs: (empty)</div>
              <div style={{ color: THEME.pythonYellow }}>&gt; return: None</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                <span style={{ color: THEME.coral }}>&gt;</span>
                <span
                  style={{
                    width: 22,
                    height: 36,
                    backgroundColor: THEME.coral,
                    display: "inline-block",
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (variant === "ctrl-c") {
    return (
      <AbsoluteFill
        style={{
          padding: "56px 68px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
        }}
      >
        <Backdrop accentColor={THEME.amber} />

        {/* Left: Surprising Technical Fact */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 26,
            flex: "0 0 47%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(56, 189, 248, 0.14)",
                border: `1.5px solid ${THEME.pythonBlue}66`,
                fontFamily: FONT.mono,
                fontSize: 22,
                fontWeight: 700,
                color: THEME.pythonBlue,
                letterSpacing: "0.08em",
              }}
            >
              PYTHON
            </div>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(245, 158, 11, 0.16)",
                border: `1.5px solid ${THEME.amber}66`,
                fontFamily: FONT.mono,
                fontSize: 22,
                fontWeight: 700,
                color: "#FDE68A",
              }}
            >
              BaseException
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 94,
              fontWeight: 900,
              lineHeight: 1.03,
              letterSpacing: "-0.035em",
              color: THEME.text,
            }}
          >
            <div>Blocks</div>
            <div style={{ color: THEME.pythonYellow }}>Ctrl + C?!</div>
          </div>

          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 30,
              fontWeight: 600,
              color: THEME.textSecondary,
            }}
          >
            Why{" "}
            <span style={{ fontFamily: FONT.mono, color: "#FDA4AF", fontWeight: 700 }}>
              except:
            </span>{" "}
            traps everything
          </div>
        </div>

        {/* Right: Ctrl + C Keycaps + Tiny Code Pill */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            transform: "rotate(-1.5deg)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                padding: "28px 42px",
                borderRadius: 22,
                backgroundColor: THEME.bgElevated,
                border: `2.5px solid ${THEME.borderBright}`,
                boxShadow: "0 14px 0 #1E293B, 0 26px 50px rgba(0,0,0,0.6)",
                fontFamily: FONT.mono,
                fontSize: 58,
                fontWeight: 800,
                color: THEME.text,
              }}
            >
              Ctrl
            </div>
            <span style={{ fontFamily: FONT.sans, fontSize: 50, fontWeight: 800, color: THEME.muted }}>
              +
            </span>
            <div
              style={{
                padding: "28px 46px",
                borderRadius: 22,
                backgroundColor: THEME.bgElevated,
                border: `2.5px solid ${THEME.coral}88`,
                boxShadow: "0 14px 0 #4C0519, 0 26px 50px rgba(244,63,94,0.28)",
                fontFamily: FONT.mono,
                fontSize: 58,
                fontWeight: 800,
                color: "#FDA4AF",
              }}
            >
              C
            </div>
            <div
              style={{
                marginLeft: 6,
                fontSize: 56,
              }}
            >
              🔒
            </div>
          </div>

          <div
            style={{
              width: "100%",
              padding: "24px 32px",
              borderRadius: 20,
              backgroundColor: "rgba(30, 12, 22, 0.88)",
              border: `2px solid ${THEME.coral}77`,
              fontFamily: FONT.mono,
              fontSize: 38,
              lineHeight: 1.5,
              fontWeight: 600,
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div>
              <span style={{ color: THEME.kw }}>except</span>
              <span style={{ color: THEME.text }}>:</span>{" "}
              <span style={{ color: THEME.muted, fontSize: 28 }}># catches Ctrl+C!</span>
            </div>
            <div>
              {"    "}
              <span style={{ color: THEME.kw }}>pass</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Default: "looks-harmless"
  return (
    <AbsoluteFill
      style={{
        padding: "56px 68px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 48,
      }}
    >
      <Backdrop accentColor={THEME.coral} />

      {/* Left Column: Minimal Curiosity Hook */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 26,
          flex: "0 0 46%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(56, 189, 248, 0.14)",
              border: `1.5px solid ${THEME.pythonBlue}66`,
              fontFamily: FONT.mono,
              fontSize: 22,
              fontWeight: 700,
              color: THEME.pythonBlue,
              letterSpacing: "0.08em",
            }}
          >
            PYTHON
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(244, 63, 94, 0.15)",
              border: `1.5px solid ${THEME.coral}66`,
              fontFamily: FONT.mono,
              fontSize: 22,
              fontWeight: 700,
              color: "#FDA4AF",
              letterSpacing: "0.06em",
            }}
          >
            02:00 AM
          </div>
        </div>

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 96,
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            color: THEME.text,
          }}
        >
          <div>Looks</div>
          <div style={{ color: THEME.pythonYellow }}>Harmless?</div>
        </div>

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 30,
            fontWeight: 600,
            color: THEME.textSecondary,
            lineHeight: 1.35,
          }}
        >
          The hidden trap in{" "}
          <span style={{ fontFamily: FONT.mono, color: "#FDA4AF", fontWeight: 700 }}>
            try / except
          </span>
        </div>
      </div>

      {/* Right Column: Oversized Clean Code Card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          transform: "rotate(-1.5deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -18,
            borderRadius: 34,
            background: `radial-gradient(circle at 60% 65%, ${THEME.coral}38, transparent 70%)`,
            filter: "blur(24px)",
          }}
        />

        <div
          style={{
            position: "relative",
            backgroundColor: THEME.bgElevated,
            border: `2px solid ${THEME.coral}88`,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 30px 70px rgba(0, 0, 0, 0.65)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              backgroundColor: "rgba(30, 41, 59, 0.8)",
              borderBottom: `1px solid ${THEME.border}`,
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#EF4444" }} />
              <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
              <span style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#10B981" }} />
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 20,
                color: THEME.muted,
                fontWeight: 600,
              }}
            >
              prod.py
            </span>
          </div>

          <div
            style={{
              padding: "30px 0",
              fontFamily: FONT.mono,
              fontSize: 44,
              lineHeight: 1.5,
              fontWeight: 600,
            }}
          >
            <div style={{ padding: "4px 32px", color: THEME.kw }}>try:</div>
            <div style={{ padding: "4px 32px", color: THEME.text }}>
              {"    "}run_task()
            </div>
            <div
              style={{
                padding: "4px 32px",
                backgroundColor: "rgba(244, 63, 94, 0.18)",
                borderLeft: `6px solid ${THEME.coral}`,
                color: "#FDA4AF",
              }}
            >
              <span style={{ color: THEME.kw }}>except</span>
              <span style={{ color: THEME.text }}>:</span>
            </div>
            <div
              style={{
                padding: "4px 32px",
                backgroundColor: "rgba(244, 63, 94, 0.18)",
                borderLeft: `6px solid ${THEME.coral}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>
                {"    "}
                <span style={{ color: THEME.kw }}>pass</span>
              </span>
              <span
                style={{
                  padding: "2px 16px",
                  borderRadius: 999,
                  backgroundColor: "rgba(244, 63, 94, 0.3)",
                  color: "#FFE4E6",
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                ?
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
