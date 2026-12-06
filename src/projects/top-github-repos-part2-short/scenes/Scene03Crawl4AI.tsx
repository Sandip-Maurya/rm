import React from "react";
import { ArrowDown, CheckCircle2, Globe, Sparkles, XCircle } from "lucide-react";
import { SiPython } from "react-icons/si";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { RepoHeader } from "../components/RepoHeader";
import { TerminalSnippetCard } from "../components/TerminalSnippetCard";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import crawlHomepage from "../content/assets/02-crawl4ai/homepage.png";
import poweredByNight from "../content/assets/02-crawl4ai/powered-by-night.svg";
import { REPO_SNIPPETS } from "../content/snippets";

export const Scene03Crawl4AI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spoken cue: "Turn messy websites into clean Markdown..." at local frame 78
  const transformed = frame >= 78;
  const cleanSpring = spring({
    frame: frame - 78,
    fps,
    config: { damping: 13, mass: 0.56, stiffness: 150 },
  });

  const codeActive = frame < 110 ? [1, 2] : [2, 3];

  const scanPct = interpolate(frame, [62, 108], [0, 100], {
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
      <VerticalBackdrop accentColor={THEME.emerald} />

      <RepoHeader
        badge="02 • AI-READY WEB CRAWLER"
        title="Crawl4AI"
        repo="unclecode/crawl4ai"
        starsTarget={88.5}
        starsDecimals={1}
        accentColor={THEME.emerald}
        icon={<Globe size={62} color={THEME.emerald} />}
        extraTag="PYTHON"
      />

      {/* Messy HTML vs Clean Markdown + JSON Transformation Card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {/* Top: Messy HTML */}
        <div
          style={{
            padding: "18px 22px",
            borderRadius: 20,
            backgroundColor: "rgba(244, 63, 94, 0.14)",
            border: `2.5px solid ${THEME.coral}`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            opacity: transformed ? 0.58 : 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <XCircle size={28} color={THEME.coral} />
              <span style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 900, color: "#FDA4AF" }}>
                Messy Website DOM
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 24,
                fontWeight: 900,
                color: "#FDA4AF",
                padding: "4px 12px",
                borderRadius: 999,
                backgroundColor: "rgba(244, 63, 94, 0.24)",
              }}
            >
              NOISY HTML
            </span>
          </div>
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 27,
              fontWeight: 700,
              color: THEME.textSecondary,
              lineHeight: 1.35,
            }}
          >
            {`<div class="nav-ad"><script>track()</script>`}
          </div>
        </div>

        {/* Sweep Arrow + Progress */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <ArrowDown size={34} color={THEME.emerald} />
          <div
            style={{
              flex: 1,
              height: 10,
              borderRadius: 999,
              backgroundColor: "rgba(148, 163, 184, 0.2)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${scanPct}%`,
                height: "100%",
                backgroundColor: THEME.emerald,
                borderRadius: 999,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 24,
              fontWeight: 900,
              color: THEME.emerald,
            }}
          >
            0.64s
          </span>
        </div>

        {/* Bottom: Clean Markdown + Structured JSON */}
        <div
          style={{
            padding: "20px 22px",
            borderRadius: 22,
            backgroundColor: "rgba(16, 185, 129, 0.16)",
            border: `3px solid ${THEME.emerald}`,
            boxShadow: `0 18px 46px rgba(16, 185, 129, 0.22)`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            opacity: interpolate(cleanSpring, [0, 1], [0.25, 1]),
            scale: `${interpolate(cleanSpring, [0, 1], [0.95, 1])}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <CheckCircle2 size={30} color={THEME.emerald} />
              <span style={{ fontFamily: FONT.sans, fontSize: 32, fontWeight: 900, color: "#6EE7B7" }}>
                Clean Markdown + JSON
              </span>
            </div>
            <Sparkles size={28} color={THEME.gold} />
          </div>
          <div
            style={{
              padding: "14px 16px",
              borderRadius: 14,
              backgroundColor: "#050811",
              fontFamily: FONT.mono,
              fontSize: 29,
              fontWeight: 700,
              color: THEME.text,
              lineHeight: 1.4,
            }}
          >
            <div>
              <span style={{ color: THEME.cyan }}># Pricing</span>
              {"  "}
              <span style={{ color: THEME.muted }}>|</span>
              {"  "}
              <span style={{ color: THEME.str }}>{`{"plan": "Pro", "usd": 20}`}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real Crawl4AI Homepage Benchmark Preview Strip */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          borderRadius: 22,
          overflow: "hidden",
          border: `2px solid ${THEME.borderBright}`,
          backgroundColor: THEME.bgElevated,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ position: "relative", width: "100%", height: 190, overflow: "hidden", backgroundColor: "#F6F5F1" }}>
          <Img
            src={crawlHomepage}
            style={{
              position: "absolute",
              width: 1960,
              maxWidth: "none",
              left: -885,
              top: -215,
            }}
          />
        </div>
        <div
          style={{
            padding: "12px 18px",
            backgroundColor: "#0B1220",
            borderTop: `1.5px solid ${THEME.emerald}66`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: FONT.mono, fontSize: 25, fontWeight: 900, color: THEME.text }}>
            <SiPython size={22} color={THEME.cyan} style={{ display: "inline", marginRight: 8 }} />
            pip install crawl4ai
          </span>
          <Img src={poweredByNight} style={{ height: 34, objectFit: "contain" }} />
        </div>
      </div>

      {/* Concise 3-line Code Card at 33px */}
      <TerminalSnippetCard
        snippet={REPO_SNIPPETS.crawl4ai}
        enterDelay={10}
        activeLines={codeActive}
        fontSize={32}
      />
    </AbsoluteFill>
  );
};
