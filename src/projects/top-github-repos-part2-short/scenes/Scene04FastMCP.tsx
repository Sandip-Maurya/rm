import React from "react";
import { Bot, Database, FolderGit2, Globe, PenTool, Server } from "lucide-react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { RepoHeader } from "../components/RepoHeader";
import { TerminalSnippetCard } from "../components/TerminalSnippetCard";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import tldrawIcon from "../content/assets/03-tldraw/icon.svg";
import brandWavesVideo from "../content/assets/04-fastmcp/brand-animated-dark.mp4";
import fastmcpIcon from "../content/assets/04-fastmcp/favicon-dark.svg";
import fastmcpWordmark from "../content/assets/04-fastmcp/wordmark-white.svg";
import { REPO_SNIPPETS } from "../content/snippets";

export type FastMcpDiagramVariant =
  | "hub"
  | "active-trace"
  | "plugin-bus"
  | "tldraw-sketch";

export type Scene04FastMCPProps = {
  readonly diagramVariant?: FastMcpDiagramVariant;
};

export const Scene04FastMCP: React.FC<Scene04FastMCPProps> = ({
  diagramVariant = "plugin-bus",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const diagramSpring = spring({
    frame: frame - 52,
    fps,
    config: { damping: 14, mass: 0.58, stiffness: 140 },
  });

  const toolsSpring = spring({
    frame: frame - 102,
    fps,
    config: { damping: 13, mass: 0.56, stiffness: 150 },
  });

  const codeLines = frame < 78 ? [1, 3] : [3, 4, 5];

  const pulse = ((frame - 70) % 45) / 45;
  const topDotY = interpolate(Math.max(0, pulse), [0, 1], [6, 54]);
  const botDotY = interpolate(Math.max(0, pulse), [0, 1], [4, 56]);

  // Active trace phase: 0..0.5 request goes down (gold), 0.5..1 response returns (emerald)
  const isReturning = frame >= 145;

  const renderHubOrActiveTrace = (isActiveTrace: boolean) => (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: diagramSpring,
        translate: `0px ${interpolate(diagramSpring, [0, 1], [20, 0])}px`,
      }}
    >
      {/* Tier 1: Single LLM Model Box */}
      <div
        style={{
          padding: "14px 30px",
          borderRadius: 20,
          backgroundColor: isActiveTrace && isReturning ? "rgba(16, 185, 129, 0.2)" : "rgba(168, 85, 247, 0.22)",
          border: `2.5px solid ${isActiveTrace && isReturning ? THEME.emerald : THEME.violet}`,
          boxShadow: `0 12px 32px rgba(168, 85, 247, 0.28)`,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <Bot size={36} color={isActiveTrace && isReturning ? "#6EE7B7" : "#E9D5FF"} />
        <div>
          <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 900, color: THEME.text }}>
            LLM Model
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 700, color: isActiveTrace && isReturning ? "#6EE7B7" : "#E9D5FF" }}>
            {isActiveTrace
              ? isReturning
                ? 'Got JSON: "Dune" ✓'
                : 'call: search_books("Dune")'
              : "Claude • Cursor • GPT"}
          </div>
        </div>
      </div>

      {/* SVG Branch Connectors: LLM -> 2 MCP Servers */}
      <svg width="620" height="58" viewBox="0 0 620 58" style={{ display: "block", overflow: "visible" }}>
        {/* Left branch (highlighted in active-trace) */}
        <path
          d="M 310 0 L 310 24 L 155 24 L 155 58"
          fill="none"
          stroke={isActiveTrace ? (isReturning ? THEME.emerald : THEME.gold) : THEME.cyan}
          strokeWidth={isActiveTrace ? "4.5" : "3.5"}
          strokeDasharray="8 6"
        />
        {/* Right branch (dimmed in active-trace) */}
        <path
          d="M 310 0 L 310 24 L 465 24 L 465 58"
          fill="none"
          stroke={THEME.cyan}
          strokeOpacity={isActiveTrace ? 0.3 : 1}
          strokeWidth="3.5"
          strokeDasharray="8 6"
        />
        {frame >= 70 && (
          <>
            <circle
              cx={
                isActiveTrace && isReturning
                  ? interpolate(pulse, [0, 0.55], [155, 310], { extrapolateRight: "clamp" })
                  : pulse < 0.45
                    ? 310
                    : interpolate(pulse, [0.45, 1], [310, 155])
              }
              cy={isActiveTrace && isReturning ? interpolate(pulse, [0, 1], [54, 6]) : topDotY}
              r={isActiveTrace ? "8" : "7"}
              fill={isActiveTrace && isReturning ? THEME.emerald : THEME.gold}
            />
            {!isActiveTrace && (
              <circle
                cx={pulse < 0.45 ? 310 : interpolate(pulse, [0.45, 1], [310, 465])}
                cy={topDotY}
                r="7"
                fill={THEME.gold}
              />
            )}
          </>
        )}
      </svg>

      {/* Tier 2: Large "Powered by FastMCP" Container housing 2 MCP Servers */}
      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: 24,
          overflow: "hidden",
          border: `3px solid ${THEME.cyan}`,
          backgroundColor: THEME.bgElevated,
          boxShadow: "0 22px 54px rgba(56, 189, 248, 0.24)",
          padding: "16px 18px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <OffthreadVideo
          src={brandWavesVideo}
          muted
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.22,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 22,
                fontWeight: 900,
                color: "#7DD3FC",
                letterSpacing: "0.05em",
              }}
            >
              POWERED BY
            </span>
            <Img src={fastmcpWordmark} style={{ height: 28, objectFit: "contain" }} />
          </div>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: isActiveTrace
                ? "rgba(250, 204, 21, 0.22)"
                : "rgba(16, 185, 129, 0.24)",
              border: `1.5px solid ${isActiveTrace ? THEME.gold : THEME.emerald}`,
              fontFamily: FONT.mono,
              fontSize: 22,
              fontWeight: 900,
              color: isActiveTrace ? THEME.gold : "#6EE7B7",
            }}
          >
            {isActiveTrace ? (isReturning ? "200 OK ✓" : "CALLING...") : "@mcp.tool"}
          </span>
        </div>

        {/* 2 Side-by-Side MCP Server Boxes */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            gap: 14,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: 18,
              backgroundColor: isActiveTrace
                ? isReturning
                  ? "rgba(16, 185, 129, 0.16)"
                  : "rgba(250, 204, 21, 0.14)"
                : "rgba(9, 13, 22, 0.92)",
              border: `2.5px solid ${
                isActiveTrace ? (isReturning ? THEME.emerald : THEME.gold) : THEME.cyan
              }`,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Server size={30} color={isActiveTrace ? (isReturning ? THEME.emerald : THEME.gold) : THEME.cyan} />
            <div>
              <div style={{ fontFamily: FONT.sans, fontSize: 27, fontWeight: 900, color: THEME.text }}>
                MCP Server 1
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 700, color: isActiveTrace ? THEME.text : "#7DD3FC" }}>
                search_books()
              </div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: 18,
              backgroundColor: "rgba(9, 13, 22, 0.92)",
              border: `2px solid ${THEME.cyan}`,
              opacity: isActiveTrace ? 0.36 : 1,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Server size={30} color={THEME.cyan} />
            <div>
              <div style={{ fontFamily: FONT.sans, fontSize: 27, fontWeight: 900, color: THEME.text }}>
                MCP Server 2
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 700, color: "#7DD3FC" }}>
                query_metrics()
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SVG Branch Connectors: 2 MCP Servers -> 3 External Tools / APIs / DB */}
      <svg width="720" height="58" viewBox="0 0 720 58" style={{ display: "block", overflow: "visible" }}>
        <path
          d="M 180 0 L 180 28 L 110 28 L 110 58"
          fill="none"
          stroke={isActiveTrace ? (isReturning ? THEME.emerald : THEME.gold) : THEME.emerald}
          strokeWidth={isActiveTrace ? "4.5" : "3.5"}
          strokeDasharray="8 6"
        />
        <path
          d="M 180 0 L 180 28 L 360 28 L 360 58"
          fill="none"
          stroke={THEME.emerald}
          strokeOpacity={isActiveTrace ? 0.25 : 1}
          strokeWidth="3.5"
          strokeDasharray="8 6"
        />
        <path
          d="M 540 0 L 540 28 L 360 28 L 360 58"
          fill="none"
          stroke={THEME.emerald}
          strokeOpacity={isActiveTrace ? 0.25 : 1}
          strokeWidth="3.5"
          strokeDasharray="8 6"
        />
        <path
          d="M 540 0 L 540 28 L 610 28 L 610 58"
          fill="none"
          stroke={THEME.emerald}
          strokeOpacity={isActiveTrace ? 0.25 : 1}
          strokeWidth="3.5"
          strokeDasharray="8 6"
        />
        {frame >= 100 && (
          <>
            <circle
              cx={110}
              cy={isActiveTrace && isReturning ? interpolate(pulse, [0, 1], [56, 4]) : botDotY}
              r={isActiveTrace ? "8" : "6.5"}
              fill={isActiveTrace && isReturning ? THEME.emerald : THEME.gold}
            />
            {!isActiveTrace && (
              <>
                <circle cx={360} cy={botDotY} r="6.5" fill={THEME.emerald} />
                <circle cx={610} cy={botDotY} r="6.5" fill={THEME.emerald} />
              </>
            )}
          </>
        )}
      </svg>

      {/* Tier 3: 3 External API / DB / Tool Boxes */}
      <div
        style={{
          width: "100%",
          display: "flex",
          gap: 12,
          opacity: toolsSpring,
          translate: `0px ${interpolate(toolsSpring, [0, 1], [14, 0])}px`,
        }}
      >
        {[
          { icon: <Globe size={28} color={THEME.amber} />, label: "REST API", sub: isActiveTrace ? "{ JSON }" : undefined, color: isActiveTrace ? THEME.emerald : THEME.amber, active: true },
          { icon: <Database size={28} color={THEME.emerald} />, label: "SQL / DB", color: THEME.emerald, active: !isActiveTrace },
          { icon: <FolderGit2 size={28} color={THEME.coral} />, label: "Files / Git", color: THEME.coral, active: !isActiveTrace },
        ].map((ext) => (
          <div
            key={ext.label}
            style={{
              flex: 1,
              padding: "14px 12px",
              borderRadius: 18,
              backgroundColor: isActiveTrace && ext.active ? "rgba(16, 185, 129, 0.18)" : THEME.surface,
              border: `2.5px solid ${ext.color}`,
              opacity: ext.active ? 1 : 0.36,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {ext.icon}
              <span style={{ fontFamily: FONT.sans, fontSize: 26, fontWeight: 900, color: THEME.text }}>
                {ext.label}
              </span>
            </div>
            {ext.sub && (
              <span style={{ fontFamily: FONT.mono, fontSize: 20, fontWeight: 900, color: "#6EE7B7" }}>
                {ext.sub}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderPluginBus = () => (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        opacity: diagramSpring,
        translate: `0px ${interpolate(diagramSpring, [0, 1], [20, 0])}px`,
      }}
    >
      {/* Top Docked LLM Module */}
      <div
        style={{
          alignSelf: "center",
          width: "66%",
          padding: "16px 24px",
          borderRadius: "22px 22px 0 0",
          backgroundColor: "rgba(168, 85, 247, 0.24)",
          border: `3px solid ${THEME.violet}`,
          borderBottom: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <Bot size={38} color="#E9D5FF" />
        <div>
          <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 900, color: THEME.text }}>
            LLM Model
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 700, color: "#E9D5FF" }}>
            Claude • Cursor • GPT
          </div>
        </div>
      </div>

      {/* Center Docked Port Strip */}
      <div
        style={{
          alignSelf: "center",
          padding: "4px 20px",
          backgroundColor: THEME.cyan,
          borderRadius: "8px 8px 0 0",
          fontFamily: FONT.mono,
          fontSize: 20,
          fontWeight: 900,
          color: "#090D16",
          letterSpacing: "0.06em",
        }}
      >
        ▼ MCP PROTOCOL PORT ▼
      </div>

      {/* Full-Width Horizontal Engine Bar: POWERED BY FastMCP */}
      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: 24,
          overflow: "hidden",
          border: `3px solid ${THEME.cyan}`,
          backgroundColor: THEME.bgElevated,
          boxShadow: "0 22px 54px rgba(56, 189, 248, 0.25)",
          padding: "18px 20px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <OffthreadVideo
          src={brandWavesVideo}
          muted
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.24,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 900, color: "#7DD3FC" }}>
              POWERED BY
            </span>
            <Img src={fastmcpWordmark} style={{ height: 28, objectFit: "contain" }} />
          </div>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: "rgba(16, 185, 129, 0.24)",
              border: `1.5px solid ${THEME.emerald}`,
              fontFamily: FONT.mono,
              fontSize: 22,
              fontWeight: 900,
              color: "#6EE7B7",
            }}
          >
            2 SERVERS ACTIVE
          </span>
        </div>

        {/* Snapped Server Blocks */}
        <div style={{ position: "relative", zIndex: 1, display: "flex", gap: 14 }}>
          {[
            { name: "MCP Server 1", fn: "search_books()", port: "PORT A" },
            { name: "MCP Server 2", fn: "query_metrics()", port: "PORT B" },
          ].map((s) => (
            <div
              key={s.name}
              style={{
                flex: 1,
                padding: "16px 18px",
                borderRadius: 18,
                backgroundColor: "rgba(9, 13, 22, 0.94)",
                border: `2.5px solid ${THEME.cyan}`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Server size={28} color={THEME.cyan} />
                <span style={{ fontFamily: FONT.mono, fontSize: 19, fontWeight: 900, color: THEME.gold }}>
                  {s.port}
                </span>
              </div>
              <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: THEME.text }}>
                {s.name}
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 700, color: "#7DD3FC" }}>
                {s.fn}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hardware Port Pins Bridging Directly Into 3 Docked External Modules */}
      <div style={{ display: "flex", justifyContent: "space-around", padding: "0 40px" }}>
        {[THEME.amber, THEME.emerald, THEME.coral].map((c, idx) => (
          <div
            key={idx}
            style={{
              width: 36,
              height: 16,
              backgroundColor: c,
              borderRadius: "0 0 6px 6px",
            }}
          />
        ))}
      </div>

      <div
        style={{
          display: "flex",
          gap: 12,
          opacity: toolsSpring,
          translate: `0px ${interpolate(toolsSpring, [0, 1], [12, 0])}px`,
        }}
      >
        {[
          { icon: <Globe size={28} color={THEME.amber} />, label: "REST API", sub: "External HTTP", color: THEME.amber },
          { icon: <Database size={28} color={THEME.emerald} />, label: "SQL / DB", sub: "Postgres / DuckDB", color: THEME.emerald },
          { icon: <FolderGit2 size={28} color={THEME.coral} />, label: "Files / Git", sub: "Local Tools", color: THEME.coral },
        ].map((ext) => (
          <div
            key={ext.label}
            style={{
              flex: 1,
              padding: "16px 12px",
              borderRadius: 18,
              backgroundColor: THEME.surface,
              border: `2.5px solid ${ext.color}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {ext.icon}
              <span style={{ fontFamily: FONT.sans, fontSize: 26, fontWeight: 900, color: THEME.text }}>
                {ext.label}
              </span>
            </div>
            <span style={{ fontFamily: FONT.mono, fontSize: 20, fontWeight: 700, color: THEME.textSecondary }}>
              {ext.sub}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTldrawSketch = () => (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        borderRadius: 26,
        overflow: "hidden",
        border: `3px solid ${THEME.cyan}`,
        backgroundColor: "#FAFAFA",
        backgroundImage: "radial-gradient(rgba(15, 23, 42, 0.14) 1.5px, transparent 1.5px)",
        backgroundSize: "22px 22px",
        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6)",
        padding: "16px 20px 22px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: diagramSpring,
        translate: `0px ${interpolate(diagramSpring, [0, 1], [20, 0])}px`,
      }}
    >
      {/* Mini tldraw Whiteboard Header Bar */}
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Img src={tldrawIcon} style={{ width: 28, height: 28, borderRadius: 6 }} />
          <span style={{ fontFamily: FONT.mono, fontSize: 21, fontWeight: 900, color: "#0F172A" }}>
            architecture.tldr
          </span>
        </div>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: "#FEF3C7",
            border: "2px solid #0F172A",
            fontFamily: FONT.sans,
            fontSize: 20,
            fontWeight: 900,
            color: "#0F172A",
          }}
        >
          <PenTool size={18} /> Sketch View
        </span>
      </div>

      {/* Tier 1: Sketchy LLM Model Box */}
      <div
        style={{
          padding: "12px 28px",
          borderRadius: 16,
          backgroundColor: "#EDE9FE",
          border: "3.5px solid #1E293B",
          boxShadow: "5px 5px 0px #1E293B",
          rotate: "-0.8deg",
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Bot size={34} color="#5B21B6" />
        <div>
          <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#0F172A" }}>
            LLM Model
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 21, fontWeight: 800, color: "#5B21B6" }}>
            Claude / Cursor
          </div>
        </div>
      </div>

      {/* Hand-drawn Curved SVG Arrows: LLM -> 2 MCP Servers */}
      <svg width="560" height="54" viewBox="0 0 560 54" style={{ display: "block", overflow: "visible" }}>
        <path
          d="M 275 2 Q 210 26 145 48"
          fill="none"
          stroke="#1E293B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <polygon points="140,51 154,49 147,39" fill="#1E293B" />
        <path
          d="M 285 2 Q 350 26 415 48"
          fill="none"
          stroke="#1E293B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <polygon points="420,51 413,39 406,49" fill="#1E293B" />
      </svg>

      {/* Tier 2: Large Hand-Drawn Dashed "Powered by FastMCP" Zone */}
      <div
        style={{
          width: "100%",
          padding: "14px 16px 18px",
          borderRadius: 20,
          backgroundColor: "rgba(224, 242, 254, 0.72)",
          border: "3.5px dashed #0284C7",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT.sans, fontSize: 24, fontWeight: 900, color: "#0369A1" }}>
            ⚡ Powered by FastMCP
          </span>
          <span
            style={{
              padding: "3px 12px",
              borderRadius: 8,
              backgroundColor: "#FEF08A",
              border: "2.5px solid #1E293B",
              boxShadow: "3px 3px 0px #1E293B",
              fontFamily: FONT.mono,
              fontSize: 20,
              fontWeight: 900,
              color: "#0F172A",
              rotate: "1.5deg",
            }}
          >
            @mcp.tool
          </span>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {[
            { name: "MCP Server 1", sub: "search_books()", tilt: "-0.7deg", bg: "#FFFFFF" },
            { name: "MCP Server 2", sub: "query_metrics()", tilt: "0.7deg", bg: "#FFFFFF" },
          ].map((srv) => (
            <div
              key={srv.name}
              style={{
                flex: 1,
                padding: "12px 14px",
                borderRadius: 14,
                backgroundColor: srv.bg,
                border: "3px solid #1E293B",
                boxShadow: "5px 5px 0px #1E293B",
                rotate: srv.tilt,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Server size={28} color="#0284C7" />
              <div>
                <div style={{ fontFamily: FONT.sans, fontSize: 25, fontWeight: 900, color: "#0F172A" }}>
                  {srv.name}
                </div>
                <div style={{ fontFamily: FONT.mono, fontSize: 20, fontWeight: 800, color: "#0369A1" }}>
                  {srv.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hand-drawn Arrows down to External API / DB / Files */}
      <svg width="680" height="52" viewBox="0 0 680 52" style={{ display: "block", overflow: "visible" }}>
        <path d="M 165 2 Q 130 26 105 46" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="101,50 114,46 106,38" fill="#1E293B" />
        <path d="M 190 2 Q 265 26 335 46" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="340,49 332,38 327,49" fill="#1E293B" />
        <path d="M 490 2 Q 415 26 345 46" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 515 2 Q 550 26 575 46" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="579,50 574,38 566,46" fill="#1E293B" />
      </svg>

      {/* Tier 3: Sketchy Pastel External Tool Boxes */}
      <div
        style={{
          width: "100%",
          display: "flex",
          gap: 12,
          opacity: toolsSpring,
        }}
      >
        {[
          { icon: <Globe size={26} color="#B45309" />, label: "REST API", bg: "#FEF3C7", tilt: "-0.8deg" },
          { icon: <Database size={26} color="#047857" />, label: "SQL / DB", bg: "#DCFCE7", tilt: "0.5deg" },
          { icon: <FolderGit2 size={26} color="#BE185D" />, label: "Files / Git", bg: "#FCE7F3", tilt: "-0.5deg" },
        ].map((ext) => (
          <div
            key={ext.label}
            style={{
              flex: 1,
              padding: "12px 10px",
              borderRadius: 14,
              backgroundColor: ext.bg,
              border: "3px solid #1E293B",
              boxShadow: "4px 4px 0px #1E293B",
              rotate: ext.tilt,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {ext.icon}
            <span style={{ fontFamily: FONT.sans, fontSize: 25, fontWeight: 900, color: "#0F172A" }}>
              {ext.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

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
      <VerticalBackdrop accentColor={THEME.cyan} />

      <RepoHeader
        badge="03 • PYTHON TO AI TOOLS"
        title="FastMCP"
        repo="PrefectHQ/fastmcp"
        starsTarget={28.9}
        starsDecimals={1}
        accentColor={THEME.cyan}
        extraTag="96M DL/MO"
        icon={
          <Img
            src={fastmcpIcon}
            style={{ width: 60, height: 60, borderRadius: 12, objectFit: "contain" }}
          />
        }
      />

      {/* Top Code Snippet Card (Kept as approved) */}
      <TerminalSnippetCard
        snippet={REPO_SNIPPETS.fastmcp}
        enterDelay={8}
        activeLines={codeLines}
        fontSize={33}
      />

      {diagramVariant === "plugin-bus"
        ? renderPluginBus()
        : diagramVariant === "tldraw-sketch"
          ? renderTldrawSketch()
          : renderHubOrActiveTrace(diagramVariant === "active-trace")}

      {/* Bottom Install Pill (Kept as approved) */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "16px 22px",
          borderRadius: 18,
          backgroundColor: THEME.bgElevated,
          border: `2px solid ${THEME.cyan}77`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: FONT.mono, fontSize: 30, fontWeight: 800, color: THEME.text }}>
          $ uv add fastmcp
        </span>
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 24,
            fontWeight: 900,
            color: THEME.cyan,
            padding: "5px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(56, 189, 248, 0.18)",
          }}
        >
          MCP
        </span>
      </div>
    </AbsoluteFill>
  );
};
