import React from "react";
import { Flame, Lightbulb, MessageSquare } from "lucide-react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import brainComparisonImg from "../content/assets/05-brain-vs-rack-v2.jpg";
import { BottomPill } from "../components/BottomPill";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { COLORS, FONT, SAFE_ZONE, SCENE_DURATIONS } from "../constants";

export const Scene08BrainTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brainBadge = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 175 },
  });

  const rackBadge = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: { damping: 14, stiffness: 175 },
  });

  const isTakeaway = frame >= 205;
  const zoom = interpolate(frame, [0, SCENE_DURATIONS.brainTwist], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, SCENE_DURATIONS.brainTwist], [0, -6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Clean unclipped 9:16 comparison viewport with ZERO text over artwork
  const cardWidth = 650;
  const cardLeft = SAFE_ZONE.centerX - cardWidth / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={isTakeaway ? COLORS.emerald : COLORS.amber} />

      <SceneHeader
        badge={isTakeaway ? "THE REAL TAKEAWAY" : "MEANWHILE IN YOUR SKULL"}
        headline={
          isTakeaway ? (
            <>
              Physics Kills{" "}
              <span style={{ color: COLORS.emeraldLight }}>Brute Force</span>
            </>
          ) : (
            <>
              Your{" "}
              <span style={{ color: COLORS.emeraldLight }}>20-Watt Brain</span>
            </>
          )
        }
        accentColor={COLORS.emerald}
        badgeTextColor={COLORS.emeraldLight}
      />

      {/* Pure unclipped Brain-vs-Datacenter artwork — zero text inside */}
      <div
        style={{
          position: "absolute",
          top: 300,
          left: cardLeft,
          width: cardWidth,
          height: 890,
          borderRadius: 34,
          overflow: "hidden",
          border: `2.5px solid ${COLORS.emerald}`,
          backgroundColor: COLORS.bg,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.6)",
          zIndex: 1,
        }}
      >
        <Img
          src={brainComparisonImg}
          style={{
            width: cardWidth,
            height: 1155,
            marginTop: -68,
            objectFit: "cover",
            transform: `translateY(${panY}px) scale(${zoom})`,
            transformOrigin: "50% 44%",
          }}
        />
      </div>

      {/* High-contrast dark comparison row BELOW image */}
      <div
        style={{
          position: "absolute",
          top: 1218,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          gap: 20,
          zIndex: 4,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 22,
            backgroundColor: "#0B2922",
            border: `2.5px solid ${COLORS.emerald}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            fontFamily: FONT.sans,
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.emeraldLight,
            opacity: interpolate(brainBadge, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(brainBadge, [0, 1], [14, 0])}px)`,
          }}
        >
          <Lightbulb size={30} color={COLORS.emerald} />
          <span>20W Light Bulb</span>
        </div>

        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 22,
            backgroundColor: "#260E18",
            border: `2.5px solid ${COLORS.coral}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            fontFamily: FONT.sans,
            fontSize: 32,
            fontWeight: 600,
            color: COLORS.coralLight,
            opacity: interpolate(rackBadge, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(rackBadge, [0, 1], [14, 0])}px)`,
          }}
        >
          <Flame size={30} color={COLORS.coral} />
          <span>Megawatt Racks</span>
        </div>
      </div>

      <BottomPill
        top={1360}
        color={frame >= 360 ? COLORS.sky : COLORS.emerald}
        bgColor={frame >= 360 ? COLORS.surface : "#0B2922"}
        appearFrame={210}
      >
        <MessageSquare
          size={30}
          color={frame >= 360 ? COLORS.sky : COLORS.emerald}
        />
        <span style={{ color: frame >= 360 ? COLORS.skyLight : COLORS.emeraldLight }}>
          {frame >= 360
            ? "Which Wall Breaks First? Comment!"
            : "Not Intelligence — Only Brute Force"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
