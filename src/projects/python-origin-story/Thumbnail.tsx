import React from "react";
import { ArrowRight } from "lucide-react";
import { AbsoluteFill, Img } from "remotion";
import christmasDesk from "./content/assets/a06-1989-christmas-desk.jpg";
import guidoPortrait2014 from "./content/assets/guido-portrait-2014.jpg";
import guidoPycon2024 from "./content/assets/guido-pycon-2024.jpg";
import { FONT_MONO, FONT_SANS, THEME } from "./constants";

export type ThumbnailVariant =
  | "four-year-failure"
  | "christmas-1989"
  | "three-lines";

export interface ThumbnailProps {
  variant?: ThumbnailVariant;
}

const FourYearFailureThumbnail: React.FC = () => {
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
            "radial-gradient(circle at 18% 48%, rgba(244, 63, 94, 0.16) 0%, transparent 48%), radial-gradient(circle at 82% 38%, rgba(56, 189, 248, 0.16) 0%, transparent 52%)",
        }}
      />

      {/* Right portrait blended seamlessly into canvas */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 440,
          right: 0,
          overflow: "hidden",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 18%, black 42%, black 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 18%, black 42%, black 100%)",
        }}
      >
        <Img
          src={guidoPortrait2014}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "48% 22%",
            filter: "contrast(1.06) saturate(0.95)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 13, 22, 0.25) 0%, transparent 24%, transparent 72%, rgba(9, 13, 22, 0.72) 100%)",
          }}
        />
      </div>

      {/* Left foreground hook */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: 740,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "64px 0 64px 72px",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 600,
            color: THEME.amberText,
            backgroundColor: "#261C0A",
            border: "2px solid rgba(245, 158, 11, 0.7)",
            borderRadius: 999,
            padding: "8px 22px",
            letterSpacing: "0.08em",
            marginBottom: 28,
          }}
        >
          1982 — 1989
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
              fontSize: 118,
              fontWeight: 800,
              color: THEME.text,
              textShadow: "0 10px 30px rgba(0, 0, 0, 0.45)",
            }}
          >
            4 YEARS
          </div>
          <div
            style={{
              fontSize: 126,
              fontWeight: 800,
              color: THEME.coralText,
              textShadow:
                "0 8px 34px rgba(244, 63, 94, 0.38), 0 10px 28px rgba(0, 0, 0, 0.55)",
              marginTop: 4,
            }}
          >
            FAILED.
          </div>
          <div
            style={{
              width: 470,
              height: 8,
              borderRadius: 999,
              backgroundColor: THEME.coral,
              boxShadow: "0 0 24px rgba(244, 63, 94, 0.5)",
              marginTop: 14,
            }}
          />
        </div>

        <div
          style={{
            marginTop: 36,
            backgroundColor: "#0F172A",
            border: `2px solid ${THEME.cyan}`,
            borderRadius: 18,
            padding: "14px 26px",
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: "-0.015em",
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
          }}
        >
          <span style={{ color: "#E2E8F0" }}>THEN HE BUILT </span>
          <span style={{ color: THEME.yellowSolid }}>PYTHON</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Christmas1989Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed cozy 1989 clay desk */}
      <Img
        src={christmasDesk}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: -48,
          width: "104%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "22% 52%",
          filter: "contrast(1.05) saturate(1.06)",
        }}
      />

      {/* Directional gradient keeping left desk warm & right text razor-sharp */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(9, 13, 22, 0.04) 0%, rgba(9, 13, 22, 0.12) 34%, rgba(9, 13, 22, 0.88) 56%, #090D16 78%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(9, 13, 22, 0.36) 0%, transparent 20%, transparent 76%, rgba(9, 13, 22, 0.62) 100%)",
        }}
      />

      {/* Subtle amber glow on right side for cohesion */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 74% 46%, rgba(245, 158, 11, 0.1) 0%, transparent 45%)",
        }}
      />

      {/* Right-aligned headline block (keeping bottom-right YT badge area clear) */}
      <div
        style={{
          position: "absolute",
          top: 112,
          right: 52,
          width: 560,
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 600,
            color: THEME.amberText,
            backgroundColor: "#261C0A",
            border: "2px solid rgba(245, 158, 11, 0.72)",
            borderRadius: 999,
            padding: "8px 22px",
            letterSpacing: "0.08em",
            marginBottom: 28,
          }}
        >
          CHRISTMAS 1989
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
          }}
        >
          <div
            style={{
              fontSize: 108,
              fontWeight: 800,
              color: THEME.text,
              textShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
            }}
          >
            1 WEEK.
          </div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 800,
              color: THEME.yellowSolid,
              textShadow:
                "0 8px 34px rgba(253, 224, 71, 0.25), 0 10px 30px rgba(0, 0, 0, 0.55)",
              marginTop: 6,
            }}
          >
            1 HOBBY.
          </div>
        </div>

        <div
          style={{
            marginTop: 30,
            backgroundColor: "#0B2239",
            border: `2px solid ${THEME.cyan}`,
            borderRadius: 16,
            padding: "13px 24px",
            fontSize: 36,
            fontWeight: 700,
            color: THEME.cyanText,
            letterSpacing: "0.02em",
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
          }}
        >
          HOW PYTHON BEGAN
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ThreeLinesThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Subtle blueprint grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Coral-left & cyan-right atmospheric glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 20% 56%, rgba(244, 63, 94, 0.14) 0%, transparent 44%), radial-gradient(circle at 52% 52%, rgba(56, 189, 248, 0.15) 0%, transparent 48%)",
        }}
      />

      {/* Right portrait (Guido at PyCon US 2024) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: 540,
          overflow: "hidden",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.5) 20%, black 42%, black 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.5) 20%, black 42%, black 100%)",
        }}
      >
        <Img
          src={guidoPycon2024}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "52% 18%",
            filter: "contrast(1.06) saturate(0.98)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 13, 22, 0.22) 0%, transparent 22%, transparent 74%, rgba(9, 13, 22, 0.65) 100%)",
          }}
        />
      </div>

      {/* Left foreground comparison */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: 820,
          height: "100%",
          padding: "58px 0 58px 64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.04,
            textShadow: "0 10px 28px rgba(0, 0, 0, 0.5)",
          }}
        >
          <span style={{ color: THEME.text }}>WHY </span>
          <span style={{ color: THEME.yellowSolid }}>PYTHON</span>
          <span style={{ color: THEME.text }}> WON</span>
        </div>

        {/* Before / After Cards */}
        <div
          style={{
            marginTop: 34,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 24,
          }}
        >
          {/* C 1989 Card */}
          <div
            style={{
              width: 310,
              padding: "26px 28px",
              backgroundColor: "#260E18",
              border: `2.5px solid ${THEME.coral}`,
              borderRadius: 24,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 600,
                color: THEME.coralText,
                letterSpacing: "0.06em",
              }}
            >
              C · 1989
            </div>
            <div
              style={{
                fontSize: 118,
                fontWeight: 800,
                color: THEME.coralText,
                lineHeight: 0.95,
                marginTop: 10,
                letterSpacing: "-0.04em",
              }}
            >
              28
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: "#E2E8F0",
                marginTop: 2,
                letterSpacing: "0.02em",
              }}
            >
              LINES
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: THEME.textDim,
                textDecoration: "line-through",
                marginTop: 14,
              }}
            >
              malloc / free
            </div>
          </div>

          <ArrowRight size={54} strokeWidth={2.8} color={THEME.cyan} />

          {/* Python Card */}
          <div
            style={{
              width: 310,
              padding: "26px 28px",
              backgroundColor: "#0B2239",
              border: `2.5px solid ${THEME.cyan}`,
              borderRadius: 24,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              boxShadow:
                "0 0 40px rgba(56, 189, 248, 0.22), 0 16px 40px rgba(0, 0, 0, 0.45)",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 600,
                color: THEME.cyanText,
                letterSpacing: "0.06em",
              }}
            >
              PYTHON
            </div>
            <div
              style={{
                fontSize: 118,
                fontWeight: 800,
                color: THEME.cyanText,
                lineHeight: 0.95,
                marginTop: 10,
                letterSpacing: "-0.04em",
              }}
            >
              3
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: THEME.text,
                marginTop: 2,
                letterSpacing: "0.02em",
              }}
            >
              LINES
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                color: THEME.emeraldText,
                marginTop: 14,
              }}
            >
              for line in f:
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 30,
            fontSize: 32,
            fontWeight: 600,
            color: THEME.textMuted,
            letterSpacing: "-0.01em",
          }}
        >
          Built for humans first.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<ThumbnailProps> = ({
  variant = "four-year-failure",
}) => {
  if (variant === "christmas-1989") {
    return <Christmas1989Thumbnail />;
  }
  if (variant === "three-lines") {
    return <ThreeLinesThumbnail />;
  }
  return <FourYearFailureThumbnail />;
};
