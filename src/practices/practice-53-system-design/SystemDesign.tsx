import React from "react";
import {
  Cpu,
  Database,
  Layers,
  Lock,
  Mail,
  Network,
  ShieldCheck,
  ShoppingBag,
  Users,
  XCircle,
} from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FocusBorder } from "./components/FocusBorder";
import { SimpleBoundary } from "./components/SimpleBoundary";
import { SimpleEdge } from "./components/SimpleEdge";
import { SimpleNode } from "./components/SimpleNode";
import {
  BEATS,
  COLORS,
  PHASE_A,
  PHASE_B,
  SAFE_ZONE,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./constants";
import type { FocusRect, SystemDesignProps } from "./types";

const lerpRect = (a: FocusRect, b: FocusRect, t: number): FocusRect => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  w: a.w + (b.w - a.w) * t,
  h: a.h + (b.h - a.h) * t,
  color: t < 0.5 ? a.color : b.color,
});

const FOCUS_RECTS = {
  emailsChip: {
    x: 610,
    y: 726,
    w: 214,
    h: 88,
    color: COLORS.coral,
  },
  sharedBoundary: {
    x: PHASE_A.boundary.x - 14,
    y: PHASE_A.boundary.y - 14,
    w: PHASE_A.boundary.w + 28,
    h: PHASE_A.boundary.h + 28,
    color: COLORS.coral,
  },
  authBoundary: {
    x: PHASE_B.colX.auth - PHASE_B.boundaryW / 2 - 10,
    y: PHASE_B.boundaryY - 12,
    w: PHASE_B.boundaryW + 20,
    h: PHASE_B.boundaryH + 40,
    color: COLORS.sky,
  },
  ordersBoundary: {
    x: PHASE_B.colX.orders - PHASE_B.boundaryW / 2 - 10,
    y: PHASE_B.boundaryY - 12,
    w: PHASE_B.boundaryW + 20,
    h: PHASE_B.boundaryH + 40,
    color: COLORS.indigo,
  },
  emailsBoundary: {
    x: PHASE_B.colX.emails - PHASE_B.boundaryW / 2 - 10,
    y: PHASE_B.boundaryY - 12,
    w: PHASE_B.boundaryW + 20,
    h: PHASE_B.boundaryH + 40,
    color: COLORS.violet,
  },
  emailsBoundaryError: {
    x: PHASE_B.colX.emails - PHASE_B.boundaryW / 2 - 10,
    y: PHASE_B.boundaryY - 12,
    w: PHASE_B.boundaryW + 20,
    h: PHASE_B.boundaryH + 40,
    color: COLORS.coral,
  },
  coreHealthyCluster: {
    x: PHASE_B.colX.auth - PHASE_B.boundaryW / 2 - 10,
    y: PHASE_B.boundaryY - 12,
    w: PHASE_B.boundaryW * 2 + 28 + 20,
    h: PHASE_B.boundaryH + 40,
    color: COLORS.emerald,
  },
} as const satisfies Record<string, FocusRect>;

interface BeatHeaderMeta {
  badge: string;
  headline: string;
  color: string;
  start: number;
  end: number;
}

const BEAT_HEADERS: BeatHeaderMeta[] = [
  {
    badge: "01 • THE GOD TRAP",
    headline: "One App Does Everything",
    color: COLORS.amber,
    start: BEATS.godTrap.start,
    end: BEATS.dominoCrash.start,
  },
  {
    badge: "02 • BLAST RADIUS",
    headline: "1 Bug = Total Outage",
    color: COLORS.coral,
    start: BEATS.dominoCrash.start,
    end: BEATS.splitBoundaries.start,
  },
  {
    badge: "03 • DECOUPLE",
    headline: "Split Into Boundaries",
    color: COLORS.sky,
    start: BEATS.splitBoundaries.start,
    end: BEATS.crashContained.start,
  },
  {
    badge: "04 • ISOLATION",
    headline: "1 Failure. Zero Domino.",
    color: COLORS.emerald,
    start: BEATS.crashContained.start,
    end: BEATS.crashContained.end + 1,
  },
];

