import React from "react";
import { Lock, ScanLine, Unlock } from "lucide-react";
import { FaFilePdf } from "react-icons/fa6";
import { SiGithub, SiTelegram } from "react-icons/si";
import { AbsoluteFill } from "remotion";
import { ChromeWheelIcon, RemotionPlayIcon } from "./components/BrandIcons";
import { VerticalBackdrop } from "./components/VerticalBackdrop";
import { FONT, THEME } from "./constants";

export type TopGithubReposThumbnailVariant = "unfair-5" | "zero-source";

export type ShortThumbnailProps = {
  readonly variant?: TopGithubReposThumbnailVariant;
};

export const ShortThumbnail: React.FC<ShortThumbnailProps> = ({
  variant = "unfair-5",
}) => {
  if (variant === "zero-source") {
    return (
      <AbsoluteFill
        style={{
          padding: "210px 64px 250px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 46,
        }}
      >
        <VerticalBackdrop accentColor={THEME.coral} />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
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
              backgroundColor: "rgba(244, 63, 94, 0.2)",
              border: `2.5px solid ${THEME.coral}`,
              fontFamily: FONT.mono,
              fontSize: 30,
              fontWeight: 800,
              color: "#FDA4AF",
              letterSpacing: "0.08em",
            }}
          >
            <SiGithub size={30} color="#FDA4AF" />
            5 WILD GITHUB REPOS
          </div>

          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              color: THEME.text,
            }}
          >
            <div>ZERO</div>
            <div style={{ color: THEME.coral }}>SOURCE CODE?!</div>
          </div>
        </div>

        {/* Locked -> Traced Visual Card */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            backgroundColor: THEME.bgElevated,
            border: `3px solid ${THEME.coral}`,
            borderRadius: 28,
            padding: "36px 34px",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.72)",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Lock size={40} color={THEME.coral} />
              <span style={{ fontFamily: FONT.mono, fontSize: 38, fontWeight: 900, color: THEME.text }}>
                target_app.exe
              </span>
            </div>
            <ScanLine size={42} color={THEME.gold} />
          </div>
          <div
            style={{
              padding: "18px 22px",
              borderRadius: 16,
              backgroundColor: "rgba(16, 185, 129, 0.18)",
              borderLeft: `7px solid ${THEME.emerald}`,
              fontFamily: FONT.mono,
              fontSize: 36,
              fontWeight: 800,
              color: "#6EE7B7",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Unlock size={34} color={THEME.emerald} />
            AI Decompiled App
          </div>
        </div>

        {/* Brand Icon Strip */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 26,
            padding: "18px 34px",
            borderRadius: 22,
            backgroundColor: THEME.surface,
            border: `2px solid ${THEME.cyan}88`,
          }}
        >
          <SiTelegram size={44} color="#26A5E4" />
          <RemotionPlayIcon size={46} />
          <ChromeWheelIcon size={46} />
          <FaFilePdf size={42} color="#F43F5E" />
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        padding: "190px 64px 240px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 44,
      }}
    >
      <VerticalBackdrop accentColor={THEME.gold} />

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
            width: 120,
            height: 120,
            borderRadius: "50%",
            backgroundColor: THEME.bgElevated,
            border: `3px solid ${THEME.gold}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 40px ${THEME.gold}33`,
          }}
        >
          <SiGithub size={70} color={THEME.text} />
        </div>

        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 106,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
            color: THEME.text,
          }}
        >
          <div>5 UNFAIR</div>
          <div style={{ color: THEME.cyan }}>GITHUB REPOS</div>
        </div>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {[
          {
            num: "01",
            name: "morluto/rea",
            color: THEME.coral,
            icon: <ScanLine size={40} color={THEME.coral} />,
          },
          {
            num: "02",
            name: "openclaw/openclaw",
            color: THEME.emerald,
            icon: <SiTelegram size={38} color="#26A5E4" />,
          },
          {
            num: "03",
            name: "remotion-dev/remotion",
            color: THEME.cyan,
            icon: <RemotionPlayIcon size={40} />,
          },
          {
            num: "04",
            name: "browser-use",
            color: THEME.amber,
            icon: <ChromeWheelIcon size={40} />,
          },
          {
            num: "05",
            name: "microsoft/markitdown",
            color: THEME.violet,
            icon: <FaFilePdf size={36} color="#F43F5E" />,
          },
        ].map((item) => (
          <div
            key={item.num}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "20px 26px",
              borderRadius: 20,
              backgroundColor: THEME.bgElevated,
              border: `2.5px solid ${item.color}`,
              boxShadow: "0 18px 40px rgba(0, 0, 0, 0.55)",
            }}
          >
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 34,
                fontWeight: 900,
                color: item.color,
              }}
            >
              {item.num}
            </span>
            {item.icon}
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 34,
                fontWeight: 800,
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
