import React from "react";
import { ArrowRight } from "lucide-react";
import { AbsoluteFill, Img } from "remotion";
import quietDesk from "./content/assets/a04-2000-quiet-desk.jpg";
import dataConstellation from "./content/assets/a01a-data-constellation.jpg";
import richardPortrait from "./content/assets/richard-hipp-2009-real.jpg";
import { SqliteBrandMark } from "./components/SqliteBrandMark";
import { FONT_MONO, FONT_SANS, THEME } from "./constants";

export type ThumbnailVariant =
  | "lost-paycheck"
  | "client-said-no"
  | "three-engineers";

export interface ThumbnailProps {
  variant?: ThumbnailVariant;
}

const LostPaycheckThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Subtle atmospheric glows */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 18% 48%, rgba(245, 158, 11, 0.16) 0%, transparent 48%), radial-gradient(circle at 82% 38%, rgba(56, 189, 248, 0.16) 0%, transparent 52%)",
        }}
      />

      {/* Right portrait of D. Richard Hipp blended seamlessly */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 560,
          right: 0,
          overflow: "hidden",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 22%, black 48%, black 100%)",
        }}
      >
        <Img
          src={richardPortrait}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "42% 18%",
            scale: "1.75",
            transformOrigin: "42% 20%",
            filter: "contrast(1.08) saturate(0.92) brightness(0.90)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 13, 22, 0.30) 0%, transparent 24%, transparent 72%, rgba(9, 13, 22, 0.78) 100%)",
          }}
        />
      </div>

      {/* Left foreground hook */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: 780,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "56px 0 56px 68px",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 600,
            color: THEME.amberText,
            backgroundColor: "#261C0A",
            border: "2px solid rgba(245, 158, 11, 0.75)",
            borderRadius: 999,
            padding: "8px 24px",
            letterSpacing: "0.08em",
            marginBottom: 26,
          }}
        >
          YEAR 2000
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            letterSpacing: "-0.03em",
            lineHeight: 0.96,
          }}
        >
          <div
            style={{
              fontSize: 80,
              fontWeight: 800,
              color: THEME.text,
              textShadow: "0 10px 30px rgba(0, 0, 0, 0.55)",
              whiteSpace: "nowrap",
            }}
          >
            $0 PAYCHECK.
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              color: THEME.yellowSolid,
              textShadow:
                "0 8px 34px rgba(253, 224, 71, 0.30), 0 10px 28px rgba(0, 0, 0, 0.55)",
              marginTop: 10,
              whiteSpace: "nowrap",
            }}
          >
            1 TRILLION DBs.
          </div>
          <div
            style={{
              width: 470,
              height: 8,
              borderRadius: 999,
              backgroundColor: THEME.amber,
              boxShadow: "0 0 24px rgba(245, 158, 11, 0.55)",
              marginTop: 18,
            }}
          />
        </div>

        <div
          style={{
            marginTop: 34,
            display: "inline-flex",
            alignItems: "center",
            gap: 20,
            backgroundColor: "rgba(9, 13, 22, 0.88)",
            border: `2px solid ${THEME.cyan}`,
            borderRadius: 20,
            padding: "14px 28px",
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.55)",
          }}
        >
          <SqliteBrandMark size={52} showWordmark={false} />
          <span
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: THEME.text,
              letterSpacing: "-0.015em",
            }}
          >
            THE <span style={{ color: THEME.cyanText }}>SQLite</span> STORY
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ClientSaidNoThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed atmospheric 2000 lamplit desk (mirrored so lamp & CRT glow on left) */}
      <Img
        src={quietDesk}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: -18,
          width: "103%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "84% 52%",
          transform: "scaleX(-1)",
          filter: "contrast(1.08) saturate(1.10) brightness(1.06)",
        }}
      />

      {/* Directional gradient for razor-sharp right typography */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(9, 13, 22, 0.02) 0%, rgba(9, 13, 22, 0.14) 30%, rgba(9, 13, 22, 0.90) 44%, #090D16 54%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(9, 13, 22, 0.28) 0%, transparent 20%, transparent 76%, rgba(9, 13, 22, 0.62) 100%)",
        }}
      />

      {/* Right-aligned hook (keeping bottom-right YT timestamp clear) */}
      <div
        style={{
          position: "absolute",
          top: 108,
          right: 54,
          width: 650,
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 600,
            color: THEME.coralText,
            backgroundColor: "#290F17",
            border: `2px solid ${THEME.coral}`,
            borderRadius: 999,
            padding: "8px 24px",
            letterSpacing: "0.08em",
            marginBottom: 26,
          }}
        >
          MAY — AUG 2000
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
          }}
        >
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              color: THEME.text,
              textShadow: "0 10px 30px rgba(0, 0, 0, 0.55)",
              whiteSpace: "nowrap",
            }}
          >
            THEY SAID NO.
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              color: THEME.yellowSolid,
              textShadow:
                "0 8px 34px rgba(253, 224, 71, 0.25), 0 10px 30px rgba(0, 0, 0, 0.55)",
              marginTop: 10,
              whiteSpace: "nowrap",
            }}
          >
            SO HE GAVE
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              color: THEME.cyanText,
              textShadow:
                "0 8px 34px rgba(56, 189, 248, 0.28), 0 10px 30px rgba(0, 0, 0, 0.55)",
              marginTop: 6,
              whiteSpace: "nowrap",
            }}
          >
            IT AWAY.
          </div>
        </div>

        <div
          style={{
            marginTop: 34,
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            backgroundColor: "rgba(11, 34, 57, 0.92)",
            border: `2px solid ${THEME.cyan}`,
            borderRadius: 18,
            padding: "12px 26px",
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.50)",
          }}
        >
          <SqliteBrandMark size={46} showWordmark={false} />
          <span
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: THEME.text,
              letterSpacing: "0.01em",
            }}
          >
            PUBLIC DOMAIN · 2001
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ThreeEngineersThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Orbital constellation plate softly filling right side */}
      <Img
        src={dataConstellation}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "86% center",
          opacity: 0.72,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(9, 13, 22, 0.96) 0%, rgba(9, 13, 22, 0.88) 54%, rgba(9, 13, 22, 0.25) 100%)",
        }}
      />

      {/* Left foreground stat contrast */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: 900,
          height: "100%",
          padding: "56px 0 56px 64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 24,
          }}
        >
          <SqliteBrandMark size={58} />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 28,
              fontWeight: 600,
              color: THEME.amberText,
              backgroundColor: "#261C0A",
              border: "2px solid rgba(245, 158, 11, 0.7)",
              borderRadius: 999,
              padding: "8px 20px",
              whiteSpace: "nowrap",
            }}
          >
            $0 VC
          </span>
        </div>

        <div
          style={{
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.04,
            color: THEME.text,
            textShadow: "0 10px 28px rgba(0, 0, 0, 0.55)",
            whiteSpace: "nowrap",
          }}
        >
          HOW <span style={{ color: THEME.yellowSolid }}>ONE FILE</span> WON
        </div>

        {/* Stat Contrast Cards */}
        <div
          style={{
            marginTop: 34,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 325,
              padding: "28px 30px",
              backgroundColor: "rgba(11, 34, 57, 0.94)",
              border: `2.5px solid ${THEME.cyan}`,
              borderRadius: 24,
              boxShadow:
                "0 0 40px rgba(56, 189, 248, 0.24), 0 16px 40px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 28,
                fontWeight: 600,
                color: THEME.cyanText,
              }}
            >
              ACTIVE TODAY
            </div>
            <div
              style={{
                fontSize: 112,
                fontWeight: 800,
                color: THEME.text,
                lineHeight: 0.95,
                marginTop: 10,
                letterSpacing: "-0.04em",
              }}
            >
              1T+
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: THEME.textMuted,
                marginTop: 8,
              }}
            >
              DATABASES
            </div>
          </div>

          <ArrowRight size={52} strokeWidth={2.8} color={THEME.amber} />

          <div
            style={{
              width: 325,
              padding: "28px 30px",
              backgroundColor: "rgba(28, 20, 10, 0.94)",
              border: `2.5px solid ${THEME.amber}`,
              borderRadius: 24,
              boxShadow: "0 16px 40px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 28,
                fontWeight: 600,
                color: THEME.amberText,
              }}
            >
              CORE TEAM
            </div>
            <div
              style={{
                fontSize: 112,
                fontWeight: 800,
                color: THEME.yellowSolid,
                lineHeight: 0.95,
                marginTop: 10,
                letterSpacing: "-0.04em",
              }}
            >
              3
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: THEME.textMuted,
                marginTop: 8,
              }}
            >
              ENGINEERS
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            fontWeight: 600,
            color: THEME.emeraldText,
            letterSpacing: "-0.01em",
          }}
        >
          Supported through 2050.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<ThumbnailProps> = ({
  variant = "lost-paycheck",
}) => {
  if (variant === "client-said-no") {
    return <ClientSaidNoThumbnail />;
  }
  if (variant === "three-engineers") {
    return <ThreeEngineersThumbnail />;
  }
  return <LostPaycheckThumbnail />;
};
