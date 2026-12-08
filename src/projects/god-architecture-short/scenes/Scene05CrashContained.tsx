import React from "react";
import {
  Database,
  Layers,
  Lock,
  Mail,
  Network,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BottomPill } from "../components/BottomPill";
import { FocusBorder } from "../components/FocusBorder";
import { SceneHeader } from "../components/SceneHeader";
import { ShortBackdrop } from "../components/ShortBackdrop";
import { SimpleBoundary } from "../components/SimpleBoundary";
import { SimpleEdge } from "../components/SimpleEdge";
import { SimpleNode } from "../components/SimpleNode";
import { COLORS, SPLIT_3COL } from "../constants";
import type { FocusRect } from "../types";
import { lerpRect } from "../utils";

const RECT_EMAILS_ERROR: FocusRect = {
  x: SPLIT_3COL.colX.emails - SPLIT_3COL.boundaryW / 2 - 10,
  y: SPLIT_3COL.boundaryY - 12,
  w: SPLIT_3COL.boundaryW + 20,
  h: SPLIT_3COL.boundaryH + 40,
  color: COLORS.coral,
};

const RECT_QUEUE: FocusRect = {
  x: SPLIT_3COL.colX.emails - SPLIT_3COL.nodeW / 2 - 12,
  y: SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 12,
  w: SPLIT_3COL.nodeW + 24,
  h: SPLIT_3COL.nodeH + 24,
  color: COLORS.amber,
};

const RECT_AUTH: FocusRect = {
  x: SPLIT_3COL.colX.auth - SPLIT_3COL.boundaryW / 2 - 10,
  y: SPLIT_3COL.boundaryY - 12,
  w: SPLIT_3COL.boundaryW + 20,
  h: SPLIT_3COL.boundaryH + 40,
  color: COLORS.emerald,
};

const RECT_ORDERS: FocusRect = {
  x: SPLIT_3COL.colX.orders - SPLIT_3COL.boundaryW / 2 - 10,
  y: SPLIT_3COL.boundaryY - 12,
  w: SPLIT_3COL.boundaryW + 20,
  h: SPLIT_3COL.boundaryH + 40,
  color: COLORS.emerald,
};

const RECT_CORE_HEALTHY: FocusRect = {
  x: SPLIT_3COL.colX.auth - SPLIT_3COL.boundaryW / 2 - 10,
  y: SPLIT_3COL.boundaryY - 12,
  w: SPLIT_3COL.boundaryW * 2 + 20 + 20,
  h: SPLIT_3COL.boundaryH + 40,
  color: COLORS.emerald,
};