export const SystemDesign: React.FC<SystemDesignProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeBeat =
    BEAT_HEADERS.find((b) => frame >= b.start && frame < b.end) ??
    BEAT_HEADERS[0]!;

  const headerSpring = spring({
    frame: Math.max(0, frame - activeBeat.start),
    fps,
    config: { damping: 16, mass: 0.55, stiffness: 140 },
  });

  // Phase A state (0..224)
  const showPhaseA = frame < 226;
  const phaseAOpacity =
    frame < 205
      ? 1
      : interpolate(frame, [205, 224], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const emailsBug = frame >= 108;
  const fullDomino = frame >= 134;
  const usersBlocked = frame >= 140;

  // Phase B state (210..480)
  const showPhaseB = frame >= 210;
  const authDimmed = frame >= 276 && frame < 405;
  const ordersDimmed = frame >= 320 && frame < 405;
  const emailsDimmed = frame >= 405;
  const emailsCrashedB = frame >= 365;
  const coreHealthy = frame >= 405;

  // Compute FocusBorder rect + opacity across all beats
  let focusRect: FocusRect | null = null;
  let focusOpacity = 0;

  if (frame >= 105 && frame < 134) {
    focusRect = FOCUS_RECTS.emailsChip;
    focusOpacity = interpolate(frame, [105, 114], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 134 && frame < 206) {
    const t = interpolate(frame, [134, 152], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(FOCUS_RECTS.emailsChip, FOCUS_RECTS.sharedBoundary, t);
    focusOpacity = 1;
  } else if (frame >= 206 && frame < 224) {
    focusRect = FOCUS_RECTS.sharedBoundary;
    focusOpacity = interpolate(frame, [206, 220], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 230 && frame < 276) {
    focusRect = FOCUS_RECTS.authBoundary;
    focusOpacity = interpolate(frame, [230, 240], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame >= 276 && frame < 320) {
    const t = interpolate(frame, [276, 294], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(
      FOCUS_RECTS.authBoundary,
      FOCUS_RECTS.ordersBoundary,
      t
    );
    focusOpacity = 1;
  } else if (frame >= 320 && frame < 365) {
    const t = interpolate(frame, [320, 338], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(
      FOCUS_RECTS.ordersBoundary,
      FOCUS_RECTS.emailsBoundary,
      t
    );
    focusOpacity = 1;
  } else if (frame >= 365 && frame < 405) {
    focusRect = FOCUS_RECTS.emailsBoundaryError;
    focusOpacity = 1;
  } else if (frame >= 405) {
    const t = interpolate(frame, [405, 425], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    focusRect = lerpRect(
      FOCUS_RECTS.emailsBoundaryError,
      FOCUS_RECTS.coreHealthyCluster,
      t
    );
    focusOpacity = 1;
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily:
          'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        overflow: "hidden",
      }}
    >
      {/* Subtle Blueprint Dot Grid + Soft Radial Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${COLORS.gridDot} 1.6px, transparent 1.6px)`,
          backgroundSize: "34px 34px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 42%, ${activeBeat.color}16 0%, transparent 62%)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Minimal Top Beat Title (Safe-zone centered) */}
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE.top + 8,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [12, 0])}px)`,
          zIndex: 6,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "6px 18px",
            borderRadius: 999,
            backgroundColor: `${activeBeat.color}1C`,
            border: `2px solid ${activeBeat.color}88`,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: activeBeat.color,
          }}
        >
          {activeBeat.badge}
        </div>

        <div
          style={{
            fontSize: 60,
            fontWeight: 900,
            color: COLORS.text,
            letterSpacing: "-0.025em",
            textAlign: "center",
            lineHeight: 1.08,
          }}
        >
          {activeBeat.headline}
        </div>
      </div>

      {/* PHASE A: GOD ARCHITECTURE (Beats 1 & 2) */}
      {showPhaseA && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: phaseAOpacity,
            zIndex: 2,
          }}
        >
          <svg
            width={VIDEO_WIDTH}
            height={VIDEO_HEIGHT}
            viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
          >
            {/* Users -> God App */}
            <SimpleEdge
              x1={PHASE_A.users.x}
              y1={PHASE_A.users.y + PHASE_A.users.h / 2}
              x2={PHASE_A.godApp.x}
              y2={PHASE_A.godApp.y - PHASE_A.godApp.h / 2 - 4}
              appearFrame={12}
              kind={usersBlocked ? "blocked" : "sync"}
              color={COLORS.sky}
            />

            {/* God App -> God DB */}
            <SimpleEdge
              x1={PHASE_A.godApp.x}
              y1={PHASE_A.godApp.y + PHASE_A.godApp.h / 2}
              x2={PHASE_A.godDb.x}
              y2={PHASE_A.godDb.y - PHASE_A.godDb.h / 2 - 4}
              appearFrame={24}
              kind={fullDomino ? "blocked" : "sync"}
              color={COLORS.amber}
            />
          </svg>

          {/* Shared Fate Boundary */}
          <SimpleBoundary
            x={PHASE_A.boundary.x}
            y={PHASE_A.boundary.y}
            w={PHASE_A.boundary.w}
            h={PHASE_A.boundary.h}
            label="SHARED FATE"
            color={fullDomino ? COLORS.coral : COLORS.amber}
            appearFrame={32}
          />

          {/* Users Node */}
          <SimpleNode
            x={PHASE_A.users.x}
            y={PHASE_A.users.y}
            w={PHASE_A.users.w}
            h={PHASE_A.users.h}
            label="Users"
            icon={<Users size={34} color={usersBlocked ? COLORS.coral : COLORS.sky} />}
            appearFrame={4}
            status={usersBlocked ? "error" : "active"}
            accentColor={COLORS.sky}
          />

          {/* God App Node with 3 crammed feature chips */}
          <SimpleNode
            x={PHASE_A.godApp.x}
            y={PHASE_A.godApp.y}
            w={PHASE_A.godApp.w}
            h={PHASE_A.godApp.h}
            label="God App"
            icon={<Cpu size={38} color={fullDomino ? COLORS.coral : COLORS.amber} />}
            appearFrame={14}
            status={fullDomino ? "error" : "active"}
            accentColor={COLORS.amber}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: 16,
                marginTop: 12,
              }}
            >
              {/* Auth Chip */}
              <div
                style={{
                  flex: 1,
                  height: 74,
                  borderRadius: 16,
                  backgroundColor: fullDomino
                    ? "rgba(244, 63, 94, 0.22)"
                    : "rgba(56, 189, 248, 0.12)",
                  border: `2px solid ${fullDomino ? COLORS.coral : "rgba(56, 189, 248, 0.45)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                {fullDomino ? (
                  <XCircle size={26} color={COLORS.coral} />
                ) : (
                  <Lock size={26} color={COLORS.sky} />
                )}
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: fullDomino ? "#FECDD3" : COLORS.text,
                  }}
                >
                  Auth
                </span>
              </div>

              {/* Orders Chip */}
              <div
                style={{
                  flex: 1,
                  height: 74,
                  borderRadius: 16,
                  backgroundColor: fullDomino
                    ? "rgba(244, 63, 94, 0.22)"
                    : "rgba(129, 140, 248, 0.12)",
                  border: `2px solid ${fullDomino ? COLORS.coral : "rgba(129, 140, 248, 0.45)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                {fullDomino ? (
                  <XCircle size={26} color={COLORS.coral} />
                ) : (
                  <ShoppingBag size={26} color={COLORS.indigo} />
                )}
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: fullDomino ? "#FECDD3" : COLORS.text,
                  }}
                >
                  Orders
                </span>
              </div>

              {/* Emails Chip */}
              <div
                style={{
                  flex: 1,
                  height: 74,
                  borderRadius: 16,
                  backgroundColor: emailsBug
                    ? "rgba(244, 63, 94, 0.28)"
                    : "rgba(168, 85, 247, 0.14)",
                  border: `2px solid ${emailsBug ? COLORS.coral : "rgba(168, 85, 247, 0.45)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                {emailsBug ? (
                  <XCircle size={26} color={COLORS.coral} />
                ) : (
                  <Mail size={26} color={COLORS.violet} />
                )}
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: emailsBug ? "#FECDD3" : COLORS.text,
                  }}
                >
                  Emails
                </span>
              </div>
            </div>
          </SimpleNode>

          {/* God DB Node */}
          <SimpleNode
            x={PHASE_A.godDb.x}
            y={PHASE_A.godDb.y}
            w={PHASE_A.godDb.w}
            h={PHASE_A.godDb.h}
            label="God DB"
            icon={<Database size={34} color={fullDomino ? COLORS.coral : COLORS.amber} />}
            appearFrame={22}
            status={fullDomino ? "error" : "idle"}
            accentColor={COLORS.amber}
          />
        </div>
      )}

      {/* PHASE B: SPLIT INTO ISOLATED BOUNDARIES (Beats 3 & 4) */}
      {showPhaseB && (
        <div style={{ position: "absolute", inset: 0, zIndex: 2 }}>
          <svg
            width={VIDEO_WIDTH}
            height={VIDEO_HEIGHT}
            viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
            style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }}
          >
            {/* Users -> API Gateway */}
            <SimpleEdge
              x1={PHASE_B.users.x}
              y1={PHASE_B.users.y + PHASE_B.users.h / 2}
              x2={PHASE_B.gateway.x}
              y2={PHASE_B.gateway.y - PHASE_B.gateway.h / 2 - 4}
              appearFrame={216}
              kind="sync"
              color={coreHealthy ? COLORS.emerald : COLORS.sky}
            />

            {/* Gateway -> Auth (Sync) */}
            <SimpleEdge
              x1={PHASE_B.gateway.x - 100}
              y1={PHASE_B.gateway.y + PHASE_B.gateway.h / 2}
              x2={PHASE_B.colX.auth}
              y2={PHASE_B.topRowY - PHASE_B.nodeH / 2 - 4}
              midY={640}
              appearFrame={232}
              kind="sync"
              color={coreHealthy ? COLORS.emerald : COLORS.sky}
              dimmed={authDimmed}
            />

            {/* Auth -> Auth DB (Sync) */}
            <SimpleEdge
              x1={PHASE_B.colX.auth}
              y1={PHASE_B.topRowY + PHASE_B.nodeH / 2}
              x2={PHASE_B.colX.auth}
              y2={PHASE_B.bottomRowY - PHASE_B.nodeH / 2 - 4}
              appearFrame={240}
              kind="sync"
              color={coreHealthy ? COLORS.emerald : COLORS.sky}
              dimmed={authDimmed}
            />

            {/* Gateway -> Orders (Sync) */}
            <SimpleEdge
              x1={PHASE_B.gateway.x}
              y1={PHASE_B.gateway.y + PHASE_B.gateway.h / 2}
              x2={PHASE_B.colX.orders}
              y2={PHASE_B.topRowY - PHASE_B.nodeH / 2 - 4}
              appearFrame={278}
              kind="sync"
              color={coreHealthy ? COLORS.emerald : COLORS.indigo}
              dimmed={ordersDimmed}
            />

            {/* Orders -> Orders DB (Sync) */}
            <SimpleEdge
              x1={PHASE_B.colX.orders}
              y1={PHASE_B.topRowY + PHASE_B.nodeH / 2}
              x2={PHASE_B.colX.orders}
              y2={PHASE_B.bottomRowY - PHASE_B.nodeH / 2 - 4}
              appearFrame={286}
              kind="sync"
              color={coreHealthy ? COLORS.emerald : COLORS.indigo}
              dimmed={ordersDimmed}
            />

            {/* Gateway -> Queue (Async Dashed) */}
            <SimpleEdge
              x1={PHASE_B.gateway.x + 100}
              y1={PHASE_B.gateway.y + PHASE_B.gateway.h / 2}
              x2={PHASE_B.colX.emails}
              y2={PHASE_B.topRowY - PHASE_B.nodeH / 2 - 4}
              midY={640}
              appearFrame={322}
              kind="async"
              color={COLORS.violet}
              dimmed={emailsDimmed}
            />

            {/* Queue -> Emails Worker (Async -> Blocked on crash) */}
            <SimpleEdge
              x1={PHASE_B.colX.emails}
              y1={PHASE_B.topRowY + PHASE_B.nodeH / 2}
              x2={PHASE_B.colX.emails}
              y2={PHASE_B.bottomRowY - PHASE_B.nodeH / 2 - 4}
              appearFrame={330}
              kind={emailsCrashedB ? "blocked" : "async"}
              color={COLORS.violet}
              dimmed={false}
            />
          </svg>

          {/* 3 Isolated Boundaries */}
          <SimpleBoundary
            x={PHASE_B.colX.auth - PHASE_B.boundaryW / 2}
            y={PHASE_B.boundaryY}
            w={PHASE_B.boundaryW}
            h={PHASE_B.boundaryH}
            label="AUTH"
            color={coreHealthy ? COLORS.emerald : COLORS.sky}
            appearFrame={230}
            dimmed={authDimmed}
            labelPosition="bottom-center"
          />

          <SimpleBoundary
            x={PHASE_B.colX.orders - PHASE_B.boundaryW / 2}
            y={PHASE_B.boundaryY}
            w={PHASE_B.boundaryW}
            h={PHASE_B.boundaryH}
            label="ORDERS"
            color={coreHealthy ? COLORS.emerald : COLORS.indigo}
            appearFrame={276}
            dimmed={ordersDimmed}
            labelPosition="bottom-center"
          />

          <SimpleBoundary
            x={PHASE_B.colX.emails - PHASE_B.boundaryW / 2}
            y={PHASE_B.boundaryY}
            w={PHASE_B.boundaryW}
            h={PHASE_B.boundaryH}
            label="ASYNC EMAILS"
            color={emailsCrashedB ? COLORS.coral : COLORS.violet}
            appearFrame={320}
            dimmed={false}
            labelPosition="bottom-center"
          />

          {/* Top Entry Nodes */}
          <SimpleNode
            x={PHASE_B.users.x}
            y={PHASE_B.users.y}
            w={PHASE_B.users.w}
            h={PHASE_B.users.h}
            label="Users"
            icon={<Users size={32} color={coreHealthy ? COLORS.emerald : COLORS.sky} />}
            appearFrame={210}
            status={coreHealthy ? "ok" : "active"}
            accentColor={COLORS.sky}
          />

          <SimpleNode
            x={PHASE_B.gateway.x}
            y={PHASE_B.gateway.y}
            w={PHASE_B.gateway.w}
            h={PHASE_B.gateway.h}
            label="API Gateway"
            icon={<Network size={32} color={coreHealthy ? COLORS.emerald : COLORS.sky} />}
            appearFrame={214}
            status={coreHealthy ? "ok" : "active"}
            accentColor={COLORS.sky}
          />

          {/* Col 1: Auth + Auth DB */}
          <SimpleNode
            x={PHASE_B.colX.auth}
            y={PHASE_B.topRowY}
            w={PHASE_B.nodeW}
            h={PHASE_B.nodeH}
            label="Auth"
            icon={<Lock size={30} color={coreHealthy ? COLORS.emerald : COLORS.sky} />}
            appearFrame={234}
            status={coreHealthy ? "ok" : authDimmed ? "dimmed" : "active"}
            accentColor={COLORS.sky}
          />
          <SimpleNode
            x={PHASE_B.colX.auth}
            y={PHASE_B.bottomRowY}
            w={PHASE_B.nodeW}
            h={PHASE_B.nodeH}
            label="Auth DB"
            icon={<Database size={30} color={coreHealthy ? COLORS.emerald : COLORS.sky} />}
            appearFrame={242}
            status={coreHealthy ? "ok" : authDimmed ? "dimmed" : "idle"}
            accentColor={COLORS.sky}
          />

          {/* Col 2: Orders + Orders DB */}
          <SimpleNode
            x={PHASE_B.colX.orders}
            y={PHASE_B.topRowY}
            w={PHASE_B.nodeW}
            h={PHASE_B.nodeH}
            label="Orders"
            icon={<ShoppingBag size={30} color={coreHealthy ? COLORS.emerald : COLORS.indigo} />}
            appearFrame={280}
            status={coreHealthy ? "ok" : ordersDimmed ? "dimmed" : "active"}
            accentColor={COLORS.indigo}
          />
          <SimpleNode
            x={PHASE_B.colX.orders}
            y={PHASE_B.bottomRowY}
            w={PHASE_B.nodeW}
            h={PHASE_B.nodeH}
            label="Orders DB"
            icon={<Database size={30} color={coreHealthy ? COLORS.emerald : COLORS.indigo} />}
            appearFrame={288}
            status={coreHealthy ? "ok" : ordersDimmed ? "dimmed" : "idle"}
            accentColor={COLORS.indigo}
          />

          {/* Col 3: Queue + Emails Worker */}
          <SimpleNode
            x={PHASE_B.colX.emails}
            y={PHASE_B.topRowY}
            w={PHASE_B.nodeW}
            h={PHASE_B.nodeH}
            label="Queue"
            icon={<Layers size={30} color={COLORS.violet} />}
            appearFrame={324}
            status={emailsDimmed ? "dimmed" : "active"}
            accentColor={COLORS.violet}
          />
          <SimpleNode
            x={PHASE_B.colX.emails}
            y={PHASE_B.bottomRowY}
            w={PHASE_B.nodeW}
            h={PHASE_B.nodeH}
            label="Emails"
            icon={<Mail size={30} color={emailsCrashedB ? COLORS.coral : COLORS.violet} />}
            appearFrame={332}
            status={emailsCrashedB ? "error" : "active"}
            accentColor={COLORS.violet}
          />
        </div>
      )}

      {/* Marching-Ants Moving Dotted Focus Border */}
      <FocusBorder rect={focusRect} opacity={focusOpacity} />

      {/* Ultra-Clean Bottom Anchor Pill (No Clutter) */}
      <div
        style={{
          position: "absolute",
          top: 1270,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.contentWidth,
          display: "flex",
          justifyContent: "center",
          zIndex: 6,
          pointerEvents: "none",
        }}
      >
        {frame < BEATS.splitBoundaries.start ? (
          <div
            style={{
              padding: "12px 26px",
              borderRadius: 999,
              backgroundColor: fullDomino
                ? "rgba(244, 63, 94, 0.16)"
                : "rgba(245, 158, 11, 0.14)",
              border: `2px solid ${fullDomino ? COLORS.coral : COLORS.amber}88`,
              fontSize: 26,
              fontWeight: 700,
              color: fullDomino ? "#FECDD3" : "#FDE68A",
            }}
          >
            {fullDomino
              ? "100% Blast Radius — Everything Fails Together"
              : "1 Shared App • 1 Shared Database"}
          </div>
        ) : frame >= 405 ? (
          <div
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              backgroundColor: "rgba(16, 185, 129, 0.16)",
              border: `2px solid ${COLORS.emerald}99`,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              fontSize: 27,
              fontWeight: 800,
              color: "#A7F3D0",
            }}
          >
            <ShieldCheck size={28} color={COLORS.emerald} />
            Blast Radius Contained
          </div>
        ) : (
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.86)",
              border: `1.5px solid ${COLORS.border}`,
              display: "inline-flex",
              alignItems: "center",
              gap: 28,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.textMuted,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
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
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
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
          </div>
        )}
      </div>

      {/* Optional Safe Zone Debug Guide */}
      {showSafeZone && (
        <div
          style={{
            position: "absolute",
            top: SAFE_ZONE.top,
            bottom: SAFE_ZONE.bottom,
            left: SAFE_ZONE.left,
            right: SAFE_ZONE.right,
            border: "2px dashed rgba(56, 189, 248, 0.5)",
            pointerEvents: "none",
            zIndex: 20,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
