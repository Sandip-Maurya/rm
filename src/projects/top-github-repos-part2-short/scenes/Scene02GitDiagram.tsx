import React from "react";
import {
  ArrowDown,
  ArrowRight,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { RepoHeader } from "../components/RepoHeader";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import diagramBadge from "../content/assets/01-gitdiagram/diagram-badge.svg";

export const Scene02GitDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spoken cue: "Replace github.com with gitdiagram.com" at local frame 67
  const swapped = frame >= 67;
  const swapSpring = spring({
    frame: frame - 67,
    fps,
    config: { damping: 12, mass: 0.54, stiffness: 160 },
  });

  const diagramSpring = spring({
    frame: frame - 90,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 135 },
  });

  const branchSpring = spring({
    frame: frame - 135,
    fps,
    config: { damping: 13, mass: 0.55, stiffness: 145 },
  });

  const dbSpring = spring({
    frame: frame - 175,
    fps,
    config: { damping: 13, mass: 0.55, stiffness: 145 },
  });

  const nodesSpring = spring({
    frame: frame - 195,
    fps,
    config: { damping: 13, mass: 0.55, stiffness: 150 },
  });

  // Subtle pulse highlighting clickable node
  const activeNode = frame >= 180 ? "routes" : "app";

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
      <VerticalBackdrop accentColor={THEME.violet} />

      <RepoHeader
        badge="01 • REPO TO ARCHITECTURE"
        title="GitDiagram"
        repo="ahmedkhaleel2004/gitdiagram"
        starsTarget={19.2}
        starsDecimals={1}
        accentColor={THEME.violet}
        icon={<GitBranch size={62} color={THEME.violet} />}
      />

      {/* Hero URL Morph Card: github.com -> gitdiagram.com */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "20px 24px",
          borderRadius: 24,
          backgroundColor: THEME.bgElevated,
          border: `2.5px solid ${swapped ? THEME.violet : THEME.borderBright}`,
          boxShadow: swapped
            ? "0 20px 50px rgba(168, 85, 247, 0.28)"
            : "0 18px 44px rgba(0, 0, 0, 0.5)",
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
          }}
        >
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 24,
              fontWeight: 900,
              color: swapped ? "#E9D5FF" : THEME.muted,
              letterSpacing: "0.04em",
            }}
          >
            {swapped ? "1-WORD URL TRICK" : "ANY GITHUB URL"}
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: swapped
                ? "rgba(168, 85, 247, 0.24)"
                : "rgba(148, 163, 184, 0.16)",
              fontFamily: FONT.mono,
              fontSize: 24,
              fontWeight: 900,
              color: swapped ? "#E9D5FF" : THEME.textSecondary,
            }}
          >
            <Sparkles size={20} />
            {swapped ? "hub → diagram" : "READY"}
          </span>
        </div>

        <div
          style={{
            padding: "16px 20px",
            borderRadius: 16,
            backgroundColor: "#050811",
            border: `2px solid ${swapped ? THEME.violet : THEME.border}`,
            fontFamily: FONT.mono,
            fontSize: 34,
            fontWeight: 900,
            color: THEME.text,
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <span>git</span>
          {!swapped ? (
            <span
              style={{
                color: THEME.coral,
                backgroundColor: "rgba(244, 63, 94, 0.2)",
                padding: "2px 8px",
                borderRadius: 8,
              }}
            >
              hub
            </span>
          ) : (
            <span
              style={{
                color: "#E9D5FF",
                backgroundColor: "rgba(168, 85, 247, 0.36)",
                border: `2px solid ${THEME.violet}`,
                padding: "2px 10px",
                borderRadius: 10,
                scale: `${interpolate(swapSpring, [0, 1], [1.18, 1])}`,
              }}
            >
              diagram
            </span>
          )}
          <span style={{ color: THEME.textSecondary }}>.com/pallets/flask</span>
        </div>
      </div>

      {/* Clean Mobile-Readable 5-Node Architecture Diagram Inside GitDiagram Browser */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          opacity: diagramSpring,
          translate: `0px ${interpolate(diagramSpring, [0, 1], [24, 0])}px`,
        }}
      >
        <BrowserFrame
          accentColor={THEME.violet}
          url={
            <span>
              <span style={{ color: "#C084FC" }}>gitdiagram.com</span>
              <span style={{ color: THEME.textSecondary }}>/pallets/flask</span>
            </span>
          }
          rightBadge={
            <Img src={diagramBadge} style={{ height: 34, objectFit: "contain" }} />
          }
        >
          <div
            style={{
              position: "relative",
              padding: "26px 24px 28px",
              backgroundColor: "#F5F3FF",
              backgroundImage:
                "radial-gradient(rgba(124, 58, 237, 0.14) 1.5px, transparent 1.5px)",
              backgroundSize: "24px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            {/* Node 1: HTTP Request */}
            <div
              style={{
                padding: "12px 28px",
                borderRadius: 999,
                backgroundColor: "#E0F2FE",
                border: "3px solid #0284C7",
                boxShadow: "4px 4px 0px #0F172A",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONT.sans,
                fontSize: 28,
                fontWeight: 900,
                color: "#0F172A",
              }}
            >
              <Globe size={28} color="#0284C7" />
              HTTP Request
            </div>

            <ArrowDown size={28} color="#475569" strokeWidth={3} />

            {/* Node 2: Flask App Core */}
            <div
              style={{
                width: "78%",
                padding: "16px 22px",
                borderRadius: 18,
                backgroundColor: activeNode === "app" ? "#DDD6FE" : "#EDE9FE",
                border: "3px solid #7C3AED",
                boxShadow: "5px 5px 0px #0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 900, color: "#0F172A" }}>
                  Flask Core
                </div>
                <div style={{ fontFamily: FONT.mono, fontSize: 24, fontWeight: 800, color: "#5B21B6" }}>
                  src/flask/app.py
                </div>
              </div>
              <FileCode2 size={32} color="#6D28D9" />
            </div>

            {/* Split Arrows */}
            <div
              style={{
                width: "68%",
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              <ArrowDown size={28} color="#475569" strokeWidth={3} />
              <ArrowDown size={28} color="#475569" strokeWidth={3} />
            </div>

            {/* Tier 3: 2 Clean Branch Nodes */}
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: 16,
                opacity: branchSpring,
                scale: `${interpolate(branchSpring, [0, 1], [0.92, 1])}`,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "16px 18px",
                  borderRadius: 18,
                  backgroundColor: activeNode === "routes" ? "#FEF3C7" : "#FFFBEB",
                  border: "3px solid #D97706",
                  boxShadow: "5px 5px 0px #0F172A",
                }}
              >
                <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#0F172A" }}>
                  URL Router
                </div>
                <div style={{ fontFamily: FONT.mono, fontSize: 23, fontWeight: 800, color: "#B45309" }}>
                  routing.py
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "16px 18px",
                  borderRadius: 18,
                  backgroundColor: "#DCFCE7",
                  border: "3px solid #059669",
                  boxShadow: "5px 5px 0px #0F172A",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ShieldCheck size={26} color="#059669" />
                  <span style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#0F172A" }}>
                    Auth Guard
                  </span>
                </div>
                <div style={{ fontFamily: FONT.mono, fontSize: 23, fontWeight: 800, color: "#047857" }}>
                  sessions.py
                </div>
              </div>
            </div>

            <ArrowDown size={28} color="#475569" strokeWidth={3} />

            {/* Tier 4: Templates + DB */}
            <div
              style={{
                width: "82%",
                padding: "15px 22px",
                borderRadius: 18,
                backgroundColor: "#FCE7F3",
                border: "3px solid #DB2777",
                boxShadow: "5px 5px 0px #0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: dbSpring,
                translate: `0px ${interpolate(dbSpring, [0, 1], [14, 0])}px`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Database size={30} color="#BE185D" />
                <div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#0F172A" }}>
                    Response + Jinja2
                  </div>
                  <div style={{ fontFamily: FONT.mono, fontSize: 23, fontWeight: 800, color: "#9D174D" }}>
                    templating.py
                  </div>
                </div>
              </div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: "#0F172A",
                  color: "#FACC15",
                  fontFamily: FONT.mono,
                  fontSize: 22,
                  fontWeight: 900,
                }}
              >
                <MousePointerClick size={20} /> CLICK
              </span>
            </div>
          </div>
        </BrowserFrame>
      </div>

      {/* Bottom Interactive Architecture Summary Strip */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "18px 22px",
          borderRadius: 20,
          backgroundColor: THEME.surface,
          border: `2px solid ${THEME.violet}88`,
          opacity: nodesSpring,
          translate: `0px ${interpolate(nodesSpring, [0, 1], [16, 0])}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: FONT.mono, fontSize: 26, fontWeight: 900, color: THEME.cyan }}>
            Click any node
          </span>
          <ArrowRight size={24} color={THEME.muted} />
          <span style={{ fontFamily: FONT.mono, fontSize: 26, fontWeight: 900, color: THEME.emerald }}>
            Opens source file
          </span>
        </div>
        <span
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(168, 85, 247, 0.22)",
            fontFamily: FONT.mono,
            fontSize: 24,
            fontWeight: 900,
            color: "#E9D5FF",
          }}
        >
          1-CLICK MAP
        </span>
      </div>
    </AbsoluteFill>
  );
};
