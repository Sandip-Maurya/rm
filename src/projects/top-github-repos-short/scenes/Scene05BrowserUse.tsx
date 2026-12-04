import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lock,
  MousePointer2,
  RotateCw,
  XCircle,
} from "lucide-react";
import { SiPython } from "react-icons/si";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ChromeWheelIcon, CommandPill } from "../components/BrandIcons";
import { RepoHeader } from "../components/RepoHeader";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

export const Scene05BrowserUse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const browserSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
  });

  const clickedBtn = frame >= 138;
  const filledForm = frame >= 173;
  const killedScrapers = frame >= 203;

  // Cursor glides across form: Email -> Plan -> Create Account button
  const cursorX = interpolate(frame, [65, 138, 173, 220], [180, 620, 320, 690], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [65, 138, 173, 220], [280, 560, 345, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickScale =
    (frame >= 136 && frame <= 146) || (frame >= 171 && frame <= 181) ? 0.8 : 1;

  return (
    <AbsoluteFill
      style={{
        paddingTop: SAFE_ZONE.top,
        paddingBottom: SAFE_ZONE.bottom,
        paddingLeft: SAFE_ZONE.left,
        paddingRight: SAFE_ZONE.right,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <VerticalBackdrop accentColor={THEME.amber} />

      <RepoHeader
        badge="04 • REAL EYES IN CHROME"
        title="Browser Use"
        repo="browser-use/browser-use"
        starsTarget={120}
        starsSuffix="k"
        accentColor={THEME.amber}
        icon={<ChromeWheelIcon size={58} />}
      />

      {/* Real Google Chrome Browser Shell + Bright SaaS Form Page */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          borderRadius: 24,
          overflow: "hidden",
          border: `2.5px solid ${THEME.amber}`,
          boxShadow: "0 26px 68px rgba(0, 0, 0, 0.65)",
          backgroundColor: "#E2E8F0",
          opacity: browserSpring,
          translate: `0px ${interpolate(browserSpring, [0, 1], [24, 0])}px`,
        }}
      >
        {/* Chrome Tab Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 18px 0",
            backgroundColor: "#1E293B",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", gap: 8, paddingBottom: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 20px",
                borderRadius: "14px 14px 0 0",
                backgroundColor: "#334155",
              }}
            >
              <ChromeWheelIcon size={24} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#F8FAFC",
                }}
              >
                Create Account — Demo SaaS
              </span>
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              paddingBottom: 10,
              fontFamily: FONT.mono,
              fontSize: 20,
              fontWeight: 800,
              color: THEME.gold,
            }}
          >
            <SiPython size={22} color="#38BDF8" />
            AI AGENT
          </div>
        </div>

        {/* Chrome Toolbar + Address Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 18px",
            backgroundColor: "#334155",
            borderBottom: "1px solid #475569",
          }}
        >
          <ArrowLeft size={22} color="#94A3B8" />
          <ArrowRight size={22} color="#64748B" />
          <RotateCw size={20} color="#94A3B8" />
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 16px",
              borderRadius: 999,
              backgroundColor: "#0F172A",
              fontFamily: FONT.mono,
              fontSize: 22,
              color: "#CBD5E1",
            }}
          >
            <Lock size={18} color={THEME.emerald} />
            <span>https://app.acme-saas.dev/signup</span>
          </div>
        </div>

        {/* Crisp Light SaaS Form Page Inside Chrome */}
        <div
          style={{
            position: "relative",
            padding: "28px 28px 30px",
            backgroundColor: "#F8FAFC",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#0F172A",
                }}
              >
                Start Free Workspace
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#64748B",
                }}
              >
                Auto-navigated by Browser Use vision
              </div>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: 999,
                backgroundColor: "#DBEAFE",
                color: "#1D4ED8",
                fontFamily: FONT.mono,
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              <Eye size={20} />
              VISION
            </div>
          </div>

          {/* Field [1]: Email */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 20,
                fontWeight: 700,
                color: "#334155",
                marginBottom: 6,
              }}
            >
              Work Email
            </div>
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 12,
                backgroundColor: "#FFFFFF",
                border: `2.5px solid ${filledForm ? THEME.emerald : "#3B82F6"}`,
                fontFamily: FONT.mono,
                fontSize: 26,
                fontWeight: 700,
                color: filledForm ? "#0F172A" : "#94A3B8",
              }}
            >
              {filledForm ? "dev@acme-team.io" : "Enter work email..."}
            </div>
            <span
              style={{
                position: "absolute",
                top: 22,
                right: 12,
                padding: "3px 10px",
                borderRadius: 6,
                backgroundColor: "#2563EB",
                color: "#FFFFFF",
                fontFamily: FONT.mono,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              [1]
            </span>
          </div>

          {/* Field [2]: Plan Selector */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 20,
                fontWeight: 700,
                color: "#334155",
                marginBottom: 6,
              }}
            >
              Select Plan
            </div>
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 12,
                backgroundColor: "#FFFFFF",
                border: "2px solid #CBD5E1",
                fontFamily: FONT.sans,
                fontSize: 26,
                fontWeight: 700,
                color: "#0F172A",
              }}
            >
              Pro Workspace — $20/mo
            </div>
            <span
              style={{
                position: "absolute",
                top: 22,
                right: 12,
                padding: "3px 10px",
                borderRadius: 6,
                backgroundColor: "#D97706",
                color: "#FFFFFF",
                fontFamily: FONT.mono,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              [2]
            </span>
          </div>

          {/* Button [3]: Submit */}
          <div style={{ position: "relative", marginTop: 4 }}>
            <div
              style={{
                width: "100%",
                padding: "18px 24px",
                borderRadius: 14,
                backgroundColor: clickedBtn ? "#059669" : "#2563EB",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontSize: 28,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 10px 24px rgba(37, 99, 235, 0.25)",
              }}
            >
              {clickedBtn ? (
                <>
                  <CheckCircle2 size={28} /> Account Created!
                </>
              ) : (
                "Create Account →"
              )}
            </div>
            <span
              style={{
                position: "absolute",
                top: -10,
                right: 12,
                padding: "3px 10px",
                borderRadius: 6,
                backgroundColor: "#059669",
                color: "#FFFFFF",
                fontFamily: FONT.mono,
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              [3]
            </span>
          </div>
        </div>

        {/* Crisp Vector Mouse Pointer */}
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            scale: `${clickScale}`,
            filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.45))",
            pointerEvents: "none",
          }}
        >
          <MousePointer2 size={46} color="#0F172A" fill="#FACC15" strokeWidth={2} />
        </div>
      </div>

      {/* Bottom Pill: No Brittle Scrapers + 1-line Import */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 22px",
            borderRadius: 16,
            backgroundColor: killedScrapers
              ? "rgba(16, 185, 129, 0.18)"
              : THEME.surface,
            border: `2px solid ${killedScrapers ? THEME.emerald : THEME.borderBright}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <XCircle size={26} color={THEME.coral} />
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 24,
                fontWeight: 700,
                color: THEME.muted,
                textDecoration: "line-through",
              }}
            >
              Brittle XPath / CSS
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 24,
              fontWeight: 900,
              color: "#6EE7B7",
            }}
          >
            REAL VISION ✓
          </span>
        </div>

        <CommandPill
          command="from browser_use import Agent"
          accentColor={THEME.amber}
          tag="PYTHON"
        />
      </div>
    </AbsoluteFill>
  );
};
