import React from "react";
import { AbsoluteFill } from "remotion";
import { VerticalBackdrop } from "./components/VerticalBackdrop";
import { FONT, THEME } from "./constants";

export type ShortThumbnailVariant =
  | "five-jobs"
  | "million-trick"
  | "repl-secret";

export type ShortThumbnailProps = {
  readonly variant?: ShortThumbnailVariant;
};

const AlertBadge: React.FC<{
  readonly label: string;
  readonly color: string;
  readonly textColor?: string;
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
      color: textColor ?? color,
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
  variant = "five-jobs",
}) => {
  if (variant === "million-trick") {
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
        <VerticalBackdrop accentColor={THEME.emerald} />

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
          <AlertBadge label="🐍 VALID PYTHON?!" color={THEME.emerald} textColor="#6EE7B7" />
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
            <div>WHY USE</div>
            <div style={{ color: THEME.pythonYellow }}>1_000_000?</div>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
          <div
            style={{
              position: "absolute",
              inset: -24,
              borderRadius: 40,
              background: `radial-gradient(circle, ${THEME.emerald}44, transparent 70%)`,
              filter: "blur(28px)",
            }}
          />
          <div
            style={{
              position: "relative",
              backgroundColor: THEME.bgElevated,
              border: `3px solid ${THEME.emerald}AA`,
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
              <span style={{ fontFamily: FONT.mono, fontSize: 26, fontWeight: 700, color: "#6EE7B7" }}>
                numbers.py
              </span>
            </div>

            <div
              style={{
                padding: "40px 36px",
                fontFamily: FONT.mono,
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.6,
              }}
            >
              <div style={{ color: THEME.text }}>
                n = <span style={{ color: THEME.pythonYellow }}>1_000_000</span>
              </div>
              <div
                style={{
                  marginTop: 18,
                  padding: "14px 22px",
                  borderRadius: 16,
                  backgroundColor: "rgba(16, 185, 129, 0.2)",
                  borderLeft: `7px solid ${THEME.emerald}`,
                  color: "#6EE7B7",
                }}
              >
                n == 1000000 # True!
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            padding: "20px 38px",
            borderRadius: 20,
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: `2.5px solid ${THEME.pythonBlue}AA`,
            fontFamily: FONT.sans,
            fontSize: 38,
            fontWeight: 900,
            color: "#BAE6FD",
            textAlign: "center",
          }}
        >
          + 4 MORE UNDERSCORE TRICKS
        </div>
      </AbsoluteFill>
    );
  }

  if (variant === "repl-secret") {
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
          <AlertBadge label="⚡ PYTHON SHELL SECRET" color={THEME.amber} textColor="#FDE68A" />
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
            <div>WHAT DOES</div>
            <div style={{ color: THEME.amber }}>{"_ + 80 DO?"}</div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            backgroundColor: "#070B14",
            border: `3px solid ${THEME.amber}AA`,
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
            <span style={{ fontFamily: FONT.mono, fontSize: 26, fontWeight: 700, color: "#FDE68A" }}>
              python3 REPL
            </span>
          </div>

          <div
            style={{
              padding: "38px 36px",
              fontFamily: FONT.mono,
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1.55,
            }}
          >
            <div>
              <span style={{ color: THEME.amber }}>{">>> "}</span>
              <span style={{ color: THEME.text }}>42 * 10</span>
            </div>
            <div style={{ color: THEME.pythonBlue }}>420</div>
            <div style={{ marginTop: 10 }}>
              <span style={{ color: THEME.amber }}>{">>> "}</span>
              <span
                style={{
                  color: THEME.pythonYellow,
                  backgroundColor: "rgba(250, 204, 21, 0.22)",
                  padding: "2px 10px",
                  borderRadius: 10,
                }}
              >
                _
              </span>
              <span style={{ color: THEME.text }}> + 80</span>
            </div>
            <div style={{ color: THEME.emerald }}>500</div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            fontFamily: FONT.sans,
            fontSize: 40,
            fontWeight: 900,
            color: THEME.pythonYellow,
            textAlign: "center",
          }}
        >
          5 HIDDEN JOBS OF _ IN PYTHON
        </div>
      </AbsoluteFill>
    );
  }

  // Primary: "five-jobs"
  return (
    <AbsoluteFill
      style={{
        padding: "220px 64px 260px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
      }}
    >
      <VerticalBackdrop accentColor={THEME.pythonYellow} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          textAlign: "center",
        }}
      >
        <AlertBadge label="🐍 PYTHON SECRETS" color={THEME.pythonYellow} textColor="#FEF08A" />
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 108,
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            color: THEME.text,
          }}
        >
          <div>5 HIDDEN JOBS</div>
          <div style={{ color: THEME.pythonYellow }}>OF ONE SYMBOL</div>
        </div>
      </div>

      {/* Giant Focal _ Box */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            position: "absolute",
            inset: -28,
            borderRadius: 48,
            background: `radial-gradient(circle, ${THEME.pythonYellow}4D, transparent 70%)`,
            filter: "blur(30px)",
          }}
        />
        <div
          style={{
            position: "relative",
            width: 340,
            height: 280,
            borderRadius: 44,
            backgroundColor: THEME.bgElevated,
            border: `4px solid ${THEME.pythonYellow}`,
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.72)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
          }}
        >
          <div
            style={{
              width: 156,
              height: 26,
              borderRadius: 8,
              backgroundColor: THEME.pythonYellow,
              boxShadow: `0 0 32px ${THEME.pythonYellow}77`,
              marginTop: 20,
            }}
          />
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 26,
              fontWeight: 800,
              color: THEME.muted,
              letterSpacing: "0.1em",
            }}
          >
            UNDERSCORE
          </span>
        </div>
      </div>

      {/* 5 Mini Role Badges */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 16,
          width: "100%",
        }}
      >
        {[
          { text: "for _", color: THEME.pythonBlue },
          { text: "1_000_000", color: THEME.emerald },
          { text: ">>> _", color: THEME.amber },
          { text: "case _:", color: THEME.violet },
          { text: "__init__", color: THEME.pythonYellow },
        ].map((chip) => (
          <div
            key={chip.text}
            style={{
              padding: "16px 28px",
              borderRadius: 18,
              backgroundColor: THEME.surface,
              border: `2.5px solid ${chip.color}99`,
              fontFamily: FONT.mono,
              fontSize: 34,
              fontWeight: 900,
              color: chip.color,
            }}
          >
            {chip.text}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
