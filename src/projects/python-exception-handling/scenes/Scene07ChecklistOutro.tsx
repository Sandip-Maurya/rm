import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { SceneHeader } from "../components/SceneHeader";
import { FONT, THEME } from "../constants";

const RULES = [
  {
    num: "01",
    keyword: "except Specific",
    title: "Specific Before General",
    desc: "Handle exact errors first; keep Exception as e at the bottom with logging.",
    color: THEME.pythonBlue,
  },
  {
    num: "02",
    keyword: "try + else",
    title: "Keep try Tiny",
    desc: "Isolate only the risky lines in try, and move follow-up work into else.",
    color: THEME.emerald,
  },
  {
    num: "03",
    keyword: "finally / with",
    title: "Guaranteed Cleanup",
    desc: "Release locks, files, and DB transactions in finally — or automate via with.",
    color: THEME.pythonYellow,
  },
  {
    num: "04",
    keyword: "raise ... from err",
    title: "Fail Loud With Context",
    desc: "Raise domain exceptions early and preserve the root cause with from err.",
    color: THEME.violet,
  },
];

export const Scene07ChecklistOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 540,
    fps,
    config: { damping: 15, mass: 0.65, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ padding: "52px 72px", justifyContent: "space-between" }}>
      <Backdrop accentColor={THEME.pythonBlue} />

      <SceneHeader
        eyebrow="RECAP • PRODUCTION CHECKLIST"
        title="4 Rules for Bulletproof Python Exceptions"
        accentColor={THEME.pythonBlue}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 26,
        }}
      >
        {RULES.map((r, i) => {
          const ruleFrames = [83, 205, 301, 409];
          const s = spring({
            frame: frame - (ruleFrames[i] ?? 83),
            fps,
            config: { damping: 16, mass: 0.65, stiffness: 125 },
          });
          return (
            <div
              key={r.num}
              style={{
                padding: "28px 34px",
                borderRadius: 20,
                backgroundColor: THEME.surface,
                border: `1.5px solid ${r.color}55`,
                boxShadow: "0 18px 44px rgba(0, 0, 0, 0.4)",
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: FONT.mono,
                    fontSize: 23,
                    fontWeight: 800,
                    color: r.color,
                  }}
                >
                  RULE {r.num}
                </span>
                <span
                  style={{
                    padding: "5px 16px",
                    borderRadius: 999,
                    backgroundColor: `${r.color}22`,
                    fontFamily: FONT.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: r.color,
                  }}
                >
                  {r.keyword}
                </span>
              </div>

              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 34,
                  fontWeight: 800,
                  color: THEME.text,
                }}
              >
                {r.title}
              </div>

              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 24,
                  color: THEME.textSecondary,
                  lineHeight: 1.45,
                }}
              >
                {r.desc}
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Banner */}
      <div
        style={{
          padding: "22px 32px",
          borderRadius: 18,
          backgroundColor: "rgba(56, 189, 248, 0.12)",
          border: `1.5px solid ${THEME.pythonBlue}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: ctaSpring,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [16, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.sans,
            fontSize: 27,
            fontWeight: 700,
            color: THEME.text,
          }}
        >
          💬 What is the sneakiest silent bug you have ever chased?
        </div>
        <div
          style={{
            fontFamily: FONT.mono,
            fontSize: 23,
            fontWeight: 700,
            color: THEME.pythonYellow,
          }}
        >
          Refactor 1 except: pass today!
        </div>
      </div>
    </AbsoluteFill>
  );
};
