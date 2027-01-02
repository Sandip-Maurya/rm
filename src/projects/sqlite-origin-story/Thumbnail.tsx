import React from "react";
import { ArrowRight } from "lucide-react";
import { AbsoluteFill, Img } from "remotion";
import quietDesk from "./content/assets/a04-2000-quiet-desk.jpg";
import dataConstellation from "./content/assets/a01a-data-constellation.jpg";
import duskPhone from "./content/assets/a01a-dusk-phone.jpg";
import warship from "./content/assets/uss-oscar-austin-real.jpg";
import airbus from "./content/assets/airbus-a350-real.jpg";
import deviceRipple from "./content/assets/a06-device-ripple.jpg";
import richardCloseup from "./content/assets/richard-hipp-2009-closeup.jpg";
import { SqliteBrandMark } from "./components/SqliteBrandMark";
import { FONT_MONO, FONT_SANS, THEME } from "./constants";

export type ThumbnailVariant =
  | "lost-paycheck"
  | "client-said-no"
  | "three-engineers"
  | "inside-phone"
  | "navy-to-airbus"
  | "nobody-paid";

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

      {/* Right close-up portrait of D. Richard Hipp blended seamlessly */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 540,
          right: -40,
          overflow: "hidden",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, black 38%, black 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, black 38%, black 100%)",
        }}
      >
        <Img
          src={richardCloseup}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 18%",
            filter: "contrast(1.06) saturate(0.95) brightness(0.94)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 13, 22, 0.24) 0%, transparent 20%, transparent 74%, rgba(9, 13, 22, 0.72) 100%)",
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

const InsidePhoneThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed dusk phone on right */}
      <Img
        src={duskPhone}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "72% center",
          filter: "contrast(1.08) saturate(1.10) brightness(1.04)",
        }}
      />

      {/* Strong left readability scrim */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(9,13,22,0.96) 0%, rgba(9,13,22,0.84) 40%, rgba(9,13,22,0.22) 66%, rgba(9,13,22,0.10) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 69% 46%, rgba(56, 189, 248, 0.24), transparent 38%)",
        }}
      />

      {/* Glowing SQLite badge floating near the phone screen */}
      <div
        style={{
          position: "absolute",
          left: 726,
          top: 294,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "16px 26px",
          borderRadius: 22,
          backgroundColor: "rgba(9, 13, 22, 0.90)",
          border: `3px solid ${THEME.cyan}`,
          boxShadow:
            "0 0 42px rgba(56, 189, 248, 0.45), 0 18px 40px rgba(0,0,0,0.6)",
          rotate: "-5deg",
          zIndex: 3,
        }}
      >
        <SqliteBrandMark size={64} showWordmark={false} />
      </div>

      {/* Crisp dashed arrow pointing right into phone */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}
      >
        <path
          d="M 555 415 Q 655 390 726 355"
          fill="none"
          stroke={THEME.yellowSolid}
          strokeWidth={6}
          strokeDasharray="12 10"
          strokeLinecap="round"
        />
        <circle cx={726} cy={355} r={8} fill={THEME.yellowSolid} />
      </svg>

      {/* Left bold zero-jargon hook */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: 680,
          height: "100%",
          padding: "60px 0 60px 64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 700,
            color: THEME.emeraldText,
            backgroundColor: "rgba(6, 36, 28, 0.94)",
            border: `2.5px solid ${THEME.emerald}`,
            borderRadius: 999,
            padding: "8px 24px",
            letterSpacing: "0.06em",
            marginBottom: 28,
          }}
        >
          $0 · BUILT IN 2000
        </div>

        <div
          style={{
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.035em",
            color: THEME.text,
            textShadow: "0 12px 34px rgba(0,0,0,0.6)",
          }}
        >
          IT’S IN
          <br />
          <span style={{ color: THEME.yellowSolid }}>YOUR</span>
          <br />
          <span style={{ color: THEME.cyanText }}>PHONE.</span>
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 34,
            fontWeight: 600,
            color: THEME.textMuted,
          }}
        >
          (And nobody paid for it.)
        </div>
      </div>
    </AbsoluteFill>
  );
};

const NavyToAirbusThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Left half: USS Oscar Austin cutting dark ocean */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: 680,
          overflow: "hidden",
        }}
      >
        <Img
          src={warship}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "52% 50%",
            scale: "1.18",
            filter: "contrast(1.12) saturate(0.82) brightness(0.72)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(18, 6, 12, 0.56) 0%, rgba(18, 6, 12, 0.18) 44%, rgba(18, 6, 12, 0.86) 100%)",
          }}
        />
      </div>

      {/* Right half: Airbus A350 clipped cleanly along diagonal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: "polygon(52% 0, 100% 0, 100% 100%, 44% 100%)",
          overflow: "hidden",
        }}
      >
        <Img
          src={airbus}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "22% 56%",
            scale: "1.16",
            transformOrigin: "30% 60%",
            filter: "contrast(1.12) saturate(0.95) brightness(0.78)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(6, 14, 26, 0.44) 0%, rgba(6, 14, 26, 0.12) 45%, rgba(6, 14, 26, 0.88) 100%)",
          }}
        />
      </div>

      {/* Sharp glowing diagonal divider */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}
      >
        <line
          x1={666}
          y1={0}
          x2={563}
          y2={720}
          stroke={THEME.yellowSolid}
          strokeWidth={10}
        />
      </svg>

      {/* Left Label: REJECTED */}
      <div
        style={{
          position: "absolute",
          left: 44,
          bottom: 58,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 700,
            color: THEME.text,
            letterSpacing: "0.06em",
            textShadow: "0 6px 20px rgba(0,0,0,0.8)",
          }}
        >
          YEAR 2000 · NAVY
        </div>
        <div
          style={{
            padding: "12px 30px",
            borderRadius: 14,
            border: `5px solid ${THEME.coral}`,
            backgroundColor: "rgba(38, 10, 16, 0.94)",
            fontSize: 74,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: THEME.coralText,
            rotate: "-3deg",
            boxShadow: "0 16px 40px rgba(0,0,0,0.65)",
          }}
        >
          REJECTED
        </div>
      </div>

      {/* Right Label: 1 TRILLION */}
      <div
        style={{
          position: "absolute",
          right: 48,
          bottom: 58,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 30,
            fontWeight: 700,
            color: THEME.cyanText,
            letterSpacing: "0.06em",
            textShadow: "0 6px 20px rgba(0,0,0,0.85)",
          }}
        >
          TODAY · WORLDWIDE
        </div>
        <div
          style={{
            padding: "10px 30px",
            borderRadius: 14,
            border: `4px solid ${THEME.yellowSolid}`,
            backgroundColor: "rgba(10, 18, 30, 0.94)",
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            color: THEME.yellowSolid,
            boxShadow:
              "0 0 36px rgba(253, 224, 71, 0.30), 0 16px 40px rgba(0,0,0,0.65)",
          }}
        >
          1 TRILLION
        </div>
      </div>

      {/* Subtle top-center SQLite feather mark */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: "50%",
          translate: "-50% 0px",
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 26px",
          borderRadius: 999,
          backgroundColor: "rgba(9, 13, 22, 0.92)",
          border: `2.5px solid ${THEME.cyan}`,
          boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
          zIndex: 4,
        }}
      >
        <SqliteBrandMark size={44} showWordmark={false} />
        <span
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: THEME.text,
            letterSpacing: "-0.01em",
          }}
        >
          SQL<span style={{ color: THEME.cyanText }}>ite</span>
        </span>
      </div>
    </AbsoluteFill>
  );
};

const NobodyPaidThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed glowing hardware evolution wave */}
      <Img
        src={deviceRipple}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 82%",
          filter: "contrast(1.08) saturate(1.12)",
        }}
      />

      {/* Soft top scrim for giant ultra-clean headline */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(9, 13, 22, 0.94) 0%, rgba(9, 13, 22, 0.72) 44%, rgba(9, 13, 22, 0.14) 76%, rgba(9, 13, 22, 0.42) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          paddingTop: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `2px solid ${THEME.amber}`,
            marginBottom: 20,
          }}
        >
          <SqliteBrandMark size={38} showWordmark={false} />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 28,
              fontWeight: 700,
              color: THEME.amberText,
              letterSpacing: "0.06em",
            }}
          >
            1 ENGINEER · $0 VC
          </span>
        </div>

        <div
          style={{
            fontSize: 104,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: "-0.03em",
            color: THEME.text,
            textShadow: "0 14px 40px rgba(0, 0, 0, 0.72)",
          }}
        >
          NOBODY <span style={{ color: THEME.yellowSolid }}>PAID</span> FOR THIS.
        </div>

        <div
          style={{
            marginTop: 14,
            fontSize: 40,
            fontWeight: 600,
            color: THEME.cyanText,
            textShadow: "0 8px 24px rgba(0, 0, 0, 0.75)",
          }}
        >
          Now it runs in every pocket on Earth.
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
  if (variant === "inside-phone") {
    return <InsidePhoneThumbnail />;
  }
  if (variant === "navy-to-airbus") {
    return <NavyToAirbusThumbnail />;
  }
  if (variant === "nobody-paid") {
    return <NobodyPaidThumbnail />;
  }
  return <LostPaycheckThumbnail />;
};
