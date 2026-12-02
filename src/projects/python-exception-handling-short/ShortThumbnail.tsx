import React from "react";
import { AbsoluteFill } from "remotion";
import { VerticalBackdrop } from "./components/VerticalBackdrop";
import { FONT, THEME } from "./constants";

export type ShortThumbnailVariant =
  | "danger-trap"
  | "zero-logs-alert"
  | "ctrl-c-lock";

export interface ShortThumbnailProps {
  variant?: ShortThumbnailVariant;
}

const AlertBadge: React.FC<{
  label: string;
  color: string;
  textColor?: string;
}> = ({ label, color, textColor }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: "14px 32px",
      borderRadius: 999,
      backgroundColor: `${color}24`,
      border: `2.5px solid ${color}`,
      fontFamily: FONT.mono,
      fontSize: 30,
      fontWeight: 800,
      letterSpacing: "0.08em",
      color: textColor ?? "#FCA5A5",
      boxShadow: `0 0 36px ${color}33`,
    }}
  >
    {label}
  </div>
);

const WindowDots: React.FC = () => (
  <div style={{ display: "flex", gap: 12 }}>
    <span style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#EF4444" }} />
    <span style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
    <span style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#10B981" }} />
  </div>
);

export const ShortThumbnail: React.FC<ShortThumbnailProps> = ({
  variant = "danger-trap",
}) => {
  if (variant === "zero-logs-alert") {
    return (
      <AbsoluteFill
        style={{
          padding: "240px 64px 280px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 54,
        }}
      >
        <VerticalBackdrop accentColor={THEME.coral} />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            textAlign: "center",
          }}
        >
          <AlertBadge label="🚨 02:00 AM ALERT" color={THEME.coral} textColor="#FECDD3" />
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 118,
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              color: THEME.text,
            }}
          >
            <div>ZERO LOGS.</div>
            <div style={{ color: THEME.coral }}>PROD DOWN.</div>
          </div>
        </div>

        {/* Minimal 3-line terminal card */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -24,
              borderRadius: 40,
              background: `radial-gradient(circle, ${THEME.coral}44, transparent 70%)`,
              filter: "blur(28px)",
            }}
          />
          <div
            style={{
              position: "relative",
              backgroundColor: "#060913",
              border: `3px solid ${THEME.coral}AA`,
              borderRadius: 28,
              overflow: "hidden",
              boxShadow: "0 30px 80px rgba(0, 0, 0, 0.72)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 30px",
                backgroundColor: "rgba(30, 41, 59, 0.85)",
                borderBottom: `1px solid ${THEME.border}`,
              }}
            >
              <WindowDots />
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#FDA4AF",
                }}
              >
                prod.log
              </span>
            </div>

            <div
              style={{
                padding: "40px 36px",
                fontFamily: FONT.mono,
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.7,
              }}
            >
              <div style={{ color: THEME.muted }}>
                status:{" "}
                <span style={{ color: THEME.coral, fontWeight: 900 }}>FAILED</span>
              </div>
              <div style={{ color: THEME.muted }}>
                logs:{" "}
                <span style={{ color: THEME.pythonYellow }}>(empty)</span>
              </div>
              <div
                style={{
                  marginTop: 18,
                  padding: "14px 22px",
                  borderRadius: 16,
                  backgroundColor: "rgba(244, 63, 94, 0.2)",
                  borderLeft: `7px solid ${THEME.coral}`,
                  color: "#FDA4AF",
                }}
              >
                cause: except: pass
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            fontFamily: FONT.sans,
            fontSize: 40,
            fontWeight: 800,
            color: THEME.pythonYellow,
            letterSpacing: "0.02em",
            textAlign: "center",
          }}
        >
          ⚠️ THE 2-LINE PYTHON TRAP
        </div>
      </AbsoluteFill>
    );
  }

  if (variant === "ctrl-c-lock") {
    return (
      <AbsoluteFill
        style={{
          padding: "240px 64px 280px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
        }}
      >
        <VerticalBackdrop accentColor={THEME.amber} />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            textAlign: "center",
          }}
        >
          <AlertBadge label="⛔ PYTHON WARNING" color={THEME.amber} textColor="#FDE68A" />
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 114,
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              color: THEME.text,
            }}
          >
            <div>BLOCKS</div>
            <div style={{ color: THEME.amber }}>CTRL + C?!</div>
          </div>
        </div>

        {/* Minimal Ctrl + C Keycaps + Lock */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 26,
          }}
        >
          {["Ctrl", "C"].map((key, i) => (
            <React.Fragment key={key}>
              {i === 1 && (
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 64,
                    fontWeight: 900,
                    color: THEME.muted,
                  }}
                >
                  +
                </span>
              )}
              <div
                style={{
                  minWidth: key === "Ctrl" ? 210 : 150,
                  height: 150,
                  padding: "0 34px",
                  borderRadius: 28,
                  backgroundColor: "#111827",
                  border: `3.5px solid ${THEME.amber}`,
                  borderBottom: `12px solid ${THEME.amber}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT.mono,
                  fontSize: 60,
                  fontWeight: 900,
                  color: THEME.text,
                  boxShadow: `0 22px 60px ${THEME.amber}33`,
                }}
              >
                {key}
              </div>
            </React.Fragment>
          ))}
          <div
            style={{
              marginLeft: 8,
              width: 110,
              height: 110,
              borderRadius: "50%",
              backgroundColor: "rgba(244, 63, 94, 0.2)",
              border: `3.5px solid ${THEME.coral}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 54,
              boxShadow: `0 0 40px ${THEME.coral}44`,
            }}
          >
            🔒
          </div>
        </div>

        {/* 2-line guilty code */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            padding: "32px 40px",
            borderRadius: 26,
            backgroundColor: "#0B1120",
            border: `3px solid ${THEME.coral}99`,
            borderLeft: `10px solid ${THEME.coral}`,
            fontFamily: FONT.mono,
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.45,
            boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
          }}
        >
          <div style={{ color: THEME.kw }}>
            except<span style={{ color: THEME.text }}>:</span>
          </div>
          <div style={{ color: "#FDA4AF", paddingLeft: 56 }}>pass</div>
        </div>
      </AbsoluteFill>
    );
  }

  // Primary: "danger-trap" (Minimal Alert Card)
  return (
    <AbsoluteFill
      style={{
        padding: "230px 64px 270px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 54,
      }}
    >
      <VerticalBackdrop accentColor={THEME.coral} />

      {/* 1. Top Warning Pill + Huge 3-word Hook */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          textAlign: "center",
        }}
      >
        <AlertBadge label="⚠️ PYTHON BUG ALERT" color={THEME.coral} textColor="#FECDD3" />
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 112,
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            color: THEME.text,
          }}
        >
          <div>NEVER WRITE</div>
          <div style={{ color: THEME.amber }}>THIS CODE.</div>
        </div>
      </div>

      {/* 2. Single Focal 4-line Code Card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -26,
            borderRadius: 42,
            background: `radial-gradient(circle, ${THEME.coral}4D, transparent 70%)`,
            filter: "blur(28px)",
          }}
        />
        <div
          style={{
            position: "relative",
            backgroundColor: THEME.bgElevated,
            border: `3px solid ${THEME.coral}AA`,
            borderRadius: 28,
            overflow: "hidden",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.72)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 30px",
              backgroundColor: "rgba(30, 41, 59, 0.85)",
              borderBottom: `1px solid ${THEME.border}`,
            }}
          >
            <WindowDots />
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 26,
                fontWeight: 800,
                color: THEME.coral,
                letterSpacing: "0.06em",
              }}
            >
              ⚠️ DANGER
            </span>
          </div>

          <div
            style={{
              padding: "36px 0",
              fontFamily: FONT.mono,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.5,
              whiteSpace: "pre",
            }}
          >
            <div style={{ padding: "4px 40px", color: THEME.kw }}>
              try<span style={{ color: THEME.text }}>:</span>
            </div>
            <div style={{ padding: "4px 40px", color: THEME.text }}>
              {"    "}run()
            </div>
            <div
              style={{
                padding: "4px 34px",
                backgroundColor: "rgba(244, 63, 94, 0.22)",
                borderLeft: `8px solid ${THEME.coral}`,
                color: THEME.kw,
              }}
            >
              except<span style={{ color: THEME.text }}>:</span>
            </div>
            <div
              style={{
                padding: "4px 34px",
                backgroundColor: "rgba(244, 63, 94, 0.22)",
                borderLeft: `8px solid ${THEME.coral}`,
                color: "#FDA4AF",
              }}
            >
              {"    "}pass
            </div>
          </div>
        </div>
      </div>

      {/* 3. Single Bottom Impact Line */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "20px 38px",
          borderRadius: 20,
          backgroundColor: "rgba(245, 158, 11, 0.16)",
          border: `2.5px solid ${THEME.amber}AA`,
          fontFamily: FONT.sans,
          fontSize: 38,
          fontWeight: 900,
          color: "#FDE68A",
          letterSpacing: "0.02em",
          textAlign: "center",
        }}
      >
        HIDES CRASHES • TRAPS CTRL+C
      </div>
    </AbsoluteFill>
  );
};
