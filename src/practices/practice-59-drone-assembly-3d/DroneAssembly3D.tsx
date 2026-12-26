import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  COLORS,
  EvolutionHud,
  EvolutionStage3D,
  SnapPart3D,
  ThrustArrow3D,
} from "../practice-57-evolution-stage3d";
import { BrushlessMotor3D, Propeller3D } from "../practice-58-drone-rotor-torque";
import { MOTOR_MOUNTS } from "./constants";
import {
  CarbonXFrame3D,
  FlightController3D,
  GpsAndGimbal3D,
  PowerStack3D,
} from "./DroneHardware";
import type { DroneAssembly3DProps } from "./types";

const CompleteDroneBuild: React.FC = () => {
  const frame = useCurrentFrame();

  // Gentle RPM spool-up once full build locks in
  const propRpm = interpolate(frame, [205, 245], [0, 15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const hoverLift = interpolate(frame, [220, 265], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const hoverBob = frame >= 220 ? Math.sin((frame - 220) * 0.14) * 0.055 : 0;
  const thrustAlpha = interpolate(frame, [218, 238], [0, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtlePitch = interpolate(frame, [238, 270], [0, -0.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const turntableY = frame * 0.0085;

  return (
    <group
      position={[0, 0.05 + hoverLift + hoverBob, 0]}
      rotation={[subtlePitch, turntableY + 0.35, 0]}
    >
      {/* Step 1: Carbon X-Frame */}
      <SnapPart3D
        enterFrame={4}
        offset={[0, 1.35, 0]}
        ghost
        ghostColor={COLORS.sky}
        ghostRadius={0.85}
      >
        <CarbonXFrame3D />
      </SnapPart3D>

      {/* Step 2: 4 Alternating CW / CCW Brushless Motors + Props */}
      {MOTOR_MOUNTS.map((mount, idx) => (
        <SnapPart3D
          key={mount.id}
          enterFrame={42 + idx * 8}
          offset={[0, 1.25, 0]}
          targetPosition={mount.position}
          ghost
          ghostColor={mount.direction === 1 ? COLORS.sky : COLORS.emerald}
          ghostRadius={0.38}
        >
          <BrushlessMotor3D accent={mount.accent} rpm={propRpm} scale={0.94} />
          <Propeller3D
            position={[0, 0.42, 0]}
            radius={0.9}
            direction={mount.direction}
            rpm={propRpm}
            tipColor={mount.direction === 1 ? COLORS.sky : COLORS.emerald}
            blurOpacity={0.34}
          />
          <ThrustArrow3D
            position={[0, 0.58, 0]}
            height={0.58}
            color={mount.direction === 1 ? COLORS.sky : COLORS.emerald}
            opacity={thrustAlpha}
          />
        </SnapPart3D>
      ))}

      {/* Step 3: 4-in-1 ESC + LiPo Battery Stack */}
      <SnapPart3D
        enterFrame={96}
        offset={[0, -1.45, 0]}
        ghost
        ghostColor={COLORS.amber}
        ghostRadius={0.5}
      >
        <PowerStack3D powerActive={frame >= 112} />
      </SnapPart3D>

      {/* Step 4: Flight Controller + Gyro Brain */}
      <SnapPart3D
        enterFrame={140}
        offset={[0, 1.3, 0]}
        ghost
        ghostColor={COLORS.emerald}
        ghostRadius={0.38}
      >
        <FlightController3D stabilized={frame >= 158} />
      </SnapPart3D>

      {/* Step 5: GPS Mast + Stabilized Camera Gimbal */}
      <SnapPart3D
        enterFrame={182}
        offset={[0, 1.15, -0.8]}
        ghost
        ghostColor={COLORS.sky}
        ghostRadius={0.35}
      >
        <GpsAndGimbal3D />
      </SnapPart3D>
    </group>
  );
};

export const DroneAssembly3D: React.FC<DroneAssembly3DProps> = ({
  title = "Quadcopter Build-Up",
  stageLabel = "Template Kit 03/03",
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const phase =
    frame < 42
      ? 0
      : frame < 96
        ? 1
        : frame < 140
          ? 2
          : frame < 182
            ? 3
            : frame < 220
              ? 4
              : 5;

  const states = [
    { label: "Carbon X-Frame", tone: "sky" as const, glow: COLORS.sky },
    { label: "4 Alternating Rotors", tone: "emerald" as const, glow: COLORS.sky },
    { label: "LiPo + 4-in-1 ESC", tone: "amber" as const, glow: COLORS.amber },
    { label: "Gyro Flight Brain", tone: "emerald" as const, glow: COLORS.emerald },
    { label: "GPS + Gimbal Cam", tone: "sky" as const, glow: COLORS.sky },
    { label: "Hover Ready", tone: "emerald" as const, glow: COLORS.emerald },
  ];
  const current = states[phase]!;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <EvolutionStage3D
        ambientGlowColor={current.glow}
        floorY={-1.25}
        cameraKeyframes={[
          { frame: 0, position: [6.8, 5.2, 8.6], target: [0, 0.08, 0] },
          { frame: 105, position: [6.2, 3.6, 8.8], target: [0, 0.0, 0] },
          { frame: 175, position: [5.6, 4.9, 8.4], target: [0, 0.16, 0] },
          { frame: 270, position: [-5.2, 4.5, 9.2], target: [0, 0.48, 0] },
        ]}
      >
        <CompleteDroneBuild />
      </EvolutionStage3D>

      <EvolutionHud
        stageLabel={stageLabel}
        title={title}
        statusLabel={current.label}
        statusTone={current.tone}
        statusKey={phase}
        totalSteps={6}
        activeStep={phase}
        showSafeZone={showSafeZone}
      />
    </AbsoluteFill>
  );
};
