import React from "react";
import { Database, Layers, Lock, Mail, Network, ShoppingBag, Users } from "lucide-react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { FocusBorder } from "../components/FocusBorder";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { SimpleBoundary } from "../components/SimpleBoundary";
import { SimpleEdge } from "../components/SimpleEdge";
import { SimpleNode } from "../components/SimpleNode";
import { COLORS, SPLIT_2COL, SPLIT_3COL } from "../constants";
import type { FocusRect } from "../types";
import { lerpRect } from "../utils";

const RECT_QUEUE_NODE: FocusRect = {
  x: SPLIT_3COL.colX.emails - SPLIT_3COL.nodeW / 2 - 12,
  y: SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 12,
  w: SPLIT_3COL.nodeW + 24,
  h: SPLIT_3COL.nodeH + 24,
  color: COLORS.violet,
};

const RECT_EMAILS_BOUNDARY: FocusRect = {
  x: SPLIT_3COL.colX.emails - SPLIT_3COL.boundaryW / 2 - 10,
  y: SPLIT_3COL.boundaryY - 12,
  w: SPLIT_3COL.boundaryW + 20,
  h: SPLIT_3COL.boundaryH + 40,
  color: COLORS.violet,
};

export const Scene04AsyncQueue: React.FC = () => {
  const frame = useCurrentFrame();

  // Smoothly slide Auth & Orders from 2-col layout into 3-col layout (frames 4..30)
  const slideT = interpolate(frame, [4, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const authX = interpolate(slideT, [0, 1], [SPLIT_2COL.colX.auth, SPLIT_3COL.colX.auth]);
  const ordersX = interpolate(slideT, [0, 1], [SPLIT_2COL.colX.orders, SPLIT_3COL.colX.orders]);
  const bW = interpolate(slideT, [0, 1], [SPLIT_2COL.boundaryW, SPLIT_3COL.boundaryW]);
  const nW = interpolate(slideT, [0, 1], [SPLIT_2COL.nodeW, SPLIT_3COL.nodeW]);

  const dimLeft = frame >= 36;
  const gatewayFast = frame >= 182 && frame < 244;

  let focusRect: FocusRect | null = null;
  let focusOpacity = 0;

  if (frame >= 114 && frame < 242) {
    focusRect = RECT_QUEUE_NODE;
    focusOpacity = interpolate(frame, [114, 124], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 242) {
    const t = interpolate(frame, [242, 264], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_QUEUE_NODE, RECT_EMAILS_BOUNDARY, t);
    focusOpacity = 1;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop accentColor={COLORS.violet} />

      <SceneHeader
        badge="04 • ASYNC QUEUE"
        headline={
          gatewayFast
            ? "Gateway Returns Fast"
            : frame >= 242
              ? "Background Worker"
              : "Never Block On Emails"
        }
        accentColor={gatewayFast ? COLORS.emerald : COLORS.violet}
      />

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
      >
        <SimpleEdge
          x1={SPLIT_3COL.users.x}
          y1={SPLIT_3COL.users.y + SPLIT_3COL.users.h / 2}
          x2={SPLIT_3COL.gateway.x}
          y2={SPLIT_3COL.gateway.y - SPLIT_3COL.gateway.h / 2 - 4}
          kind="sync"
          color={gatewayFast ? COLORS.emerald : COLORS.sky}
        />

        <SimpleEdge
          x1={SPLIT_3COL.gateway.x - 100}
          y1={SPLIT_3COL.gateway.y + SPLIT_3COL.gateway.h / 2}
          x2={authX}
          y2={SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 4}
          midY={672}
          kind="sync"
          color={COLORS.sky}
          dimmed={dimLeft}
        />

        <SimpleEdge
          x1={authX}
          y1={SPLIT_3COL.topRowY + SPLIT_3COL.nodeH / 2}
          x2={authX}
          y2={SPLIT_3COL.bottomRowY - SPLIT_3COL.nodeH / 2 - 4}
          kind="sync"
          color={COLORS.sky}
          dimmed={dimLeft}
        />

        <SimpleEdge
          x1={SPLIT_3COL.gateway.x}
          y1={SPLIT_3COL.gateway.y + SPLIT_3COL.gateway.h / 2}
          x2={ordersX}
          y2={SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 4}
          midY={672}
          kind="sync"
          color={COLORS.indigo}
          dimmed={dimLeft}
        />

        <SimpleEdge
          x1={ordersX}
          y1={SPLIT_3COL.topRowY + SPLIT_3COL.nodeH / 2}
          x2={ordersX}
          y2={SPLIT_3COL.bottomRowY - SPLIT_3COL.nodeH / 2 - 4}
          kind="sync"
          color={COLORS.indigo}
          dimmed={dimLeft}
        />

        {/* Gateway -> Queue (Async Dashed) */}
        <SimpleEdge
          x1={SPLIT_3COL.gateway.x + 100}
          y1={SPLIT_3COL.gateway.y + SPLIT_3COL.gateway.h / 2}
          x2={SPLIT_3COL.colX.emails}
          y2={SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 4}
          midY={672}
          appearFrame={110}
          kind="async"
          color={COLORS.violet}
        />

        {/* Queue -> Emails Worker (Async Dashed) */}
        <SimpleEdge
          x1={SPLIT_3COL.colX.emails}
          y1={SPLIT_3COL.topRowY + SPLIT_3COL.nodeH / 2}
          x2={SPLIT_3COL.colX.emails}
          y2={SPLIT_3COL.bottomRowY - SPLIT_3COL.nodeH / 2 - 4}
          appearFrame={240}
          kind="async"
          color={COLORS.violet}
        />
      </svg>

      <SimpleBoundary
        x={authX - bW / 2}
        y={SPLIT_3COL.boundaryY}
        w={bW}
        h={SPLIT_3COL.boundaryH}
        label="AUTH"
        color={COLORS.sky}
        dimmed={dimLeft}
        labelPosition="bottom-center"
      />

      <SimpleBoundary
        x={ordersX - bW / 2}
        y={SPLIT_3COL.boundaryY}
        w={bW}
        h={SPLIT_3COL.boundaryH}
        label="ORDERS"
        color={COLORS.indigo}
        dimmed={dimLeft}
        labelPosition="bottom-center"
      />

      <SimpleBoundary
        x={SPLIT_3COL.colX.emails - SPLIT_3COL.boundaryW / 2}
        y={SPLIT_3COL.boundaryY}
        w={SPLIT_3COL.boundaryW}
        h={SPLIT_3COL.boundaryH}
        label="ASYNC EMAILS"
        color={COLORS.violet}
        appearFrame={106}
        labelPosition="bottom-center"
      />

      <SimpleNode
        x={SPLIT_3COL.users.x}
        y={SPLIT_3COL.users.y}
        w={SPLIT_3COL.users.w}
        h={SPLIT_3COL.users.h}
        label="Users"
        fontSize={36}
        icon={
          <Users size={36} color={gatewayFast ? COLORS.emerald : COLORS.sky} />
        }
        status={gatewayFast ? "ok" : "active"}
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={SPLIT_3COL.gateway.x}
        y={SPLIT_3COL.gateway.y}
        w={SPLIT_3COL.gateway.w}
        h={SPLIT_3COL.gateway.h}
        label="API Gateway"
        fontSize={36}
        icon={
          <Network
            size={36}
            color={gatewayFast ? COLORS.emerald : COLORS.sky}
          />
        }
        status={gatewayFast ? "ok" : "active"}
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={authX}
        y={SPLIT_3COL.topRowY}
        w={nW}
        h={SPLIT_3COL.nodeH}
        label="Auth"
        fontSize={33}
        icon={<Lock size={32} color={COLORS.sky} />}
        status={dimLeft ? "dimmed" : "active"}
        accentColor={COLORS.sky}
      />
      <SimpleNode
        x={authX}
        y={SPLIT_3COL.bottomRowY}
        w={nW}
        h={SPLIT_3COL.nodeH}
        label="Auth DB"
        fontSize={30}
        icon={<Database size={30} color={COLORS.sky} />}
        status={dimLeft ? "dimmed" : "idle"}
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={ordersX}
        y={SPLIT_3COL.topRowY}
        w={nW}
        h={SPLIT_3COL.nodeH}
        label="Orders"
        fontSize={33}
        icon={<ShoppingBag size={32} color={COLORS.indigo} />}
        status={dimLeft ? "dimmed" : "active"}
        accentColor={COLORS.indigo}
      />
      <SimpleNode
        x={ordersX}
        y={SPLIT_3COL.bottomRowY}
        w={nW}
        h={SPLIT_3COL.nodeH}
        label="Orders DB"
        fontSize={30}
        icon={<Database size={30} color={COLORS.indigo} />}
        status={dimLeft ? "dimmed" : "idle"}
        accentColor={COLORS.indigo}
      />

      <SimpleNode
        x={SPLIT_3COL.colX.emails}
        y={SPLIT_3COL.topRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Queue"
        fontSize={33}
        icon={<Layers size={32} color={COLORS.violet} />}
        appearFrame={114}
        status="active"
        accentColor={COLORS.violet}
      />

      <SimpleNode
        x={SPLIT_3COL.colX.emails}
        y={SPLIT_3COL.bottomRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Emails"
        fontSize={33}
        icon={<Mail size={32} color={COLORS.violet} />}
        appearFrame={244}
        status="active"
        accentColor={COLORS.violet}
      />

      <FocusBorder rect={focusRect} opacity={focusOpacity} />

      <BottomPill color={COLORS.violet}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: COLORS.textMuted }}>
          <span
            style={{
              width: 34,
              height: 4,
              borderRadius: 2,
              backgroundColor: COLORS.sky,
              display: "inline-block",
            }}
          />
          Sync
        </span>
        <span style={{ color: COLORS.border }}>•</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: COLORS.textMuted }}>
          <span
            style={{
              width: 34,
              height: 0,
              borderTop: `4px dashed ${COLORS.violet}`,
              display: "inline-block",
            }}
          />
          Async
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
