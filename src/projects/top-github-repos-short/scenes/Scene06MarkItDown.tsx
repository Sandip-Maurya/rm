import React from "react";
import { ArrowDown, CheckCircle2 } from "lucide-react";
import { FaFileExcel, FaFilePdf, FaFilePowerpoint } from "react-icons/fa6";
import { SiMarkdown } from "react-icons/si";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CommandPill, MicrosoftGridIcon } from "../components/BrandIcons";
import { RepoHeader } from "../components/RepoHeader";
import { VerticalBackdrop } from "../components/VerticalBackdrop";
import { FONT, SAFE_ZONE, THEME } from "../constants";

const DOC_CARDS = [
  {
    ext: "report.pdf",
    label: "PDFs",
    color: "#F43F5E",
    bg: "rgba(244, 63, 94, 0.16)",
    delay: 80,
    icon: <FaFilePdf size={66} color="#F43F5E" />,
  },
  {
    ext: "sales.xlsx",
    label: "Excels",
    color: "#10B981",
    bg: "rgba(16, 185, 129, 0.16)",
    delay: 112,
    icon: <FaFileExcel size={66} color="#10B981" />,
  },
  {
    ext: "deck.pptx",
    label: "Slides",
    color: "#F59E0B",
    bg: "rgba(245, 158, 11, 0.16)",
    delay: 140,
    icon: <FaFilePowerpoint size={66} color="#F59E0B" />,
  },
];

export const Scene06MarkItDown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mdSpring = spring({
    frame: frame - 175,
    fps,
    config: { damping: 13, mass: 0.56, stiffness: 145 },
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
      <VerticalBackdrop accentColor={THEME.violet} />

      <RepoHeader
        badge="05 • MICROSOFT AI CONVERTER"
        title="MarkItDown"
        repo="microsoft/markitdown"
        starsTarget={199}
        starsSuffix="k"
        accentColor={THEME.violet}
        icon={<MicrosoftGridIcon size={54} />}
      />

      {/* 3 Tactile Office Document Cards */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          gap: 16,
        }}
      >
        {DOC_CARDS.map((doc) => {
          const s = spring({
            frame: frame - doc.delay,
            fps,
            config: { damping: 13, mass: 0.55, stiffness: 150 },
          });
          return (
            <div
              key={doc.ext}
              style={{
                flex: 1,
                padding: "26px 14px",
                borderRadius: 22,
                backgroundColor: doc.bg,
                border: `2.5px solid ${doc.color}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                opacity: s,
                scale: `${interpolate(s, [0, 1], [0.82, 1])}`,
                boxShadow: `0 16px 36px rgba(0,0,0,0.45)`,
              }}
            >
              {doc.icon}
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: THEME.text,
                }}
              >
                {doc.label}
              </div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: doc.color,
                }}
              >
                {doc.ext}
              </div>
            </div>
          );
        })}
      </div>

      {/* Funnel Command + Arrow */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <CommandPill
          command="$ markitdown * > clean.md"
          accentColor={THEME.violet}
          tag="1 COMMAND"
        />
        <ArrowDown size={40} color={THEME.emerald} />
      </div>

      {/* Clean Markdown Output Sheet */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "26px 26px",
          borderRadius: 24,
          backgroundColor: "#F8FAFC",
          border: `3px solid ${THEME.emerald}`,
          boxShadow: `0 22px 60px rgba(16, 185, 129, 0.25)`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: mdSpring,
          translate: `0px ${interpolate(mdSpring, [0, 1], [20, 0])}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 12,
            borderBottom: "2px solid #E2E8F0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <SiMarkdown size={42} color="#0F172A" />
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 28,
                fontWeight: 900,
                color: "#0F172A",
              }}
            >
              clean.md
            </span>
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "#D1FAE5",
              color: "#065F46",
              fontFamily: FONT.mono,
              fontSize: 21,
              fontWeight: 900,
            }}
          >
            <CheckCircle2 size={20} /> AI READY
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT.mono,
            fontSize: 27,
            fontWeight: 800,
            color: "#1E293B",
            lineHeight: 1.5,
          }}
        >
          <div style={{ color: "#2563EB" }}># Q4 Revenue Summary</div>
          <div>- Growth: **+42%** YoY</div>
          <div>- Tables & slides preserved ✓</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
