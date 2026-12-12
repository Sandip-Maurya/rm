import React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Rocket, ShieldCheck, XCircle } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { ShortBackdrop } from "./components/ShortBackdrop";
import { COLORS, FONT } from "./constants";
import type { ShortThumbnailProps } from "./types";

export const ShortThumbnail: React.FC<ShortThumbnailProps> = ({
  variant = "before-launch",
}) => {
  if (variant === "mobile-trap") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.bg,
          padding: "140px 64px 200px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          fontFamily: FONT.sans,
        }}
      >
        <ShortBackdrop accentColor={COLORS.coral} />

        {/* Row 1: Category Badge */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: `2.5px solid ${COLORS.sky}`,
            fontFamily: FONT.mono,
            fontSize: 30,
            fontWeight: 700,
            color: "#BAE6FD",
            letterSpacing: "0.08em",
          }}
        >
          PRE-LAUNCH CHECKLIST • PT 1
        </div>

        {/* Row 2: Hook Headline */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 1.03,
            letterSpacing: "-0.025em",
            color: COLORS.text,
            textAlign: "center",
          }}
        >
          <div>5 LAUNCH TRAPS</div>
          <div style={{ color: COLORS.coral }}>AI MISSES!</div>
        </div>

        {/* Row 3: Minimal Phone Overflow Focal Visual */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: 390,
            height: 540,
            borderRadius: 50,
            backgroundColor: COLORS.surface,
            border: `6px solid #475569`,
            boxShadow: `0 0 0 3px ${COLORS.coral}99, 0 28px 75px rgba(244, 63, 94, 0.25)`,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Dynamic Island */}
            <div style={{ display: "flex", justifyContent: "center", paddingTop: 2 }}>
              <div
                style={{
                  width: 112,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: "#04070D",
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                }}
              />
            </div>

            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.text,
                borderBottom: `2px solid ${COLORS.border}`,
                paddingBottom: 12,
              }}
            >
              VibeApp
            </div>

            <div
              style={{
                padding: 20,
                borderRadius: 20,
                backgroundColor: COLORS.surfaceElevated,
                border: `2px solid ${COLORS.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.text }}>
                Ship Faster
              </div>
              <div
                style={{
                  width: 440,
                  padding: "18px 22px",
                  borderRadius: 16,
                  backgroundColor: COLORS.coral,
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                  boxShadow: "0 12px 30px rgba(244, 63, 94, 0.45)",
                }}
              >
                Get Started Now →
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                width: 120,
                height: 6,
                borderRadius: 999,
                backgroundColor: "rgba(148, 163, 184, 0.5)",
              }}
            />
          </div>

          {/* CLIPPED badge */}
          <div
            style={{
              position: "absolute",
              right: -130,
              top: 192,
              padding: "12px 24px",
              borderRadius: 16,
              backgroundColor: COLORS.coral,
              color: "#FFFFFF",
              fontFamily: FONT.mono,
              fontSize: 28,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 12px 30px rgba(244, 63, 94, 0.5)",
            }}
          >
            <AlertCircle size={28} />
            <span>BROKEN!</span>
          </div>
        </div>

        {/* Row 4: Bottom Topic Strip */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "18px 34px",
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            border: `2.5px solid ${COLORS.border}`,
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.text,
            textAlign: "center",
          }}
        >
          Mobile • 404 • OG • Legal • .env
        </div>
      </AbsoluteFill>
    );
  }

  // Default: "before-launch"
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        padding: "140px 64px 200px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 50,
        fontFamily: FONT.sans,
      }}
    >
      <ShortBackdrop accentColor={COLORS.amber} />

      {/* Row 1: Category Badge */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "12px 30px",
          borderRadius: 999,
          backgroundColor: "rgba(245, 158, 11, 0.16)",
          border: `2.5px solid ${COLORS.amber}`,
          fontFamily: FONT.mono,
          fontSize: 30,
          fontWeight: 700,
          color: "#FDE68A",
          letterSpacing: "0.08em",
        }}
      >
        VIBE-CODED SITE • PART 1
      </div>

      {/* Row 2: Curiosity Hook */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          fontSize: 98,
          fontWeight: 700,
          lineHeight: 1.03,
          letterSpacing: "-0.025em",
          color: COLORS.text,
          textAlign: "center",
        }}
      >
        <div>HOLD UP!</div>
        <div style={{ color: COLORS.amber }}>5 CHECKS FIRST</div>
      </div>

      {/* Row 3: Launch Alert + Checklist Focal Card */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          padding: "36px 38px",
          borderRadius: 34,
          backgroundColor: COLORS.surface,
          border: `3.5px solid ${COLORS.amber}`,
          boxShadow: "0 24px 70px rgba(245, 158, 11, 0.2)",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 20,
            borderBottom: `2px solid ${COLORS.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                backgroundColor: `${COLORS.amber}22`,
                border: `2px solid ${COLORS.amber}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AlertTriangle size={40} color={COLORS.amber} />
            </div>
            <div>
              <div style={{ fontFamily: FONT.mono, fontSize: 26, color: COLORS.textMuted }}>
                production-build
              </div>
              <div style={{ fontSize: 38, fontWeight: 700, color: COLORS.text }}>
                my-vibe-site.app
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "14px 28px",
              borderRadius: 16,
              backgroundColor: COLORS.amber,
              fontSize: 30,
              fontWeight: 700,
              color: "#090D16",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Rocket size={28} />
            <span>WAIT!</span>
          </div>
        </div>

        {/* 3 Hero Highlights inside card */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {["Mobile 390px + 404 Page", "Domain, Favicon & OG Card", "Analytics, Legal & .env Audit"].map(
            (line) => (
              <div
                key={line}
                style={{
                  padding: "18px 24px",
                  borderRadius: 18,
                  backgroundColor: COLORS.surfaceElevated,
                  border: `2px solid ${COLORS.emerald}66`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  fontSize: 34,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                <CheckCircle2 size={34} color={COLORS.emerald} />
                <span>{line}</span>
              </div>
            )
          )}
        </div>
      </div>

      {/* Row 4: Clean Contrast Strip */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          display: "flex",
          gap: 24,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 112,
            borderRadius: 22,
            backgroundColor: "rgba(244, 63, 94, 0.16)",
            border: `2.5px solid ${COLORS.coral}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            fontSize: 32,
            fontWeight: 600,
            color: "#FECDD3",
          }}
        >
          <XCircle size={34} color={COLORS.coral} />
          Skipped by AI
        </div>

        <div
          style={{
            flex: 1,
            height: 112,
            borderRadius: 22,
            backgroundColor: "rgba(16, 185, 129, 0.16)",
            border: `2.5px solid ${COLORS.emerald}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            fontSize: 32,
            fontWeight: 600,
            color: "#A7F3D0",
          }}
        >
          <ShieldCheck size={34} color={COLORS.emerald} />
          Safe to Launch
        </div>
      </div>
    </AbsoluteFill>
  );
};
