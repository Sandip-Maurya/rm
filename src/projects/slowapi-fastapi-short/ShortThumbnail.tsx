import React from "react";
import { ShieldCheck, XOctagon, Zap } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT, SAFE_ZONE } from "./constants";

export interface ShortThumbnailProps {
  variant?: "why-slowapi" | "429-shield";
}

export const ShortThumbnail: React.FC<ShortThumbnailProps> = ({
  variant = "why-slowapi",
}) => {
  const isShield = variant === "429-shield";

  if (!isShield) {
    return (
      <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
        {/* Dot Grid + Subtle FastAPI Teal Spotlight */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `radial-gradient(${COLORS.gridDot} 2px, transparent 2px)`,
            backgroundSize: "36px 36px",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 50% 45%, rgba(0, 150, 136, 0.16) 0%, transparent 62%)",
            zIndex: 0,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            paddingTop: SAFE_ZONE.top,
            paddingLeft: SAFE_ZONE.left,
            width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
            height: 1920 - SAFE_ZONE.bottom,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 64,
          }}
        >
          {/* Top Series Pill */}
          <div
            style={{
              padding: "14px 34px",
              borderRadius: 999,
              backgroundColor: COLORS.surface,
              border: "2px solid rgba(148, 163, 184, 0.45)",
              fontFamily: FONT.mono,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.textSecondary,
              letterSpacing: "0.08em",
            }}
          >
            PYTHON • LIBRARIES &amp; FRAMEWORKS
          </div>

          {/* Main Centered Hook */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 108,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.06,
                color: COLORS.text,
              }}
            >
              Why{" "}
              <span style={{ color: COLORS.coralLight }}>SlowAPI</span>
            </div>

            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 72,
                fontWeight: 600,
                color: COLORS.textSecondary,
                lineHeight: 1.0,
              }}
            >
              with
            </div>

            {/* Official FastAPI Teal-Green Styled Wordmark */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 20,
                padding: "22px 46px",
                borderRadius: 28,
                backgroundColor: "#004D45",
                border: "3px solid #009688",
                boxShadow: "0 20px 54px rgba(0, 150, 136, 0.28)",
              }}
            >
              <Zap size={74} color="#2DD4BF" fill="#2DD4BF" />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 104,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.0,
                  color: "#F8FAFC",
                }}
              >
                FastAPI?
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${COLORS.gridDot} 2px, transparent 2px)`,
          backgroundSize: "36px 36px",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, ${COLORS.emerald}16 0%, transparent 60%)`,
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: SAFE_ZONE.top + 30,
          paddingLeft: SAFE_ZONE.left,
          width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
          height: 1920 - SAFE_ZONE.bottom,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 60,
        }}
      >
        <div
          style={{
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${COLORS.emerald}`,
            fontFamily: FONT.mono,
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.emeraldLight,
            letterSpacing: "0.06em",
          }}
        >
          FASTAPI + SLOWAPI
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.04,
              color: COLORS.text,
            }}
          >
            Stop API
          </div>
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.04,
              color: COLORS.emeraldLight,
            }}
          >
            Abuse Fast
          </div>
        </div>

        <div
          style={{
            width: 820,
            padding: "44px 40px",
            borderRadius: 32,
            backgroundColor: COLORS.surface,
            border: `3px solid ${COLORS.emerald}`,
            boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
            display: "flex",
            flexDirection: "column",
            gap: 32,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <ShieldCheck size={52} color={COLORS.emeraldLight} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 40,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                SlowAPI Shield
              </span>
            </div>

            <span
              style={{
                padding: "12px 24px",
                borderRadius: 16,
                backgroundColor: "#0B2922",
                border: `2px solid ${COLORS.emerald}`,
                fontFamily: FONT.mono,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.emeraldLight,
              }}
            >
              5 / MIN
            </span>
          </div>

          <div
            style={{
              padding: "26px 30px",
              borderRadius: 20,
              backgroundColor: "#260E18",
              border: `2px solid ${COLORS.coral}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <XOctagon size={38} color={COLORS.coralLight} />
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 32,
                  fontWeight: 700,
                  color: COLORS.coralLight,
                }}
              >
                429 Too Many Requests
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "16px 36px",
            borderRadius: 999,
            backgroundColor: COLORS.surfaceElevated,
            border: `2px solid ${COLORS.sky}`,
            fontFamily: FONT.sans,
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.text,
          }}
        >
          Setup • Features • Trade-Offs
        </div>
      </div>
    </AbsoluteFill>
  );
};
