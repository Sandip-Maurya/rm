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

const SHARED_FOCUS_RECT: FocusRect = {
  x: MONOLITH.boundary.x - 14,
  y: MONOLITH.boundary.y - 14,
  w: MONOLITH.boundary.w + 28,
  h: MONOLITH.boundary.h + 28,
  color: COLORS.amber,
};

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const isGodReveal = frame >= 92;
  const emailBug = frame >= 34;
  const checkoutBroken = frame >= 52;

  let focusRect: FocusRect | null = null;
  let focusOpacity = 0;

  if (frame >= 18 && frame < 98) {
    focusRect = {
      ...MONOLITH.chips.emails,
      color: emailBug ? COLORS.coral : COLORS.amber,
    };
    focusOpacity = interpolate(frame, [18, 28], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 98) {
    const t = interpolate(frame, [98, 124], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(
      { ...MONOLITH.chips.emails, color: COLORS.coral },
      SHARED_FOCUS_RECT,
      t
    );
    focusOpacity = 1;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={isGodReveal ? COLORS.amber : COLORS.coral} />

      <SceneHeader
        badge={isGodReveal ? "01 • GOD ARCHITECTURE" : "01 • THE TRAP"}
        headline={isGodReveal ? "One App Owns Everything" : "One Tiny Email Bug"}
        accentColor={isGodReveal ? COLORS.amber : COLORS.coral}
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
          appearFrame={10}
          kind={checkoutBroken && !isGodReveal ? "blocked" : "sync"}
          color={COLORS.sky}
        />

        <SimpleEdge
          x1={MONOLITH.godApp.x}
          y1={MONOLITH.godApp.y + MONOLITH.godApp.h / 2}
          x2={MONOLITH.godDb.x}
          y2={MONOLITH.godDb.y - MONOLITH.godDb.h / 2 - 4}
          appearFrame={98}
          kind="sync"
          color={COLORS.amber}
        />
      </svg>

      <SimpleBoundary
        x={MONOLITH.boundary.x}
        y={MONOLITH.boundary.y}
        w={MONOLITH.boundary.w}
        h={MONOLITH.boundary.h}
        label="SHARED FATE"
        color={COLORS.amber}
        appearFrame={98}
      />

      <SimpleNode
        x={MONOLITH.users.x}
        y={MONOLITH.users.y}
        w={MONOLITH.users.w}
        h={MONOLITH.users.h}
        label="Users"
        fontSize={36}
        icon={
          <Users
            size={38}
            color={checkoutBroken && !isGodReveal ? COLORS.coral : COLORS.sky}
          />
        }
        appearFrame={4}
        status={checkoutBroken && !isGodReveal ? "error" : "active"}
        accentColor={COLORS.sky}
      />

      <GodAppCard
        appearFrame={8}
        authFailed={false}
        ordersFailed={checkoutBroken}
        emailsFailed={emailBug}
        appFailed={checkoutBroken && !isGodReveal}
      />

      <SimpleNode
        x={MONOLITH.godDb.x}
        y={MONOLITH.godDb.y}
        w={MONOLITH.godDb.w}
        h={MONOLITH.godDb.h}
        label="God DB"
        fontSize={36}
        icon={<Database size={38} color={COLORS.amber} />}
        appearFrame={94}
        status="active"
        accentColor={COLORS.amber}
      />

      <FocusBorder rect={focusRect} opacity={focusOpacity} />

      <BottomPill
        color={isGodReveal ? COLORS.amber : COLORS.coral}
        bgColor={
          isGodReveal ? "rgba(245, 158, 11, 0.14)" : "rgba(244, 63, 94, 0.14)"
        }
      >
        <span style={{ color: isGodReveal ? "#FDE68A" : "#FECDD3" }}>
          {isGodReveal
            ? "1 Shared App • 1 Shared Database"
            : "1 Bug Should Never Crash Checkout"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
