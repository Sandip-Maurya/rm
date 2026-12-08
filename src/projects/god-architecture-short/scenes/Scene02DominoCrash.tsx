import React from "react";
import { Database, Users } from "lucide-react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { FocusBorder } from "../components/FocusBorder";
import { GodAppCard } from "../components/GodAppCard";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { SimpleBoundary } from "../components/SimpleBoundary";
import { SimpleEdge } from "../components/SimpleEdge";
import { SimpleNode } from "../components/SimpleNode";
import { COLORS, MONOLITH } from "../constants";
import type { FocusRect } from "../types";
import { lerpRect } from "../utils";

const RECT_ALL_CHIPS: FocusRect = {
  ...MONOLITH.chips.allChips,
  color: COLORS.sky,
};

const RECT_GOD_DB: FocusRect = {
  x: MONOLITH.godDb.x - MONOLITH.godDb.w / 2 - 14,
  y: MONOLITH.godDb.y - MONOLITH.godDb.h / 2 - 14,
  w: MONOLITH.godDb.w + 28,
  h: MONOLITH.godDb.h + 28,
  color: COLORS.amber,
};

const RECT_EMAILS_CHIP: FocusRect = {
  ...MONOLITH.chips.emails,
  color: COLORS.coral,
};

const RECT_SHARED_FATE: FocusRect = {
  x: MONOLITH.boundary.x - 14,
  y: MONOLITH.boundary.y - 14,
  w: MONOLITH.boundary.w + 28,
  h: MONOLITH.boundary.h + 28,
  color: COLORS.coral,
};

export const Scene02DominoCrash: React.FC = () => {
  const frame = useCurrentFrame();

  const retriesFlood = frame >= 186;
  const appLocked = frame >= 235;
  const dbLocked = frame >= 272;
  const fullOutage = frame >= 313;

  let focusRect: FocusRect = RECT_SHARED_FATE;
  if (frame < 45) {
    focusRect = { ...RECT_SHARED_FATE, color: COLORS.amber };
  } else if (frame < 135) {
    const t = interpolate(frame, [45, 65], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(
      { ...RECT_SHARED_FATE, color: COLORS.amber },
      RECT_ALL_CHIPS,
      t
    );
  } else if (frame < 186) {
    const t = interpolate(frame, [135, 155], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_ALL_CHIPS, RECT_GOD_DB, t);
  } else if (frame < 313) {
    const t = interpolate(frame, [186, 206], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_GOD_DB, RECT_EMAILS_CHIP, t);
  } else {
    const t = interpolate(frame, [313, 333], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_EMAILS_CHIP, RECT_SHARED_FATE, t);
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={retriesFlood ? COLORS.coral : COLORS.amber} />

      <SceneHeader
        badge="02 • BLAST RADIUS"
        headline={
          fullOutage
            ? "Everything Goes Down"
            : retriesFlood
              ? "Retries Lock Everything"
              : "Shared Server & DB"
        }
        accentColor={retriesFlood ? COLORS.coral : COLORS.amber}
      />

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
      >
        <SimpleEdge
          x1={MONOLITH.users.x}
          y1={MONOLITH.users.y + MONOLITH.users.h / 2}
          x2={MONOLITH.godApp.x}
          y2={MONOLITH.godApp.y - MONOLITH.godApp.h / 2 - 4}
          kind={fullOutage ? "blocked" : "sync"}
          color={COLORS.sky}
          packetCount={retriesFlood && !fullOutage ? 2 : 1}
        />

        <SimpleEdge
          x1={MONOLITH.godApp.x}
          y1={MONOLITH.godApp.y + MONOLITH.godApp.h / 2}
          x2={MONOLITH.godDb.x}
          y2={MONOLITH.godDb.y - MONOLITH.godDb.h / 2 - 4}
          kind={dbLocked ? "blocked" : "sync"}
          color={retriesFlood ? COLORS.coral : COLORS.amber}
          packetCount={retriesFlood && !dbLocked ? 3 : 1}
          packetSpeed={retriesFlood ? 3.2 : 1.9}
        />
      </svg>

      <SimpleBoundary
        x={MONOLITH.boundary.x}
        y={MONOLITH.boundary.y}
        w={MONOLITH.boundary.w}
        h={MONOLITH.boundary.h}
        label="SHARED FATE"
        color={retriesFlood ? COLORS.coral : COLORS.amber}
      />

      <SimpleNode
        x={MONOLITH.users.x}
        y={MONOLITH.users.y}
        w={MONOLITH.users.w}
        h={MONOLITH.users.h}
        label="Users"
        fontSize={36}
        icon={
          <Users size={38} color={fullOutage ? COLORS.coral : COLORS.sky} />
        }
        status={fullOutage ? "error" : "active"}
        accentColor={COLORS.sky}
      />

      <GodAppCard
        authFailed={fullOutage}
        ordersFailed={fullOutage}
        emailsFailed={retriesFlood}
        appFailed={appLocked}
      />

      <SimpleNode
        x={MONOLITH.godDb.x}
        y={MONOLITH.godDb.y}
        w={MONOLITH.godDb.w}
        h={MONOLITH.godDb.h}
        label="God DB"
        fontSize={36}
        icon={
          <Database size={38} color={dbLocked ? COLORS.coral : COLORS.amber} />
        }
        status={dbLocked ? "error" : "active"}
        accentColor={COLORS.amber}
      />

      <FocusBorder rect={focusRect} />

      <BottomPill
        color={retriesFlood ? COLORS.coral : COLORS.amber}
        bgColor={
          retriesFlood ? "rgba(244, 63, 94, 0.16)" : "rgba(245, 158, 11, 0.14)"
        }
      >
        <span style={{ color: retriesFlood ? "#FECDD3" : "#FDE68A" }}>
          {fullOutage
            ? "100% Blast Radius — Total Outage"
            : retriesFlood
              ? "Threads Exhausted • Tables Locked"
              : "1 Server • 1 Shared Database"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
