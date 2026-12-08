import React from "react";
import { Database, Lock, Network, ShoppingBag, Users } from "lucide-react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { FocusBorder } from "../components/FocusBorder";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { SimpleBoundary } from "../components/SimpleBoundary";
import { SimpleEdge } from "../components/SimpleEdge";
import { SimpleNode } from "../components/SimpleNode";
import { COLORS, SPLIT_2COL } from "../constants";
import type { FocusRect } from "../types";
import { lerpRect } from "../utils";

const RECT_GATEWAY: FocusRect = {
  x: SPLIT_2COL.gateway.x - SPLIT_2COL.gateway.w / 2 - 12,
  y: SPLIT_2COL.gateway.y - SPLIT_2COL.gateway.h / 2 - 12,
  w: SPLIT_2COL.gateway.w + 24,
  h: SPLIT_2COL.gateway.h + 24,
  color: COLORS.sky,
};

const RECT_AUTH: FocusRect = {
  x: SPLIT_2COL.colX.auth - SPLIT_2COL.boundaryW / 2 - 10,
  y: SPLIT_2COL.boundaryY - 12,
  w: SPLIT_2COL.boundaryW + 20,
  h: SPLIT_2COL.boundaryH + 40,
  color: COLORS.sky,
};

const RECT_ORDERS: FocusRect = {
  x: SPLIT_2COL.colX.orders - SPLIT_2COL.boundaryW / 2 - 10,
  y: SPLIT_2COL.boundaryY - 12,
  w: SPLIT_2COL.boundaryW + 20,
  h: SPLIT_2COL.boundaryH + 40,
  color: COLORS.indigo,
};

const RECT_BOTH_BOUNDARIES: FocusRect = {
  x: SPLIT_2COL.colX.auth - SPLIT_2COL.boundaryW / 2 - 10,
  y: SPLIT_2COL.boundaryY - 12,
  w:
    SPLIT_2COL.colX.orders -
    SPLIT_2COL.colX.auth +
    SPLIT_2COL.boundaryW +
    20,
  h: SPLIT_2COL.boundaryH + 40,
  color: COLORS.emerald,
};

