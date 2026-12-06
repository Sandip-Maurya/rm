import React from "react";
import { CheckCircle2, Layers, SlidersHorizontal, XCircle } from "lucide-react";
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
import dataflowGraphImg from "../content/assets/05-marimo/docs-dataflow-graph.jpg";
import marimoLogo from "../content/assets/05-marimo/marimo-logotype-thick.svg";

export const Scene06Marimo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spoken cues: "Python notebooks..." at +75f, "Change one slider..." at +132f
  const compareSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, mass: 0.58, stiffness: 140 },
  });

  const frameSpring = spring({
    frame: frame - 64,
    fps,
    config: { damping: 14, mass: 0.58, stiffness: 140 },
  });

  // Live animated slider value sweeping from 2 -> 9 matching readme-ui.mp4 (e^x)
  const sliderVal = Math.round(
    interpolate(frame, [132, 225], [2, 8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const expVal = Math.exp(sliderVal).toFixed(1);
  const sliderPct = ((sliderVal - 1) / 8) * 100;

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
        badge="05 • REACTIVE PYTHON NOTEBOOKS"
        title="Marimo"
        repo="marimo-team/marimo"
        starsTarget={23.9}
        starsDecimals={1}
        accentColor={THEME.coral}
        extraTag="PURE .PY"
        icon={<Layers size={60} color={THEME.coral} />}
      />

      {/* Compact Comparison Strip: Jupyter Pain vs Marimo Reactive */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          gap: 14,
          opacity: compareSpring,
          translate: `0px ${interpolate(compareSpring, [0, 1], [16, 0])}px`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "14px 16px",
            borderRadius: 18,
            backgroundColor: "rgba(244, 63, 94, 0.14)",
            border: `2px solid ${THEME.coral}`,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <XCircle size={26} color={THEME.coral} />
            <span style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#FDA4AF" }}>
              Jupyter .ipynb
            </span>
          </div>
          <span style={{ fontFamily: FONT.mono, fontSize: 24, fontWeight: 700, color: THEME.textSecondary }}>
            Out[4] before Out[1]
          </span>
        </div>

        <div
          style={{
            flex: 1,
            padding: "14px 16px",
            borderRadius: 18,
            backgroundColor: "rgba(16, 185, 129, 0.16)",
            border: `2.5px solid ${THEME.emerald}`,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <CheckCircle2 size={26} color={THEME.emerald} />
            <span style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 900, color: "#6EE7B7" }}>
              Marimo .py
            </span>
          </div>
          <span style={{ fontFamily: FONT.mono, fontSize: 24, fontWeight: 700, color: THEME.text }}>
            Git-clean + Reactive
          </span>
        </div>
      </div>

      {/* Much Taller Vertically: Full DAG Dependency Graph + Live Slider MP4 Stack */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          opacity: frameSpring,
          translate: `0px ${interpolate(frameSpring, [0, 1], [20, 0])}px`,
        }}
      >
        <BrowserFrame
          accentColor={THEME.emerald}
          url={
            <span>
              <span style={{ color: THEME.emerald }}>localhost:2718</span>
              <span style={{ color: THEME.textSecondary }}>/intro.py</span>
            </span>
          }
          rightBadge={
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "4px 10px",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
              }}
            >
              <Img src={marimoLogo} style={{ height: 24, objectFit: "contain" }} />
            </div>
          }
        >
          {/* Tall 550px Reactive DAG + Interactive Cells View (croppped past macOS bezel) */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 550,
              overflow: "hidden",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Img
              src={dataflowGraphImg}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 42%",
                scale: "1.11",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 14,
                left: 16,
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: "rgba(15, 23, 42, 0.92)",
                border: `2px solid ${THEME.emerald}`,
                fontFamily: FONT.mono,
                fontSize: 23,
                fontWeight: 900,
                color: "#6EE7B7",
                boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
              }}
            >
              REACTIVE DATAFLOW DAG
            </div>
          </div>

          {/* Live Synced Slider Readout Footer */}
          <div
            style={{
              padding: "16px 22px",
              backgroundColor: "#0B1220",
              borderTop: `2px solid ${THEME.emerald}77`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: FONT.mono,
                    fontSize: 26,
                    fontWeight: 900,
                    color: THEME.cyan,
                  }}
                >
                  <SlidersHorizontal size={22} />
                  x = {sliderVal}
                </span>
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 26,
                    fontWeight: 900,
                    color: "#6EE7B7",
                  }}
                >
                  e^{sliderVal} = {expVal}
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: "rgba(148, 163, 184, 0.25)",
                }}
              >
                <div
                  style={{
                    width: `${sliderPct}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: THEME.emerald,
                  }}
                />
              </div>
            </div>

            <span
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: "rgba(16, 185, 129, 0.22)",
                border: `1.5px solid ${THEME.emerald}`,
                fontFamily: FONT.mono,
                fontSize: 24,
                fontWeight: 900,
                color: "#6EE7B7",
                flexShrink: 0,
              }}
            >
              AUTO-SYNC ✓
            </span>
          </div>
        </BrowserFrame>
      </div>

      {/* Compact 1-line Pure .py Pill */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "16px 22px",
          borderRadius: 18,
          backgroundColor: THEME.bgElevated,
          border: `2px solid ${THEME.coral}88`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: FONT.mono, fontSize: 30, fontWeight: 800, color: THEME.text }}>
          $ marimo edit notebook.py
        </span>
        <span
          style={{
            fontFamily: FONT.mono,
            fontSize: 24,
            fontWeight: 900,
            color: "#FDA4AF",
            padding: "5px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(244, 63, 94, 0.2)",
          }}
        >
          PURE .PY
        </span>
      </div>
    </AbsoluteFill>
  );
};
