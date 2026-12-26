import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { COLORS } from "./constants";

export interface ThrustArrow3DProps {
  position?: [number, number, number];
  height?: number;
  color?: string;
  opacity?: number;
  pulse?: boolean;
  scale?: number;
}

export const ThrustArrow3D: React.FC<ThrustArrow3DProps> = ({
  position = [0, 0, 0],
  height = 1.15,
  color = COLORS.sky,
  opacity = 0.92,
  pulse = true,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0.01 || scale <= 0.01) {
    return null;
  }

  const liftBob = pulse ? Math.sin(frame * 0.22) * 0.06 : 0;
  const shaftH = height * 0.68;
  const headH = height * 0.34;

  return (
    <group
      position={[position[0], position[1] + liftBob, position[2]]}
      scale={[scale, scale, scale]}
    >
      <mesh position={[0, shaftH / 2, 0]}>
        <cylinderGeometry args={[0.04, 0.055, shaftH, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.15}
          transparent
          opacity={opacity}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, shaftH + headH / 2 - 0.03, 0]}>
        <coneGeometry args={[0.145, headH, 20]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.35}
          transparent
          opacity={opacity}
          roughness={0.2}
        />
      </mesh>
      {/* Soft base halo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.08, 0.19, 28]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={opacity * 0.48}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

export interface TorqueArc3DProps {
  position?: [number, number, number];
  radius?: number;
  tube?: number;
  arcSpan?: number;
  direction?: 1 | -1;
  color?: string;
  opacity?: number;
  spinSpeed?: number;
}

export const TorqueArc3D: React.FC<TorqueArc3DProps> = ({
  position = [0, 0, 0],
  radius = 1.25,
  tube = 0.042,
  arcSpan = Math.PI * 1.45,
  direction = -1,
  color = COLORS.coral,
  opacity = 0.92,
  spinSpeed = 0.06,
}) => {
  const frame = useCurrentFrame();

  const { tubeGeo, tipPos, tipRot } = useMemo(() => {
    const startAngle = 0;
    const endAngle = direction * arcSpan;
    const pts: THREE.Vector3[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const a = startAngle + ((endAngle - startAngle) * i) / steps;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 44, tube, 12, false);

    const endPt = pts[pts.length - 1]!;
    const prevPt = pts[pts.length - 2]!;
    const tangent = new THREE.Vector3().subVectors(endPt, prevPt).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      tangent,
    );
    const euler = new THREE.Euler().setFromQuaternion(quat);

    return {
      tubeGeo: geo,
      tipPos: [endPt.x, endPt.y, endPt.z] as [number, number, number],
      tipRot: [euler.x, euler.y, euler.z] as [number, number, number],
    };
  }, [radius, tube, arcSpan, direction]);

  if (opacity <= 0.01) {
    return null;
  }

  return (
    <group
      position={position}
      rotation={[0, frame * spinSpeed * direction, 0]}
    >
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.25}
          transparent
          opacity={opacity}
          roughness={0.22}
        />
      </mesh>
      <mesh position={tipPos} rotation={tipRot}>
        <coneGeometry args={[tube * 3.1, tube * 7.2, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.4}
          transparent
          opacity={opacity}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

export interface GustArrow3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
  color?: string;
  opacity?: number;
}

export const GustArrow3D: React.FC<GustArrow3DProps> = ({
  position = [-2.2, 0.4, 0],
  rotation = [0, 0, -Math.PI / 2],
  length = 1.45,
  color = COLORS.amber,
  opacity = 0.9,
}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0.01) {
    return null;
  }

  const surge = Math.sin(frame * 0.25) * 0.14;
  return (
    <group position={[position[0] + surge, position[1], position[2]]} rotation={rotation}>
      <mesh position={[0, length * 0.35, 0]}>
        <cylinderGeometry args={[0.048, 0.032, length * 0.72, 14]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          transparent
          opacity={opacity}
        />
      </mesh>
      <mesh position={[0, length * 0.82, 0]}>
        <coneGeometry args={[0.16, length * 0.36, 18]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.45}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
};

export interface VectorRing3DProps {
  position?: [number, number, number];
  radius?: number;
  color?: string;
  opacity?: number;
  thickness?: number;
}

export const VectorRing3D: React.FC<VectorRing3DProps> = ({
  position = [0, 0, 0],
  radius = 0.85,
  color = COLORS.emerald,
  opacity = 0.8,
  thickness = 0.03,
}) => {
  if (opacity <= 0.01) {
    return null;
  }
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - thickness, radius + thickness, 48]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};
