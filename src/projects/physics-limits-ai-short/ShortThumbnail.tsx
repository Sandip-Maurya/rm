import React from "react";
import { Flame, Lightbulb, ShieldAlert, Sparkles } from "lucide-react";
import { AbsoluteFill, Img } from "remotion";
import sunVaultImg from "./content/assets/01-sun-vault.jpg";
import blackHoleImg from "./content/assets/04-black-hole-evap.jpg";
import brainVsRackImg from "./content/assets/05-brain-vs-rack-v2.jpg";
import { COLORS, FONT, SAFE_ZONE } from "./constants";

export interface ShortThumbnailProps {
  variant?: "physics-walls" | "20m-suns" | "brain-vs-ai";
}

export const ShortThumbnail: React.FC<ShortThumbnailProps> = ({
  variant = "physics-walls",
}) => {
  const isSuns = variant === "20m-suns";
  const isBrain = variant === "brain-vs-ai";

  const accent = isSuns ? COLORS.amber : isBrain ? COLORS.emerald : COLORS.coral;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      {/* Dot Grid + Subtle Spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${COLORS.gridDot} 2px, transparent 2px)`,
          backgroundSize: "36px 36px",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 48%, ${accent}20 0%, transparent 62%)`,
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: SAFE_ZONE.top,
          paddingLeft: SAFE_ZONE.left,
          width: SAFE_ZONE.left + SAFE_ZONE.contentWidth,
          height: 1920 - SAFE_ZONE.bottom,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 70,
        }}
      >
        {/* Top Hook Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            textAlign: "center",
          }}
        >
          <div
            style={{
              padding: "10px 28px",
              borderRadius: 999,
              backgroundColor: "#0F172A",
              border: `2px solid ${accent}`,
              fontFamily: FONT.mono,
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: isSuns
                ? COLORS.amberLight
                : isBrain
                  ? COLORS.emeraldLight
                  : COLORS.coralLight,
            }}
          >
            {isSuns
              ? "256-BIT LOCK VS SUN"
              : isBrain
                ? "BRUTE FORCE VS BRAIN"
                : "PHYSICS VS AI"}
          </div>

          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 94,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.03,
              color: COLORS.text,
            }}
          >
            {isSuns ? (
              <>
                <span style={{ color: COLORS.amberLight }}>20M Suns</span>
                <br />
                Still Fails
              </>
            ) : isBrain ? (
              <>
                <span style={{ color: COLORS.emeraldLight }}>20W</span> vs{" "}
                <span style={{ color: COLORS.coralLight }}>MW</span>
                <br />
                Who Wins?
              </>
            ) : (
              <>
                <span style={{ color: COLORS.coralLight }}>5 Walls</span>
                <br />
                Stopping AI
              </>
            )}
          </div>
        </div>

        {/* Single Dominant Visual */}
        {isSuns ? (
          <div
            style={{
              width: 580,
              height: 840,
              borderRadius: 34,
              overflow: "hidden",
              border: `3px solid ${COLORS.amber}`,
              backgroundColor: COLORS.bg,
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
            }}
          >
            <Img
              src={sunVaultImg}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 49%",
              }}
            />
          </div>
        ) : isBrain ? (
          <div
            style={{
              width: 610,
              height: 840,
              borderRadius: 34,
              overflow: "hidden",
              border: `3px solid ${COLORS.emerald}`,
              backgroundColor: COLORS.bg,
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
            }}
          >
            <Img
              src={brainVsRackImg}
              style={{
                width: 610,
                height: 1084,
                marginTop: -62,
                objectFit: "cover",
              }}
            />
          </div>
        ) : (
          <div
            style={{
              width: 780,
              height: 780,
              borderRadius: 38,
              overflow: "hidden",
              border: `3px solid ${COLORS.coral}`,
              backgroundColor: COLORS.bg,
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
            }}
          >
            <Img
              src={blackHoleImg}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 50%",
              }}
            />
          </div>
        )}

        {/* Bottom Curiosity Pill */}
        <div
          style={{
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: isSuns ? "#261C0A" : isBrain ? "#0B2922" : "#260E18",
            border: `2.5px solid ${accent}`,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            fontFamily: FONT.sans,
            fontSize: 34,
            fontWeight: 600,
            color: isSuns
              ? COLORS.amberLight
              : isBrain
                ? COLORS.emeraldLight
                : COLORS.coralLight,
            whiteSpace: "nowrap",
          }}
        >
          {isSuns ? (
            <Sparkles size={32} color={COLORS.amber} />
          ) : isBrain ? (
            <Lightbulb size={32} color={COLORS.emerald} />
          ) : (
            <ShieldAlert size={32} color={COLORS.coral} />
          )}
          <span>
            {isSuns
              ? "Why AI Hits Physics"
              : isBrain
                ? "5 Cosmic Limits Explained"
                : "Not Code — The Universe"}
          </span>
          {!isBrain && <Flame size={30} color={accent} />}
        </div>
      </div>
    </AbsoluteFill>
  );
};
