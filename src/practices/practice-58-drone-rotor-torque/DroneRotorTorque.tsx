import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  COLORS,
  EvolutionHud,
  EvolutionStage3D,
  GustArrow3D,
  MATERIAL_PRESETS,
  SnapPart3D,
  ThrustArrow3D,
  TorqueArc3D,
  getCarbonTexture,
} from "../practice-57-evolution-stage3d";
import { BrushlessMotor3D, Propeller3D } from "./DroneRotorParts";
import type { DroneRotorTorqueProps } from "./types";

const RotorTorqueRig: React.FC = () => {
  const frame = useCurrentFrame();
  const carbonMap = getCarbonTexture();

  // Phase A (0..75): 1 rotor lifts and violently yaws from reaction torque
  const liftY = interpolate(frame, [0, 32, 75, 145], [-0.45, 0.15, 0.28, 0.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const uncontrolledYaw = interpolate(frame, [18, 75, 92], [0, -Math.PI * 2.1, -Math.PI * 2.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Phase C (145..210): twin-rotor bar has no lateral arm -> rolls sideways
  const sidewaysRoll = interpolate(frame, [145, 198], [0, -0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const driftX = interpolate(frame, [145, 198], [0, 0.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Smooth shift of rotor 1 to make room for balanced twin-rotor bar with clean tip clearance
  const rotor1X = interpolate(frame, [62, 82], [0, -1.26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const barScaleX = interpolate(frame, [62, 82], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const redTorqueAlpha = interpolate(frame, [14, 28, 78, 96], [0, 0.96, 0.96, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const yawFixedAlpha = interpolate(frame, [88, 102, 140, 152], [0, 0.95, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rollGustAlpha = interpolate(frame, [146, 160], [0, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <group position={[driftX, liftY, 0]}>
      <group rotation={[0, uncontrolledYaw, sidewaysRoll]}>
        {/* Carbon-aluminum central test beam */}
        <mesh position={[0, -0.1, 0]} scale={[barScaleX, 1, 1]}>
          <boxGeometry args={[2.95, 0.14, 0.42]} />
          <meshPhysicalMaterial
            {...MATERIAL_PRESETS.carbon}
            map={carbonMap ?? undefined}
          />
        </mesh>

        {/* Central machined mast hub */}
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.24, 0.3, 0.32, 24]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.08, 24]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>

        {/* Rotor 1 (CW - blue/sky) */}
        <group position={[rotor1X, -0.02, 0]}>
          <BrushlessMotor3D accent="blue" rpm={14} scale={1.08} />
          <Propeller3D
            position={[0, 0.48, 0]}
            radius={0.96}
            direction={1}
            rpm={14}
            tipColor={COLORS.sky}
            blurOpacity={0.34}
          />
          <ThrustArrow3D
            position={[0, 0.68, 0]}
            height={0.72}
            color={COLORS.sky}
            opacity={0.86}
          />
        </group>

        {/* Rotor 2 (CCW - red/emerald) snaps in on beat 2; ghost appears only once bar opens */}
        <SnapPart3D
          enterFrame={74}
          offset={[0.75, 1.25, 0]}
          targetPosition={[1.26, -0.02, 0]}
          ghost={frame >= 62}
          ghostColor={COLORS.emerald}
          ghostRadius={0.44}
        >
          <BrushlessMotor3D accent="red" rpm={14} scale={1.08} />
          <Propeller3D
            position={[0, 0.48, 0]}
            radius={0.96}
            direction={-1}
            rpm={14}
            tipColor={COLORS.emerald}
            blurOpacity={0.34}
          />
          <ThrustArrow3D
            position={[0, 0.68, 0]}
            height={0.72}
            color={COLORS.emerald}
            opacity={0.86}
          />
        </SnapPart3D>
      </group>

      {/* Red reaction-torque spin ring in Beat 1 */}
      <TorqueArc3D
        position={[0, 0.05, 0]}
        radius={1.42}
        direction={-1}
        color={COLORS.coral}
        opacity={redTorqueAlpha}
        spinSpeed={0.11}
      />

      {/* Emerald cancellation ring in Beat 2 */}
      <TorqueArc3D
        position={[0, 0.05, 0]}
        radius={1.85}
        arcSpan={Math.PI * 0.72}
        direction={1}
        color={COLORS.emerald}
        opacity={yawFixedAlpha}
        spinSpeed={0.04}
      />

      {/* Amber sideways-roll push arrow in Beat 3 */}
      <GustArrow3D
        position={[-2.25, 0.6, 0]}
        rotation={[0, 0, -Math.PI / 2 - 0.25]}
        color={COLORS.amber}
        opacity={rollGustAlpha}
        length={1.2}
      />
    </group>
  );
};

export const DroneRotorTorque: React.FC<DroneRotorTorqueProps> = ({
  title = "Why Two Rotors Fail",
  stageLabel = "Template Kit 02/03",
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const phase = frame < 72 ? 0 : frame < 145 ? 1 : 2;
  const states = [
    { label: "Torque Spins It", tone: "coral" as const, glow: COLORS.coral },
    { label: "Yaw Canceled", tone: "emerald" as const, glow: COLORS.emerald },
    { label: "Sideways Roll", tone: "amber" as const, glow: COLORS.amber },
  ];
  const current = states[phase]!;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <EvolutionStage3D
        ambientGlowColor={current.glow}
        cameraKeyframes={[
          { frame: 0, position: [4.8, 3.8, 7.6], target: [0, 0.1, 0] },
          { frame: 95, position: [1.8, 4.6, 10.6], target: [0, 0.15, 0] },
          { frame: 210, position: [3.2, 4.1, 10.8], target: [0.3, 0.25, 0] },
        ]}
      >
        <RotorTorqueRig />
      </EvolutionStage3D>

      <EvolutionHud
        stageLabel={stageLabel}
        title={title}
        statusLabel={current.label}
        statusTone={current.tone}
        statusKey={phase}
        totalSteps={3}
        activeStep={phase}
        showSafeZone={showSafeZone}
      />
    </AbsoluteFill>
  );
};
