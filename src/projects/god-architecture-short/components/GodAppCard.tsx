import React from "react";
import { Cpu, Lock, Mail, ShoppingBag, XCircle } from "lucide-react";
import { COLORS, MONOLITH } from "../constants";
import { SimpleNode } from "./SimpleNode";

interface GodAppCardProps {
  appearFrame?: number;
  authFailed?: boolean;
  ordersFailed?: boolean;
  emailsFailed?: boolean;
  appFailed?: boolean;
}

export const GodAppCard: React.FC<GodAppCardProps> = ({
  appearFrame = 0,
  authFailed = false,
  ordersFailed = false,
  emailsFailed = false,
  appFailed = false,
}) => {
  const chips = [
    {
      key: "auth",
      label: "Auth",
      failed: authFailed,
      color: COLORS.sky,
      bg: "rgba(56, 189, 248, 0.12)",
      border: "rgba(56, 189, 248, 0.45)",
      icon: <Lock size={30} color={COLORS.sky} />,
    },
    {
      key: "orders",
      label: "Orders",
      failed: ordersFailed,
      color: COLORS.indigo,
      bg: "rgba(129, 140, 248, 0.12)",
      border: "rgba(129, 140, 248, 0.45)",
      icon: <ShoppingBag size={30} color={COLORS.indigo} />,
    },
    {
      key: "emails",
      label: "Emails",
      failed: emailsFailed,
      color: COLORS.violet,
      bg: "rgba(168, 85, 247, 0.14)",
      border: "rgba(168, 85, 247, 0.45)",
      icon: <Mail size={30} color={COLORS.violet} />,
    },
  ] as const;

  return (
    <SimpleNode
      x={MONOLITH.godApp.x}
      y={MONOLITH.godApp.y}
      w={MONOLITH.godApp.w}
      h={MONOLITH.godApp.h}
      label="God App"
      fontSize={42}
      icon={
        <Cpu size={44} color={appFailed ? COLORS.coral : COLORS.amber} />
      }
      appearFrame={appearFrame}
      status={appFailed ? "error" : "active"}
      accentColor={COLORS.amber}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          gap: 16,
          marginTop: 14,
        }}
      >
        {chips.map((chip) => (
          <div
            key={chip.key}
            style={{
              flex: 1,
              height: 86,
              borderRadius: 18,
              backgroundColor: chip.failed
                ? "rgba(244, 63, 94, 0.25)"
                : chip.bg,
              border: `2px solid ${chip.failed ? COLORS.coral : chip.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {chip.failed ? (
              <XCircle size={30} color={COLORS.coral} />
            ) : (
              chip.icon
            )}
            <span
              style={{
                fontSize: 31,
                fontWeight: 600,
                color: chip.failed ? "#FECDD3" : COLORS.text,
              }}
            >
              {chip.label}
            </span>
          </div>
        ))}
      </div>
    </SimpleNode>
  );
};
