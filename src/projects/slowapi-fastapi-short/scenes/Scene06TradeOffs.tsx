import React from "react";
import { AlertOctagon, Cpu, Flame, Shield } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { WorkerCluster } from "../../../practices/practice-55-worker-cluster";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE } from "../constants";

export const Scene06TradeOffs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0..374): Multi-worker in-memory trap vs Redis (reusing WorkerCluster)
  if (frame < 375) {
    return (
      <WorkerCluster
        title="Multi-Worker Trap"
        perWorkerLimit={5}
        workerCount={3}
        storeLabel="Shared Redis Store"
        mergeFrame={275}
      />
    );
  }

  // Phase B (375..673): Python app-layer overhead on huge DDoS floods
  const localFrame = frame - 375;
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  const centerX = SAFE_ZONE.contentWidth / 2;
  const floodOffsets = [0, 0.5].map((o) => (localFrame * 0.036 + o) % 1);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={COLORS.coral} />

      <SceneHeader
        badge="TRADE-OFF 02 • APP LAYER"
        headline="Runs Inside Python"
        accentColor={COLORS.coral}
        badgeTextColor={COLORS.coralLight}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: 356,
          paddingLeft: SAFE_ZONE.left,
          width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: interpolate(enter, [0, 1], [0.2, 1]),
          transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
        }}
      >
        {/* DDoS Flood Card */}
        <div
          style={{
            width: 780,
            padding: "32px 36px",
            borderRadius: 26,
            backgroundColor: "#240E17",
            border: `2.5px solid ${COLORS.coral}`,
            boxShadow: "0 18px 46px rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Flame size={44} color={COLORS.coralLight} />
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 35,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: COLORS.text,
              }}
            >
              Huge DDoS Flood
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT.mono,
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.coralLight,
            }}
          >
            50,000 req/s
          </span>
        </div>

        {/* Moving Dotted Connector directly into Python */}
        <div style={{ position: "relative", width: SAFE_ZONE.contentWidth, height: 420 }}>
          <svg width={SAFE_ZONE.contentWidth} height={420} viewBox={`0 0 ${SAFE_ZONE.contentWidth} 420`}>
            <line
              x1={centerX}
              y1={0}
              x2={centerX}
              y2={420}
              stroke={COLORS.coral}
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="4 18"
              strokeDashoffset={-localFrame * 3}
            />
          </svg>
          {floodOffsets.map((t, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                top: interpolate(t, [0, 1], [16, 390]),
                left: centerX - 9,
                width: 18,
                height: 18,
                borderRadius: 999,
                backgroundColor: COLORS.coral,
                boxShadow: `0 0 12px ${COLORS.coral}`,
              }}
            />
          ))}
        </div>

        {/* Python / ASGI Process */}
        <div
          style={{
            width: 820,
            padding: "42px 38px",
            borderRadius: 28,
            backgroundColor: COLORS.surface,
            border: `3px solid ${COLORS.amber}`,
            boxShadow: "0 20px 52px rgba(0,0,0,0.55)",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Cpu size={44} color={COLORS.amberLight} />
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 35,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: COLORS.text,
                }}
              >
                Python / FastAPI App
              </span>
            </div>
            <span
              style={{
                padding: "10px 22px",
                borderRadius: 14,
                backgroundColor: "#3B1120",
                border: `2px solid ${COLORS.coral}`,
                fontFamily: FONT.mono,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.coralLight,
              }}
            >
              CPU BUSY
            </span>
          </div>

          <div
            style={{
              padding: "18px 24px",
              borderRadius: 16,
              backgroundColor: "#261C0A",
              border: `1.5px solid ${COLORS.amber}`,
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: FONT.sans,
              fontSize: 29,
              fontWeight: 600,
              color: COLORS.amberLight,
            }}
          >
            <Shield size={30} color={COLORS.amberLight} />
            <span>SlowAPI still wakes Python before returning 429</span>
          </div>
        </div>
      </div>

      <BottomPill borderColor={COLORS.coral}>
        <AlertOctagon size={30} color={COLORS.coralLight} />
        <span>Block massive floods at Edge before Python runs</span>
      </BottomPill>
    </AbsoluteFill>
  );
};
