import React from "react";
import { Lock } from "lucide-react";
import { FONT, THEME, TYPE_SCALE } from "../constants";

type BrowserFrameProps = {
  readonly url: React.ReactNode;
  readonly accentColor: string;
  readonly rightBadge?: React.ReactNode;
  readonly children: React.ReactNode;
};

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  url,
  accentColor,
  rightBadge,
  children,
}) => {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        borderRadius: 26,
        overflow: "hidden",
        backgroundColor: THEME.bgElevated,
        border: `3px solid ${accentColor}`,
        boxShadow: `0 26px 68px rgba(0, 0, 0, 0.7), 0 0 42px ${accentColor}22`,
      }}
    >
      {/* Top Browser Address Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 18px",
          backgroundColor: "#1E293B",
          borderBottom: `1.5px solid ${THEME.borderBright}`,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          <span style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#EF4444" }} />
          <span style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
          <span style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#10B981" }} />
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            borderRadius: 999,
            backgroundColor: "#090D16",
            border: `1.5px solid ${THEME.border}`,
            fontFamily: FONT.mono,
            fontSize: 26,
            fontWeight: 800,
            color: THEME.text,
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          <Lock size={20} color={THEME.emerald} style={{ flexShrink: 0 }} />
          <div style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{url}</div>
        </div>

        {rightBadge && (
          <div
            style={{
              flexShrink: 0,
              fontFamily: FONT.mono,
              fontSize: TYPE_SCALE.microBadge,
              fontWeight: 900,
            }}
          >
            {rightBadge}
          </div>
        )}
      </div>

      {/* Viewport */}
      <div style={{ position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
};