export const Scene05CrashContained: React.FC = () => {
  const frame = useCurrentFrame();

  const emailsCrashed = frame >= 36;
  const queueFocus = frame >= 108 && frame < 198;
  const authHealthy = frame >= 198;
  const ordersHealthy = frame >= 262;
  const containedSummary = frame >= 314;

  const authDimmed = emailsCrashed && !authHealthy;
  const ordersDimmed = emailsCrashed && !ordersHealthy;

  let focusRect: FocusRect | null = null;
  let focusOpacity = 0;

  if (frame >= 36 && frame < 108) {
    focusRect = RECT_EMAILS_ERROR;
    focusOpacity = interpolate(frame, [36, 46], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 108 && frame < 198) {
    const t = interpolate(frame, [108, 126], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_EMAILS_ERROR, RECT_QUEUE, t);
    focusOpacity = 1;
  } else if (frame >= 198 && frame < 262) {
    const t = interpolate(frame, [198, 218], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_QUEUE, RECT_AUTH, t);
    focusOpacity = 1;
  } else if (frame >= 262 && frame < 314) {
    const t = interpolate(frame, [262, 280], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_AUTH, RECT_ORDERS, t);
    focusOpacity = 1;
  } else if (frame >= 314) {
    const t = interpolate(frame, [314, 334], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(RECT_ORDERS, RECT_CORE_HEALTHY, t);
    focusOpacity = 1;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <ShortBackdrop
        accentColor={
          authHealthy
            ? COLORS.emerald
            : queueFocus
              ? COLORS.amber
              : COLORS.coral
        }
      />

      <SceneHeader
        badge="05 • CONTAINED FAILURE"
        headline={
          containedSummary
            ? "1 Failure. Zero Domino."
            : authHealthy
              ? "Users & Orders Stay Up"
              : queueFocus
                ? "Messages Wait Safely"
                : "Emails Crash Again"
        }
        accentColor={
          authHealthy
            ? COLORS.emerald
            : queueFocus
              ? COLORS.amber
              : COLORS.coral
        }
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
          color={authHealthy ? COLORS.emerald : COLORS.sky}
        />

        <SimpleEdge
          x1={SPLIT_3COL.gateway.x - 100}
          y1={SPLIT_3COL.gateway.y + SPLIT_3COL.gateway.h / 2}
          x2={SPLIT_3COL.colX.auth}
          y2={SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 4}
          midY={672}
          kind="sync"
          color={authHealthy ? COLORS.emerald : COLORS.sky}
          dimmed={authDimmed}
        />

        <SimpleEdge
          x1={SPLIT_3COL.colX.auth}
          y1={SPLIT_3COL.topRowY + SPLIT_3COL.nodeH / 2}
          x2={SPLIT_3COL.colX.auth}
          y2={SPLIT_3COL.bottomRowY - SPLIT_3COL.nodeH / 2 - 4}
          kind="sync"
          color={authHealthy ? COLORS.emerald : COLORS.sky}
          dimmed={authDimmed}
        />

        <SimpleEdge
          x1={SPLIT_3COL.gateway.x}
          y1={SPLIT_3COL.gateway.y + SPLIT_3COL.gateway.h / 2}
          x2={SPLIT_3COL.colX.orders}
          y2={SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 4}
          kind="sync"
          color={ordersHealthy ? COLORS.emerald : COLORS.indigo}
          dimmed={ordersDimmed}
        />

        <SimpleEdge
          x1={SPLIT_3COL.colX.orders}
          y1={SPLIT_3COL.topRowY + SPLIT_3COL.nodeH / 2}
          x2={SPLIT_3COL.colX.orders}
          y2={SPLIT_3COL.bottomRowY - SPLIT_3COL.nodeH / 2 - 4}
          kind="sync"
          color={ordersHealthy ? COLORS.emerald : COLORS.indigo}
          dimmed={ordersDimmed}
        />

        <SimpleEdge
          x1={SPLIT_3COL.gateway.x + 100}
          y1={SPLIT_3COL.gateway.y + SPLIT_3COL.gateway.h / 2}
          x2={SPLIT_3COL.colX.emails}
          y2={SPLIT_3COL.topRowY - SPLIT_3COL.nodeH / 2 - 4}
          midY={672}
          kind="async"
          color={queueFocus ? COLORS.amber : COLORS.violet}
          dimmed={authHealthy}
        />

        <SimpleEdge
          x1={SPLIT_3COL.colX.emails}
          y1={SPLIT_3COL.topRowY + SPLIT_3COL.nodeH / 2}
          x2={SPLIT_3COL.colX.emails}
          y2={SPLIT_3COL.bottomRowY - SPLIT_3COL.nodeH / 2 - 4}
          kind={emailsCrashed ? "blocked" : "async"}
          color={COLORS.violet}
        />
      </svg>

      <SimpleBoundary
        x={SPLIT_3COL.colX.auth - SPLIT_3COL.boundaryW / 2}
        y={SPLIT_3COL.boundaryY}
        w={SPLIT_3COL.boundaryW}
        h={SPLIT_3COL.boundaryH}
        label="AUTH"
        color={authHealthy ? COLORS.emerald : COLORS.sky}
        dimmed={authDimmed}
        labelPosition="bottom-center"
      />

      <SimpleBoundary
        x={SPLIT_3COL.colX.orders - SPLIT_3COL.boundaryW / 2}
        y={SPLIT_3COL.boundaryY}
        w={SPLIT_3COL.boundaryW}
        h={SPLIT_3COL.boundaryH}
        label="ORDERS"
        color={ordersHealthy ? COLORS.emerald : COLORS.indigo}
        dimmed={ordersDimmed}
        labelPosition="bottom-center"
      />

      <SimpleBoundary
        x={SPLIT_3COL.colX.emails - SPLIT_3COL.boundaryW / 2}
        y={SPLIT_3COL.boundaryY}
        w={SPLIT_3COL.boundaryW}
        h={SPLIT_3COL.boundaryH}
        label="ASYNC EMAILS"
        color={emailsCrashed ? COLORS.coral : COLORS.violet}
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
          <Users size={36} color={authHealthy ? COLORS.emerald : COLORS.sky} />
        }
        status={authHealthy ? "ok" : "active"}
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
            color={authHealthy ? COLORS.emerald : COLORS.sky}
          />
        }
        status={authHealthy ? "ok" : "active"}
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={SPLIT_3COL.colX.auth}
        y={SPLIT_3COL.topRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Auth"
        fontSize={33}
        icon={
          <Lock size={32} color={authHealthy ? COLORS.emerald : COLORS.sky} />
        }
        status={authHealthy ? "ok" : authDimmed ? "dimmed" : "active"}
        accentColor={COLORS.sky}
      />
      <SimpleNode
        x={SPLIT_3COL.colX.auth}
        y={SPLIT_3COL.bottomRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Auth DB"
        fontSize={30}
        icon={
          <Database
            size={30}
            color={authHealthy ? COLORS.emerald : COLORS.sky}
          />
        }
        status={authHealthy ? "ok" : authDimmed ? "dimmed" : "idle"}
        accentColor={COLORS.sky}
      />

      <SimpleNode
        x={SPLIT_3COL.colX.orders}
        y={SPLIT_3COL.topRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Orders"
        fontSize={33}
        icon={
          <ShoppingBag
            size={32}
            color={ordersHealthy ? COLORS.emerald : COLORS.indigo}
          />
        }
        status={ordersHealthy ? "ok" : ordersDimmed ? "dimmed" : "active"}
        accentColor={COLORS.indigo}
      />
      <SimpleNode
        x={SPLIT_3COL.colX.orders}
        y={SPLIT_3COL.bottomRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Orders DB"
        fontSize={30}
        icon={
          <Database
            size={30}
            color={ordersHealthy ? COLORS.emerald : COLORS.indigo}
          />
        }
        status={ordersHealthy ? "ok" : ordersDimmed ? "dimmed" : "idle"}
        accentColor={COLORS.indigo}
      />

      <SimpleNode
        x={SPLIT_3COL.colX.emails}
        y={SPLIT_3COL.topRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Queue"
        fontSize={33}
        icon={
          <Layers
            size={32}
            color={queueFocus ? COLORS.amber : COLORS.violet}
          />
        }
        status={authHealthy ? "dimmed" : "active"}
        accentColor={queueFocus ? COLORS.amber : COLORS.violet}
      />

      <SimpleNode
        x={SPLIT_3COL.colX.emails}
        y={SPLIT_3COL.bottomRowY}
        w={SPLIT_3COL.nodeW}
        h={SPLIT_3COL.nodeH}
        label="Emails"
        fontSize={33}
        icon={
          <Mail
            size={32}
            color={emailsCrashed ? COLORS.coral : COLORS.violet}
          />
        }
        status={emailsCrashed ? "error" : "active"}
        accentColor={COLORS.violet}
      />

      <FocusBorder rect={focusRect} opacity={focusOpacity} />

      <BottomPill
        color={
          containedSummary
            ? COLORS.emerald
            : queueFocus
              ? COLORS.amber
              : COLORS.coral
        }
        bgColor={
          containedSummary
            ? "rgba(16, 185, 129, 0.16)"
            : queueFocus
              ? "rgba(245, 158, 11, 0.14)"
              : "rgba(244, 63, 94, 0.16)"
        }
      >
        {containedSummary && (
          <ShieldCheck size={28} color={COLORS.emerald} />
        )}
        <span
          style={{
            color: containedSummary
              ? "#A7F3D0"
              : queueFocus
                ? "#FDE68A"
                : "#FECDD3",
          }}
        >
          {containedSummary
            ? "Blast Radius Contained"
            : queueFocus
              ? "Events Buffered Safely in Queue"
              : "Failure Trapped Inside Email Boundary"}
        </span>
      </BottomPill>
    </AbsoluteFill>
  );
};
