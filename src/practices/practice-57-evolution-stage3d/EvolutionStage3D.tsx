import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { COLORS } from "./constants";
import type { CameraKeyframe } from "./types";

export interface EvolutionStage3DProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
  cameraKeyframes?: CameraKeyframe[];
  fov?: number;
  floorY?: number;
  showFloorGrid?: boolean;
  ambientGlowColor?: string;
}

const CameraRig: React.FC<{
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  cameraKeyframes?: CameraKeyframe[];
}> = ({ cameraPosition, cameraTarget, cameraKeyframes }) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  const resolved = useMemo(() => {
    if (!cameraKeyframes || cameraKeyframes.length === 0) {
      return { pos: cameraPosition, target: cameraTarget };
    }
    if (cameraKeyframes.length === 1) {
      const only = cameraKeyframes[0]!;
      return { pos: only.position, target: only.target };
    }

    const sorted = [...cameraKeyframes].sort((a, b) => a.frame - b.frame);
    const first = sorted[0]!;
    const last = sorted[sorted.length - 1]!;
    if (frame <= first.frame) {
      return { pos: first.position, target: first.target };
    }
    if (frame >= last.frame) {
      return { pos: last.position, target: last.target };
    }

    let prev = first;
    let next = last;
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i]!;
      const b = sorted[i + 1]!;
      if (frame >= a.frame && frame <= b.frame) {
        prev = a;
        next = b;
        break;
      }
    }

    const t = interpolate(frame, [prev.frame, next.frame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });

    const lerp = (a: number, b: number) => a + (b - a) * t;
    return {
      pos: [
        lerp(prev.position[0], next.position[0]),
        lerp(prev.position[1], next.position[1]),
        lerp(prev.position[2], next.position[2]),
      ] as [number, number, number],
      target: [
        lerp(prev.target[0], next.target[0]),
        lerp(prev.target[1], next.target[1]),
        lerp(prev.target[2], next.target[2]),
      ] as [number, number, number],
    };
  }, [cameraKeyframes, cameraPosition, cameraTarget, frame]);

  useLayoutEffect(() => {
    camera.position.set(resolved.pos[0], resolved.pos[1], resolved.pos[2]);
    camera.lookAt(resolved.target[0], resolved.target[1], resolved.target[2]);
    camera.updateMatrixWorld();
  }, [camera, resolved]);

  return null;
};

const StudioFloor: React.FC<{ floorY: number; glowColor: string }> = ({
  floorY,
  glowColor,
}) => {
  const frame = useCurrentFrame();
  const pulse = 0.24 + Math.sin(frame * 0.05) * 0.05;

  return (
    <group position={[0, floorY, 0]}>
      {/* Deep studio floor plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial
          color="#0A1120"
          metalness={0.35}
          roughness={0.72}
        />
      </mesh>

      {/* Precision CAD floor grid */}
      <gridHelper
        args={[20, 20, COLORS.gridMajor, COLORS.gridLine]}
        position={[0, 0.002, 0]}
      />

      {/* Concentric engineering target rings */}
      {[1.6, 2.75, 4.1].map((radius, idx) => (
        <mesh
          key={radius}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.008, 0]}
        >
          <ringGeometry args={[radius - 0.018, radius + 0.018, 72]} />
          <meshBasicMaterial
            color={glowColor}
            transparent
            opacity={idx === 0 ? pulse : idx === 1 ? pulse * 0.55 : pulse * 0.28}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
};

const StudioDustMotes: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const positions = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < 28; i++) {
      const angle = i * 2.39996;
      const radius = 3.2 + (i % 5) * 0.85;
      const y = -0.6 + ((i * 1.37) % 5.2);
      arr.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius]);
    }
    return arr;
  }, []);

  return (
    <group rotation={[0, frame * 0.0025, 0]}>
      {positions.map((pos, idx) => {
        const bob = Math.sin(frame * 0.03 + idx * 0.9) * 0.16;
        return (
          <mesh key={idx} position={[pos[0], pos[1] + bob, pos[2]]}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.032 : 0.02, 8, 8]} />
            <meshBasicMaterial
              color={idx % 3 === 0 ? color : "#94A3B8"}
              transparent
              opacity={idx % 3 === 0 ? 0.42 : 0.22}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const EvolutionStage3D: React.FC<EvolutionStage3DProps> = ({
  children,
  cameraPosition = [6.2, 4.4, 7.6],
  cameraTarget = [0, 0.35, 0],
  cameraKeyframes,
  fov = 46,
  floorY = -1.35,
  showFloorGrid = true,
  ambientGlowColor = COLORS.sky,
}) => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 85% 60% at 50% 44%, #11203B 0%, ${COLORS.bg} 66%, #04070D 100%)`,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov, near: 0.1, far: 120, position: cameraPosition }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.18,
        }}
      >
        <fog attach="fog" args={[COLORS.bg, 15, 34]} />

        {/* Balanced 360-degree aerospace studio lighting so dark carbon never crushes */}
        <ambientLight intensity={0.78} color="#DCE6F5" />
        <hemisphereLight args={["#BAE6FD", "#334155", 1.15]} />
        <directionalLight
          position={[7, 10, 8]}
          intensity={2.45}
          color="#F8FAFC"
        />
        <directionalLight
          position={[-7, 6, -6]}
          intensity={1.9}
          color={ambientGlowColor}
        />
        <directionalLight
          position={[5, 4, -8]}
          intensity={1.45}
          color="#CBD5E1"
        />
        <directionalLight
          position={[0.5, -2.5, 7]}
          intensity={0.95}
          color="#FDE68A"
        />
        <pointLight
          position={[0, 4.5, 2]}
          intensity={10}
          distance={16}
          decay={2}
          color="#E2E8F0"
        />

        <CameraRig
          cameraPosition={cameraPosition}
          cameraTarget={cameraTarget}
          cameraKeyframes={cameraKeyframes}
        />

        {showFloorGrid && (
          <StudioFloor floorY={floorY} glowColor={ambientGlowColor} />
        )}
        <StudioDustMotes color={ambientGlowColor} />

        {children}
      </ThreeCanvas>
    </div>
  );
};
