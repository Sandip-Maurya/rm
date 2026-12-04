import React from "react";
import {
  ArrowRight,
  Binary,
  Bot,
  FileCode2,
  GitBranch,
  Lock,
  ScanLine,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CommandPill } from "../components/BrandIcons";
import { RepoHeader } from "../components/RepoHeader";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

export const Scene02Rea: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mainSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
  });

  const revealSpring = spring({
    frame: frame - 127,
    fps,
    config: { damping: 13, mass: 0.56, stiffness: 145 },
  });

  const rebuiltSpring = spring({
    frame: frame - 190,
    fps,
    config: { damping: 13, mass: 0.56, stiffness: 145 },
  });

  const peelProgress = interpolate(frame, [120, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      <VerticalBackdrop accentColor={THEME.coral} />

      <RepoHeader
        badge="01 • REVERSE ENGINEER ANYTHING"
        title="REA"
        repo="morluto/rea"
        starsTarget={480}
        starsSuffix="k+"
        accentColor={THEME.coral}
        icon={<ScanLine size={62} color={THEME.coral} />}
      />

      {/* Split App Window: Left Locked Proprietary App | Right Blueprint Peel */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          borderRadius: 26,
          backgroundColor: THEME.bgElevated,
          border: `2.5px solid ${THEME.coral}`,
          overflow: "hidden",
          boxShadow: "0 26px 64px rgba(0, 0, 0, 0.65)",
          opacity: mainSpring,
          translate: `0px ${interpolate(mainSpring, [0, 1], [24, 0])}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 22px",
            backgroundColor: "#1E293B",
            borderBottom: `1px solid ${THEME.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
            </div>
            <span style={{ fontFamily: FONT.mono, fontSize: 23, fontWeight: 800, color: THEME.text }}>
              ProApp.exe / .asar
            </span>
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: peelProgress > 0.5 ? "rgba(16, 185, 129, 0.2)" : "rgba(244, 63, 94, 0.2)",
              fontFamily: FONT.mono,
              fontSize: 20,
              fontWeight: 800,
              color: peelProgress > 0.5 ? "#6EE7B7" : "#FDA4AF",
            }}
          >
            {peelProgress > 0.5 ? <Unlock size={18} /> : <Lock size={18} />}
            {peelProgress > 0.5 ? "CRACKED OPEN" : "NO SOURCE"}
          </span>
        </div>

        <div style={{ display: "flex", position: "relative", minHeight: 410 }}>
          <div
            style={{
              flex: 0.9,
              padding: "28px 20px",
              backgroundColor: "#111827",
              borderRight: `3px solid ${THEME.coral}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 24,
                backgroundColor: "rgba(244, 63, 94, 0.16)",
                border: `2.5px solid ${THEME.coral}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Lock size={52} color={THEME.coral} />
            </div>
            <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 900, color: THEME.text }}>
              Closed App
            </div>
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                backgroundColor: "rgba(244, 63, 94, 0.16)",
                fontFamily: FONT.mono,
                fontSize: 20,
                fontWeight: 800,
                color: "#FDA4AF",
              }}
            >
              0% Source Code
            </div>
            <div style={{ fontFamily: FONT.mono, fontSize: 19, color: THEME.dim }}>
              48 89 5C 24 08...
            </div>
          </div>

          <div
            style={{
              flex: 1.25,
              padding: "24px 20px",
              backgroundColor: "#0A192F",
              backgroundImage:
                "linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 14,
              opacity: interpolate(revealSpring, [0, 1], [0.18, 1]),
            }}
          >
            <div style={{ fontFamily: FONT.mono, fontSize: 20, fontWeight: 900, color: THEME.cyan }}>
              BLUEPRINT EXTRACTED
            </div>

            {[
              {
                icon: <Binary size={24} color={THEME.gold} />,
                title: "Binary + Ghidra",
                sub: "Traced 42 functions",
                color: THEME.gold,
              },
              {
                icon: <GitBranch size={24} color={THEME.cyan} />,
                title: "Hidden APIs",
                sub: "POST /v2/auth • AES",
                color: THEME.cyan,
              },
              {
                icon: <FileCode2 size={24} color={THEME.emerald} />,
                title: "Clean Rebuild",
                sub: "verifyUser() ✓",
                color: THEME.emerald,
              },
            ].map((step) => (
              <div
                key={step.title}
                style={{
                  padding: "14px 16px",
                  borderRadius: 14,
                  backgroundColor: "rgba(15, 23, 42, 0.88)",
                  border: `1.5px solid ${step.color}88`,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                {step.icon}
                <div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 23, fontWeight: 800, color: THEME.text }}>
                    {step.title}
                  </div>
                  <div style={{ fontFamily: FONT.mono, fontSize: 19, color: step.color }}>
                    {step.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Bridge Strip */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "18px 22px",
          borderRadius: 20,
          backgroundColor: THEME.surface,
          border: `2px solid ${THEME.emerald}88`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: rebuiltSpring,
          translate: `0px ${interpolate(rebuiltSpring, [0, 1], [16, 0])}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Bot size={32} color={THEME.cyan} />
          <span style={{ fontFamily: FONT.sans, fontSize: 26, fontWeight: 800, color: THEME.text }}>
            Claude / Cursor / Gemini
          </span>
          <ArrowRight size={24} color={THEME.muted} />
          <span style={{ fontFamily: FONT.mono, fontSize: 24, fontWeight: 900, color: THEME.gold }}>
            Ghidra
          </span>
        </div>
        <ShieldCheck size={30} color={THEME.emerald} />
      </div>

      <CommandPill command="$ npx rea-agents setup" accentColor={THEME.coral} tag="MCP" />
    </AbsoluteFill>
  );
};
