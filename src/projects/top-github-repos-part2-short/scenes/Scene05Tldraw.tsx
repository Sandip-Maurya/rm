import React from "react";
import { MousePointer2, Shapes, Users } from "lucide-react";
import { SiReact } from "react-icons/si";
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
import { TerminalSnippetCard } from "../components/TerminalSnippetCard";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";
import tldrawIcon from "../content/assets/03-tldraw/icon.svg";
import liveCanvasImg from "../content/assets/03-tldraw/live-canvas-demo.png";
import { REPO_SNIPPETS } from "../content/snippets";

export const Scene05Tldraw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spoken cue: "Build an infinite canvas..." at local frame 86
  const canvasSpring = spring({
    frame: frame - 70,
    fps,
    config: { damping: 14, mass: 0.58, stiffness: 140 },
  });

  // Infinite canvas zoom-out effect from 1.24x down to 1.0x
  const canvasZoom = interpolate(frame, [95, 250], [1.22, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated multiplayer cursors gliding beside shapes without obscuring labels
  const aliceX = interpolate(frame, [100, 190, 260], [160, 585, 645], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const aliceY = interpolate(frame, [100, 190, 260], [125, 118, 155], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const agentX = interpolate(frame, [115, 210, 275], [640, 480, 445], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agentY = interpolate(frame, [115, 210, 275], [375, 342, 315], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const codeActive = frame < 86 ? [1] : [4];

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
        badge="04 • INFINITE CANVAS SDK"
        title="tldraw"
        repo="tldraw/tldraw"
        starsTarget={51.7}
        starsDecimals={1}
        accentColor={THEME.amber}
        extraTag="REACT"
        icon={
          <Img
            src={tldrawIcon}
            style={{ width: 60, height: 60, borderRadius: 14, objectFit: "contain" }}
          />
        }
      />

      {/* Compact 33px React Snippet */}
      <TerminalSnippetCard
        snippet={REPO_SNIPPETS.tldraw}
        enterDelay={6}
        activeLines={codeActive}
        fontSize={32}
      />

      {/* Live tldraw Infinite Canvas + Multiplayer Cursors */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          opacity: canvasSpring,
          translate: `0px ${interpolate(canvasSpring, [0, 1], [24, 0])}px`,
        }}
      >
        <BrowserFrame
          accentColor={THEME.amber}
          url={
            <span>
              <span style={{ color: THEME.amber }}>tldraw.com</span>
              <span style={{ color: THEME.textSecondary }}> • 100% Infinite</span>
            </span>
          }
          rightBadge={
            <span
              style={{
                padding: "5px 12px",
                borderRadius: 999,
                backgroundColor: "rgba(245, 158, 11, 0.2)",
                color: "#FCD34D",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Users size={18} />2 LIVE
            </span>
          }
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 460,
              backgroundColor: "#FFFFFF",
              overflow: "hidden",
            }}
          >
            <Img
              src={liveCanvasImg}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "46% 48%",
                scale: `${canvasZoom}`,
              }}
            />

            {/* Multiplayer Cursor 1: Dev */}
            <div
              style={{
                position: "absolute",
                left: aliceX,
                top: aliceY,
                display: "flex",
                alignItems: "center",
                gap: 6,
                pointerEvents: "none",
              }}
            >
              <MousePointer2 size={34} color="#0F172A" fill="#38BDF8" strokeWidth={2.2} />
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 999,
                  backgroundColor: "#0284C7",
                  color: "#FFFFFF",
                  fontFamily: FONT.mono,
                  fontSize: 22,
                  fontWeight: 900,
                  boxShadow: "0 6px 16px rgba(0,0,0,0.28)",
                }}
              >
                Alex
              </span>
            </div>

            {/* Multiplayer Cursor 2: AI */}
            <div
              style={{
                position: "absolute",
                left: agentX,
                top: agentY,
                display: "flex",
                alignItems: "center",
                gap: 6,
                pointerEvents: "none",
              }}
            >
              <MousePointer2 size={34} color="#0F172A" fill="#FACC15" strokeWidth={2.2} />
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 999,
                  backgroundColor: "#7C3AED",
                  color: "#FFFFFF",
                  fontFamily: FONT.mono,
                  fontSize: 22,
                  fontWeight: 900,
                  boxShadow: "0 6px 16px rgba(0,0,0,0.28)",
                }}
              >
                AI Agent
              </span>
            </div>
          </div>
        </BrowserFrame>
      </div>

      {/* Bottom 3-Feature Pills */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          gap: 12,
        }}
      >
        {[
          { icon: <Shapes size={26} color={THEME.amber} />, label: "Shapes & Arrows" },
          { icon: <Users size={26} color={THEME.cyan} />, label: "Multiplayer" },
          { icon: <SiReact size={26} color="#38BDF8" />, label: "React SDK" },
        ].map((pill) => (
          <div
            key={pill.label}
            style={{
              flex: 1,
              padding: "16px 12px",
              borderRadius: 18,
              backgroundColor: THEME.surface,
              border: `2px solid ${THEME.amber}77`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {pill.icon}
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 25,
                fontWeight: 800,
                color: THEME.text,
              }}
            >
              {pill.label}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
