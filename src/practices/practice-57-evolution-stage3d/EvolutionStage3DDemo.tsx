import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "./constants";
import { EvolutionHud } from "./EvolutionHud";
import { EvolutionStage3D } from "./EvolutionStage3D";
import { GustArrow3D, ThrustArrow3D, TorqueArc3D, VectorRing3D } from "./ForceVectors3D";
import { MATERIAL_PRESETS, getCarbonTexture } from "./PartMaterials";
import { SnapPart3D } from "./SnapPart3D";
import type { EvolutionStage3DDemoProps } from "./types";

const TestRigShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const carbonMap = getCarbonTexture();

  const torqueOpacity = interpolate(frame, [20, 38, 105, 120], [0, 0.95, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gustOpacity = interpolate(frame, [95, 112, 160, 175], [0, 0.92, 0.92, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const thrustOpacity = interpolate(frame, [45, 62], [0, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gentleSpin = frame * 0.012;

  return (
    <group position={[0, -0.1, 0]} rotation={[0, gentleSpin, 0]}>
      {/* Base anodized pedestal */}
      <mesh position={[0, -0.82, 0]}>
        <cylinderGeometry args={[1.38, 1.56, 0.24, 48]} />
        <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
      </mesh>
      <mesh position={[0, -0.68, 0]}>
        <cylinderGeometry args={[1.18, 1.24, 0.08, 48]} />
        <meshPhysicalMaterial
          {...MATERIAL_PRESETS.carbon}
          map={carbonMap ?? undefined}
        />
      </mesh>

      {/* Core module snapping into pedestal */}
      <SnapPart3D enterFrame={10} offset={[0, 1.6, 0]} ghost ghostColor={COLORS.sky} ghostRadius={0.58}>
        <mesh position={[0, -0.25, 0]}>
          <boxGeometry args={[1.15, 0.72, 1.15]} />
          <meshPhysicalMaterial
            {...MATERIAL_PRESETS.carbon}
            map={carbonMap ?? undefined}
          />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.42, 0.46, 0.16, 36]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <torusGeometry args={[0.32, 0.035, 16, 36]} />
          <meshStandardMaterial
            color={COLORS.sky}
            emissive={COLORS.sky}
            emissiveIntensity={1.25}
          />
        </mesh>
      </SnapPart3D>

      {/* Copper energy collar snapping in second */}
      <SnapPart3D enterFrame={34} offset={[0, 1.35, 0]} ghost ghostColor={COLORS.amber} ghostRadius={0.52}>
        <mesh position={[0, 0.46, 0]}>
          <cylinderGeometry args={[0.52, 0.52, 0.28, 36]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.copper} />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2 + Math.PI / 4;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.56, 0.46, Math.sin(angle) * 0.56]}
            >
              <boxGeometry args={[0.14, 0.2, 0.14]} />
              <meshPhysicalMaterial {...MATERIAL_PRESETS.anodizedBlue} />
            </mesh>
          );
        })}
      </SnapPart3D>

      {/* Top sensor dome snapping in third */}
      <SnapPart3D enterFrame={64} offset={[0, 1.45, 0]} ghost ghostColor={COLORS.emerald} ghostRadius={0.34}>
        <mesh position={[0, 0.86, 0]}>
          <cylinderGeometry args={[0.26, 0.36, 0.32, 32]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
        <mesh position={[0, 1.08, 0]}>
          <sphereGeometry args={[0.2, 24, 16]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.glassLens} />
        </mesh>
      </SnapPart3D>

      {/* Reusable Force Vector Overlays */}
      <VectorRing3D position={[0, -0.62, 0]} radius={1.65} color={COLORS.sky} opacity={0.45} />
      <TorqueArc3D position={[0, 0.1, 0]} radius={1.45} opacity={torqueOpacity} color={COLORS.coral} />
      <ThrustArrow3D position={[0, 1.38, 0]} height={0.82} opacity={thrustOpacity} color={COLORS.emerald} />
      <GustArrow3D position={[-2.18, 0.22, 0]} opacity={gustOpacity} color={COLORS.amber} length={1.25} />
    </group>
  );
};

export const EvolutionStage3DDemo: React.FC<EvolutionStage3DDemoProps> = ({
  title = "3D Evolution Stage",
  stageLabel = "Template Kit 01/03",
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const phase = frame < 60 ? 0 : frame < 118 ? 1 : 2;
  const statusMap = [
    { label: "Torque Vector", tone: "coral" as const, step: 0 },
    { label: "Snap + Thrust", tone: "emerald" as const, step: 1 },
    { label: "Gust + Orbit Rig", tone: "amber" as const, step: 2 },
  ];
  const current = statusMap[phase]!;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <EvolutionStage3D
        ambientGlowColor={
          phase === 0 ? COLORS.coral : phase === 1 ? COLORS.emerald : COLORS.sky
        }
        cameraKeyframes={[
          { frame: 0, position: [5.8, 3.8, 7.2], target: [0, 0.2, 0] },
          { frame: 90, position: [4.2, 3.1, 7.8], target: [0, 0.25, 0] },
          { frame: 180, position: [-3.8, 3.4, 7.8], target: [0, 0.25, 0] },
        ]}
      >
        <TestRigShowcase />
      </EvolutionStage3D>

      <EvolutionHud
        stageLabel={stageLabel}
        title={title}
        statusLabel={current.label}
        statusTone={current.tone}
        statusKey={phase}
        totalSteps={3}
        activeStep={current.step}
        showSafeZone={showSafeZone}
      />
    </AbsoluteFill>
  );
};