export const Scene03SyncBoundaries: React.FC = () => {
  const frame = useCurrentFrame();

  const authDimmed = frame >= 268 && frame < 346;
  const bothReady = frame >= 346;

  let focusRect: FocusRect | null = null;
  let focusOpacity = 0;

  if (frame >= 118 && frame < 212) {
    focusRect = RECT_GATEWAY;
    focusOpacity = interpolate(frame, [118, 128], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 212 && frame < 268) {
    const t = interpolate(frame, [212, 230], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_GATEWAY, RECT_AUTH, t);
    focusOpacity = 1;
  } else if (frame >= 268 && frame < 346) {
    const t = interpolate(frame, [268, 286], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_AUTH, RECT_ORDERS, t);
    focusOpacity = 1;
  } else if (frame >= 346) {
    const t = interpolate(frame, [346, 366], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_ORDERS, RECT_BOTH_BOUNDARIES, t);
    focusOpacity = 1;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={bothReady ? COLORS.emerald : COLORS.sky} />

      <SceneHeader
        badge="03 • STRICT BOUNDARIES"
        headline={
          bothReady ? "Own Service. Own DB." : "Draw Strict Boundaries"
        }
        accentColor={bothReady ? COLORS.emerald : COLORS.sky}
      />

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
      >
        <SimpleEdge
          x1={SPLIT_2COL.users.x}
          y1={SPLIT_2COL.users.y + SPLIT_2COL.users.h / 2}
          x2={SPLIT_2COL.gateway.x}
          y2={SPLIT_2COL.gateway.y - SPLIT_2COL.gateway.h / 2 - 4}
          appearFrame={114}
          kind="sync"
          color={COLORS.sky}
        />

        <SimpleEdge
          x1={SPLIT_2COL.gateway.x - 76}
          y1={SPLIT_2COL.gateway.y + SPLIT_2COL.gateway.h / 2}
          x2={SPLIT_2COL.colX.auth}
          y2={SPLIT_2COL.topRowY - SPLIT_2COL.nodeH / 2 - 4}
          midY={672}
          appearFrame={214}
          kind="sync"
          color={bothReady ? COLORS.emerald : COLORS.sky}
          dimmed={authDimmed}
        />

        <SimpleEdge
          x1={SPLIT_2COL.colX.auth}
          y1={SPLIT_2COL.topRowY + SPLIT_2COL.nodeH / 2}
          x2={SPLIT_2COL.colX.auth}
          y2={SPLIT_2COL.bottomRowY - SPLIT_2COL.nodeH / 2 - 4}
          appearFrame={326}
          kind="sync"
          color={bothReady ? COLORS.emerald : COLORS.sky}
          dimmed={authDimmed}
        />

        <SimpleEdge
          x1={SPLIT_2COL.gateway.x + 76}
          y1={SPLIT_2COL.gateway.y + SPLIT_2COL.gateway.h / 2}
          x2={SPLIT_2COL.colX.orders}
          y2={SPLIT_2COL.topRowY - SPLIT_2COL.nodeH / 2 - 4}
          midY={672}
          appearFrame={270}
          kind="sync"
          color={bothReady ? COLORS.emerald : COLORS.indigo}
        />

        <SimpleEdge
          x1={SPLIT_2COL.colX.orders}
          y1={SPLIT_2COL.topRowY + SPLIT_2COL.nodeH / 2}
          x2={SPLIT_2COL.colX.orders}
          y2={SPLIT_2COL.bottomRowY - SPLIT_2COL.nodeH / 2 - 4}
          appearFrame={340}
          kind="sync"
          color={bothReady ? COLORS.emerald : COLORS.indigo}
        />
      </svg>

      <SimpleBoundary
        x={SPLIT_2COL.colX.auth - SPLIT_2COL.boundaryW / 2}
        y={SPLIT_2COL.boundaryY}
        w={SPLIT_2COL.boundaryW}
        h={SPLIT_2COL.boundaryH}
        label="AUTH"
        color={bothReady ? COLORS.emerald : COLORS.sky}
        appearFrame={212}
        dimmed={authDimmed}
        labelPosition="bottom-center"
      />

      <SimpleBoundary
        x={SPLIT_2COL.colX.orders - SPLIT_2COL.boundaryW / 2}
        y={SPLIT_2COL.boundaryY}
        w={SPLIT_2COL.boundaryW}
        h={SPLIT_2COL.boundaryH}
        label="ORDERS"
        color={bothReady ? COLORS.emerald : COLORS.indigo}
        appearFrame={268}
        labelPosition="bottom-center"
      />

      <SimpleNode
        x={SPLIT_2COL.users.x}
        y={SPLIT_2COL.users.y}
        w={SPLIT_2COL.users.w}
        h={SPLIT_2COL.users.h}
        label="Users"
        fontSize={36}
        icon={<Users size={36} color={COLORS.sky} />}
        appearFrame={10}
        status="active"
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={SPLIT_2COL.gateway.x}
        y={SPLIT_2COL.gateway.y}
        w={SPLIT_2COL.gateway.w}
        h={SPLIT_2COL.gateway.h}
        label="API Gateway"
        fontSize={36}
        icon={<Network size={36} color={COLORS.sky} />}
        appearFrame={110}
        status="active"
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={SPLIT_2COL.colX.auth}
        y={SPLIT_2COL.topRowY}
        w={SPLIT_2COL.nodeW}
        h={SPLIT_2COL.nodeH}
        label="Auth"
        fontSize={34}
        icon={
          <Lock size={34} color={bothReady ? COLORS.emerald : COLORS.sky} />
        }
        appearFrame={216}
        status={bothReady ? "ok" : authDimmed ? "dimmed" : "active"}
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={SPLIT_2COL.colX.auth}
        y={SPLIT_2COL.bottomRowY}
        w={SPLIT_2COL.nodeW}
        h={SPLIT_2COL.nodeH}
        label="Auth DB"
        fontSize={32}
        icon={
          <Database size={32} color={bothReady ? COLORS.emerald : COLORS.sky} />
        }
        appearFrame={328}
        status={bothReady ? "ok" : "active"}
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={SPLIT_2COL.colX.orders}
        y={SPLIT_2COL.topRowY}
        w={SPLIT_2COL.nodeW}
        h={SPLIT_2COL.nodeH}
        label="Orders"
        fontSize={34}
        icon={
          <ShoppingBag
            size={34}
            color={bothReady ? COLORS.emerald : COLORS.indigo}
          />
        }
        appearFrame={272}
        status={bothReady ? "ok" : "active"}
        accentColor={COLORS.indigo}
      />

      <SimpleNode
        x={SPLIT_2COL.colX.orders}
        y={SPLIT_2COL.bottomRowY}
        w={SPLIT_2COL.nodeW}
        h={SPLIT_2COL.nodeH}
        label="Orders DB"
        fontSize={32}
        icon={
          <Database
            size={32}
            color={bothReady ? COLORS.emerald : COLORS.indigo}
          />
        }
        appearFrame={342}
        status={bothReady ? "ok" : "active"}
        accentColor={COLORS.indigo}
      />

      <FocusBorder rect={focusRect} opacity={focusOpacity} />

      <BottomPill color={bothReady ? COLORS.emerald : COLORS.sky}>
        <span style={{ color: bothReady ? "#A7F3D0" : COLORS.textMuted }}>
          {bothReady
            ? "Isolated Services • Separate Databases"
            : "1 Entry Point • Strict Boundaries"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
