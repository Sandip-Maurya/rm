import React from "react";
import { ShieldCheck, XCircle } from "lucide-react";
import { AbsoluteFill, Img } from "remotion";
import { ShortBackdrop } from "./components/ShortBackdrop";
import { COLORS, FONT } from "./constants";
import godFigureImg from "./content/assets/god-figure.jpg";
import type { ShortThumbnailProps } from "./types";

export const ShortThumbnail: React.FC<ShortThumbnailProps> = ({
  variant = "one-bug-all-down",
}) => {
  if (variant === "god-app-trap") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.bg,
          padding: "150px 64px 200px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 52,
          fontFamily: FONT.sans,
        }}
      >
        <ShortBackdrop accentColor={COLORS.amber} />

        {/* Row 1: Category Badge */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: "rgba(245, 158, 11, 0.16)",
            border: `2.5px solid ${COLORS.amber}`,
            fontFamily: FONT.mono,
            fontSize: 30,
            fontWeight: 700,
            color: "#FDE68A",
            letterSpacing: "0.08em",
          }}
        >
          GOD ARCHITECTURE
        </div>

        {/* Row 2: Curiosity Hook */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            fontSize: 96,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: "-0.025em",
            color: COLORS.text,
            textAlign: "center",
          }}
        >
          <div>STOP BUILDING</div>
          <div style={{ color: COLORS.coral }}>GOD APPS!</div>
        </div>

        {/* Row 3: Hero GOD Portrait inside Shared Fate Frame */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: 500,
            height: 500,
            borderRadius: 36,
            padding: 14,
            border: `3.5px dashed ${COLORS.coral}`,
            backgroundColor: "rgba(244, 63, 94, 0.08)",
            boxShadow: "0 24px 60px rgba(244, 63, 94, 0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Img
            src={godFigureImg}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 26,
              objectFit: "cover",
            }}
          />
        </div>

        {/* Row 4: Clean Before vs After Contrast */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            display: "flex",
            gap: 24,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 112,
              borderRadius: 22,
              backgroundColor: "rgba(244, 63, 94, 0.16)",
              border: `2.5px solid ${COLORS.coral}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontSize: 32,
              fontWeight: 600,
              color: "#FECDD3",
            }}
          >
            <XCircle size={34} color={COLORS.coral} />
            1 Bug = All Down
          </div>

          <div
            style={{
              flex: 1,
              height: 112,
              borderRadius: 22,
              backgroundColor: "rgba(16, 185, 129, 0.16)",
              border: `2.5px solid ${COLORS.emerald}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontSize: 32,
              fontWeight: 600,
              color: "#A7F3D0",
            }}
          >
            <ShieldCheck size={34} color={COLORS.emerald} />
            Draw Boundaries
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Default: "one-bug-all-down"
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        padding: "150px 64px 200px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 54,
        fontFamily: FONT.sans,
      }}
    >
      <ShortBackdrop accentColor={COLORS.coral} />

      {/* Row 1: Category Badge */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "12px 30px",
          borderRadius: 999,
          backgroundColor: "rgba(244, 63, 94, 0.18)",
          border: `2.5px solid ${COLORS.coral}`,
          fontFamily: FONT.mono,
          fontSize: 30,
          fontWeight: 700,
          color: "#FECDD3",
          letterSpacing: "0.08em",
        }}
      >
        SYSTEM DESIGN TRAP
      </div>

      {/* Row 2: Curiosity Hook */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          fontSize: 94,
          fontWeight: 700,
          lineHeight: 1.02,
          letterSpacing: "-0.025em",
          color: COLORS.text,
          textAlign: "center",
        }}
      >
        <div>1 EMAIL BUG =</div>
        <div style={{ color: COLORS.coral }}>ALL DOWN?!</div>
      </div>

      {/* Row 3: GOD Architect Hero Artwork */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: 520,
          height: 520,
          borderRadius: 38,
          border: `3px solid ${COLORS.amber}AA`,
          boxShadow:
            "0 26px 70px rgba(245, 158, 11, 0.2), 0 0 40px rgba(244, 63, 94, 0.18)",
          overflow: "hidden",
        }}
      >
        <Img
          src={godFigureImg}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Row 4: High-Readability Cascade Row */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          display: "flex",
          gap: 20,
        }}
      >
        {["Auth", "Orders", "Shared DB"].map((label) => (
          <div
            key={label}
            style={{
              flex: 1,
              height: 108,
              borderRadius: 22,
              backgroundColor: "rgba(244, 63, 94, 0.16)",
              border: `2.5px solid ${COLORS.coral}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontSize: 32,
              fontWeight: 600,
              color: "#FECDD3",
              whiteSpace: "nowrap",
            }}
          >
            <XCircle size={30} color={COLORS.coral} />
            {label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
