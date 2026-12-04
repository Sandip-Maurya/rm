import React from "react";
import { FONT, THEME } from "../constants";

type IconSizeProps = {
  readonly size?: number;
};

/** Authentic 4-color Google Chrome wheel vector */
export const ChromeWheelIcon: React.FC<IconSizeProps> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="21" fill="#FFFFFF" />
    <path
      d="M24 3C15.8 3 8.7 7.7 5.2 14.6L14.5 30.7C13.7 28.7 13.3 26.4 13.3 24C13.3 18.1 18.1 13.3 24 13.3H43.1C39.6 7.1 32.4 3 24 3Z"
      fill="#EA4335"
    />
    <path
      d="M5.2 14.6C3.8 17.4 3 20.6 3 24C3 34.9 11.3 43.9 21.9 44.9L31.4 28.5C29.5 32.2 25.8 34.7 21.5 34.7C17.8 34.7 14.6 32.8 12.7 29.8L5.2 14.6Z"
      fill="#34A853"
    />
    <path
      d="M24 13.3C29.9 13.3 34.7 18.1 34.7 24C34.7 26.2 34 28.3 32.9 30L21.9 44.9C22.6 45 23.3 45 24 45C35.6 45 45 35.6 45 24C45 20.1 43.9 16.5 42.1 13.3H24Z"
      fill="#FBBC05"
    />
    <circle cx="24" cy="24" r="10.2" fill="#FFFFFF" />
    <circle cx="24" cy="24" r="7.8" fill="#4285F4" />
  </svg>
);

/** Authentic 4-square Microsoft color logo */
export const MicrosoftGridIcon: React.FC<IconSizeProps> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="2" width="9" height="9" rx="1.2" fill="#F25022" />
    <rect x="13" y="2" width="9" height="9" rx="1.2" fill="#7FBA00" />
    <rect x="2" y="13" width="9" height="9" rx="1.2" fill="#00A4EF" />
    <rect x="13" y="13" width="9" height="9" rx="1.2" fill="#FFB900" />
  </svg>
);

/** Remotion signature stacked rounded blue play-triangle mark */
export const RemotionPlayIcon: React.FC<IconSizeProps> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M11 8.5C11 6.1 13.7 4.7 15.7 6L40.2 21.5C42.1 22.7 42.1 25.3 40.2 26.5L15.7 42C13.7 43.3 11 41.9 11 39.5V8.5Z"
      fill="#0B84F3"
      fillOpacity="0.32"
    />
    <path
      d="M11 12.5C11 10.4 13.3 9.2 15.1 10.3L35.8 23.3C37.5 24.4 37.5 26.8 35.8 27.9L15.1 40.9C13.3 42 11 40.8 11 38.7V12.5Z"
      fill="#38BDF8"
      fillOpacity="0.6"
    />
    <path
      d="M12 16.5C12 14.8 13.9 13.8 15.3 14.7L30.8 24.4C32.1 25.2 32.1 27.1 30.8 27.9L15.3 37.6C13.9 38.5 12 37.5 12 35.8V16.5Z"
      fill="#BAE6FD"
    />
  </svg>
);

/** Compact 1-line CLI / import pill replacing heavy terminal cards */
export const CommandPill: React.FC<{
  readonly command: string;
  readonly accentColor: string;
  readonly tag?: string;
}> = ({ command, accentColor, tag }) => (
  <div
    style={{
      position: "relative",
      zIndex: 1,
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 14,
      padding: "16px 22px",
      borderRadius: 16,
      backgroundColor: THEME.bgElevated,
      border: `1.5px solid ${accentColor}66`,
    }}
  >
    <span
      style={{
        fontFamily: FONT.mono,
        fontSize: 25,
        fontWeight: 700,
        color: THEME.text,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {command}
    </span>
    {tag && (
      <span
        style={{
          fontFamily: FONT.mono,
          fontSize: 20,
          fontWeight: 800,
          color: accentColor,
          padding: "5px 12px",
          borderRadius: 999,
          backgroundColor: `${accentColor}1E`,
          flexShrink: 0,
        }}
      >
        {tag}
      </span>
    )}
  </div>
);
