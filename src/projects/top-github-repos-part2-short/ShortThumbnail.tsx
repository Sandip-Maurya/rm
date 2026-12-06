import React from "react";
import { ArrowDown, GitBranch, Globe, Layers } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { AbsoluteFill, Img } from "remotion";
import { VerticalBackdrop } from "./components/VerticalBackdrop";
import { FONT, THEME } from "./constants";
import liveDiagramImg from "./content/assets/01-gitdiagram/live-fastapi-diagram.png";
import tldrawIcon from "./content/assets/03-tldraw/icon.svg";
import fastmcpIcon from "./content/assets/04-fastmcp/favicon-dark.svg";

export type TopGithubReposPart2ThumbnailVariant =
  | "more-gems"
  | "hub-to-diagram";

export type ShortThumbnailProps = {
  readonly variant?: TopGithubReposPart2ThumbnailVariant;
};

export const ShortThumbnail: React.FC<ShortThumbnailProps> = ({
  variant = "more-gems",
}) => {
  if (variant === "hub-to-diagram") {
    return (
      <AbsoluteFill
        style={{
          padding: "190px 60px 240px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 38,
        }}
      >
        <VerticalBackdrop accentColor={THEME.violet} />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 32px",
              borderRadius: 999,
              backgroundColor: "rgba(168, 85, 247, 0.22)",
              border: `2.5px solid ${THEME.violet}`,
              fontFamily: FONT.mono,
              fontSize: 30,
              fontWeight: 900,
              color: "#E9D5FF",
              letterSpacing: "0.08em",
            }}
          >
            <SiGithub size={30} color="#E9D5FF" />
            GITHUB GEMS • PART 2
          </div>

          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 102,
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              color: THEME.text,
            }}
          >
            <div>HUB →</div>
            <div style={{ color: THEME.violet }}>DIAGRAM?!</div>
          </div>
        </div>

        {/* URL Morph + Live Diagram Preview Card */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            backgroundColor: THEME.bgElevated,
            border: `3px solid ${THEME.violet}`,
            borderRadius: 28,
            padding: "26px 26px",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.72)",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 16,
              backgroundColor: "#050811",
              border: `2px solid ${THEME.violet}88`,
              fontFamily: FONT.mono,
              fontSize: 34,
              fontWeight: 900,
              color: THEME.text,
              textAlign: "center",
            }}
          >
            <span style={{ color: THEME.coral, textDecoration: "line-through" }}>
              github
            </span>{" "}
            <span style={{ color: THEME.gold }}>→</span>{" "}
            <span style={{ color: "#C084FC" }}>gitdiagram.com</span>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <ArrowDown size={36} color={THEME.gold} />
          </div>

          <div
            style={{
              width: "100%",
              height: 360,
              borderRadius: 18,
              overflow: "hidden",
              border: `2px solid ${THEME.borderBright}`,
              backgroundColor: "#F3E8FF",
            }}
          >
            <Img
              src={liveDiagramImg}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 42%",
              }}
            />
          </div>
        </div>

        {/* Remaining 4 Gems Icon Strip */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            padding: "18px 36px",
            borderRadius: 22,
            backgroundColor: THEME.surface,
            border: `2px solid ${THEME.cyan}88`,
          }}
        >
          <Globe size={44} color={THEME.emerald} />
          <Img
            src={fastmcpIcon}
            style={{ width: 44, height: 44, borderRadius: 8, objectFit: "contain" }}
          />
          <Img
            src={tldrawIcon}
            style={{ width: 44, height: 44, borderRadius: 8, objectFit: "contain" }}
          />
          <Layers size={44} color={THEME.coral} />
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        padding: "145px 56px 145px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <VerticalBackdrop accentColor={THEME.gold} />

      {/* 1. Top: PART 2 Badge */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 44px",
          borderRadius: 999,
          backgroundColor: "rgba(250, 204, 21, 0.2)",
          border: `3px solid ${THEME.gold}`,
          boxShadow: `0 0 36px ${THEME.gold}33`,
          fontFamily: FONT.mono,
          fontSize: 40,
          fontWeight: 900,
          color: THEME.gold,
          letterSpacing: "0.08em",
        }}
      >
        <SiGithub size={40} color={THEME.gold} />
        PART 2
      </div>

      {/* 2. Center Middle: 5 MORE GITHUB GEMS */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          fontFamily: FONT.sans,
          fontSize: 128,
          fontWeight: 900,
          lineHeight: 0.96,
          letterSpacing: "-0.04em",
          color: THEME.text,
          textShadow: "0 18px 48px rgba(0, 0, 0, 0.75)",
        }}
      >
        <div>5 MORE</div>
        <div style={{ color: THEME.cyan }}>GITHUB GEMS</div>
      </div>

      {/* 3. Lower Section: 5 Repo Pills Closer to Bottom */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {[
          {
            num: "01",
            name: "GitDiagram",
            color: THEME.violet,
            icon: <GitBranch size={48} color={THEME.violet} />,
          },
          {
            num: "02",
            name: "Crawl4AI",
            color: THEME.emerald,
            icon: <Globe size={48} color={THEME.emerald} />,
          },
          {
            num: "03",
            name: "FastMCP",
            color: THEME.cyan,
            icon: (
              <Img
                src={fastmcpIcon}
                style={{ width: 48, height: 48, borderRadius: 10, objectFit: "contain" }}
              />
            ),
          },
          {
            num: "04",
            name: "tldraw",
            color: THEME.amber,
            icon: (
              <Img
                src={tldrawIcon}
                style={{ width: 48, height: 48, borderRadius: 10, objectFit: "contain" }}
              />
            ),
          },
          {
            num: "05",
            name: "Marimo",
            color: THEME.coral,
            icon: <Layers size={48} color={THEME.coral} />,
          },
        ].map((item) => (
          <div
            key={item.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "24px 32px",
              borderRadius: 24,
              backgroundColor: THEME.bgElevated,
              border: `3.5px solid ${item.color}`,
              boxShadow: "0 18px 42px rgba(0, 0, 0, 0.6)",
            }}
          >
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 40,
                fontWeight: 900,
                color: item.color,
              }}
            >
              {item.num}
            </span>
            {item.icon}
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 48,
                fontWeight: 900,
                color: THEME.text,
              }}
            >
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
