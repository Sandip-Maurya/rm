import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { COLORS, MATERIAL_PRESETS } from "../practice-57-evolution-stage3d";

export interface BrushlessMotor3DProps {
  position?: [number, number, number];
  scale?: number;
  accent?: "blue" | "red";
  rpm?: number;
}

/**
 * Procedural FPV-grade brushless outrunner motor:
 * mounting flange + 4 hex screws + visible copper stator windings +
 * anodized vented bell + titanium shaft collar.
 */
export const BrushlessMotor3D: React.FC<BrushlessMotor3DProps> = ({
  position = [0, 0, 0],
  scale = 1,
  accent = "blue",
  rpm = 0,
}) => {
  const frame = useCurrentFrame();
  const bellSpin = frame * rpm * 0.08;
  const bellMat =
    accent === "red"
      ? MATERIAL_PRESETS.anodizedRed
      : MATERIAL_PRESETS.anodizedBlue;

  const coilAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12),
    [],
  );

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Base CNC aluminum mounting flange */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.31, 0.34, 0.08, 28]} />
        <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
      </mesh>

      {/* 4 mounting bolts around flange */}
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.25, 0.09, Math.sin(a) * 0.25]}
          >
            <cylinderGeometry args={[0.032, 0.032, 0.035, 6]} />
            <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
          </mesh>
        );
      })}

      {/* Internal copper stator coil stack (visible above lower rim) */}
      <group position={[0, 0.19, 0]}>
        <mesh>
          <cylinderGeometry args={[0.245, 0.245, 0.19, 28]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
        </mesh>
        {coilAngles.map((a, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22]}
            rotation={[0, -a, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.048, 0.048, 0.09, 10]} />
            <meshPhysicalMaterial {...MATERIAL_PRESETS.copper} />
          </mesh>
        ))}
      </group>

      {/* Rotating anodized bell housing */}
      <group position={[0, 0.29, 0]} rotation={[0, bellSpin, 0]}>
        {/* Lower magnetic skirt ring */}
        <mesh position={[0, -0.075, 0]}>
          <cylinderGeometry args={[0.305, 0.305, 0.085, 32, 1, true]} />
          <meshPhysicalMaterial
            {...bellMat}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Upper solid collar */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.305, 0.305, 0.1, 32]} />
          <meshPhysicalMaterial {...bellMat} />
        </mesh>
        {/* Top machined chamfer */}
        <mesh position={[0, 0.082, 0]}>
          <cylinderGeometry args={[0.24, 0.305, 0.035, 32]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
        {/* 6 cooling spoke ribs */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh
            key={i}
            position={[0, 0.095, 0]}
            rotation={[0, (i * Math.PI) / 3, 0]}
          >
            <boxGeometry args={[0.5, 0.018, 0.032]} />
            <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
          </mesh>
        ))}
        {/* Threaded prop shaft */}
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.055, 0.06, 0.18, 20]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
      </group>
    </group>
  );
};

export interface Propeller3DProps {
  position?: [number, number, number];
  radius?: number;
  direction?: 1 | -1;
  rpm?: number;
  bladeColor?: string;
  tipColor?: string;
  blurOpacity?: number;
  scale?: number;
}

/**
 * Procedural swept quadcopter propeller with pitched airfoil blades,
 * high-contrast tip stripes, anodized lock nut, and RPM-scaled motion-blur disc.
 */
export const Propeller3D: React.FC<Propeller3DProps> = ({
  position = [0, 0.45, 0],
  radius = 1.15,
  direction = 1,
  rpm = 12,
  bladeColor = "#243247",
  tipColor,
  blurOpacity = 0.24,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const resolvedTip = tipColor ?? (direction === 1 ? COLORS.sky : COLORS.emerald);
  const spinAngle = frame * rpm * 0.085 * direction;

  const { bladeGeo, tipGeo } = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.06, -0.052);
    shape.quadraticCurveTo(radius * 0.35, -0.135, radius * 0.78, -0.1);
    shape.quadraticCurveTo(radius * 0.99, -0.052, radius, 0);
    shape.quadraticCurveTo(radius * 0.98, 0.065, radius * 0.74, 0.098);
    shape.quadraticCurveTo(radius * 0.35, 0.115, 0.06, 0.052);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.007,
      bevelSegments: 2,
      curveSegments: 16,
    });
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, -0.011, 0);

    // Flush tapered tip cap matching the blade silhouette (zero box overhang)
    const tip = new THREE.Shape();
    tip.moveTo(radius * 0.8, -0.094);
    tip.quadraticCurveTo(radius * 0.985, -0.048, radius * 0.995, 0);
    tip.quadraticCurveTo(radius * 0.98, 0.058, radius * 0.8, 0.088);
    tip.closePath();

    const tGeo = new THREE.ExtrudeGeometry(tip, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.004,
      bevelSegments: 1,
      curveSegments: 12,
    });
    tGeo.rotateX(-Math.PI / 2);
    tGeo.translate(0, -0.016, 0);

    return { bladeGeo: geo, tipGeo: tGeo };
  }, [radius]);

  const effectiveBlur = Math.min(0.45, blurOpacity * (rpm / 10));

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Spinning hub + blades */}
      <group rotation={[0, spinAngle, 0]}>
        {[0, 1].map((idx) => (
          <group
            key={idx}
            rotation={[0, idx * Math.PI, 0]}
          >
            <group rotation={[0.18 * direction, 0, 0]}>
              <mesh geometry={bladeGeo}>
                <meshPhysicalMaterial
                  color={bladeColor}
                  metalness={0.32}
                  roughness={0.34}
                  clearcoat={0.5}
                />
              </mesh>
              {/* Flush tapered tip band */}
              <mesh geometry={tipGeo}>
                <meshStandardMaterial
                  color={resolvedTip}
                  emissive={resolvedTip}
                  emissiveIntensity={0.68}
                  roughness={0.26}
                />
              </mesh>
            </group>
          </group>
        ))}

        {/* Center hub + lock nut */}
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.125, 0.145, 0.09, 24]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
        </mesh>
        <mesh position={[0, 0.085, 0]}>
          <cylinderGeometry args={[0.072, 0.09, 0.09, 6]} />
          <meshPhysicalMaterial
            color={resolvedTip}
            metalness={0.82}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Motion-blur translucent rotor disc + outer tip ring */}
      {effectiveBlur > 0.01 && (
        <group position={[0, 0.004, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[radius * 1.02, 48]} />
            <meshBasicMaterial
              color={resolvedTip}
              transparent
              opacity={effectiveBlur * 0.34}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius * 0.94, radius * 1.03, 56]} />
            <meshBasicMaterial
              color={resolvedTip}
              transparent
              opacity={effectiveBlur * 0.92}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};
