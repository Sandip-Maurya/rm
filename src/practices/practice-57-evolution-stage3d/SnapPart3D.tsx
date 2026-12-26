import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./constants";

export interface SnapPart3DProps {
  children: React.ReactNode;
  enterFrame?: number;
  offset?: [number, number, number];
  ghost?: boolean;
  ghostColor?: string;
  ghostOpacity?: number;
  ghostRadius?: number;
  targetPosition?: [number, number, number];
  targetRotation?: [number, number, number];
  damping?: number;
  stiffness?: number;
  showLandingRing?: boolean;
}

/**
 * Reusable spring-driven progressive assembly wrapper:
 * shows an optional subtle wireframe guide before snapping the part cleanly
 * into its final locked position with a brief landing pulse ring.
 */
export const SnapPart3D: React.FC<SnapPart3DProps> = ({
  children,
  enterFrame = 0,
  offset = [0, 1.35, 0],
  ghost = false,
  ghostColor = COLORS.sky,
  ghostOpacity = 0.28,
  ghostRadius = 0.42,
  targetPosition = [0, 0, 0],
  targetRotation = [0, 0, 0],
  damping = 14,
  stiffness = 130,
  showLandingRing = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - enterFrame;
  const isBefore = localFrame < 0;

  const progress = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: { damping, stiffness, mass: 0.72 },
  });

  const dx = offset[0] * (1 - progress);
  const dy = offset[1] * (1 - progress);
  const dz = offset[2] * (1 - progress);

  const scaleVal = isBefore
    ? 0
    : interpolate(localFrame, [0, 8], [0.76, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const landingAlpha =
    showLandingRing && localFrame >= 6 && localFrame <= 26
      ? interpolate(localFrame, [6, 12, 26], [0, 0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const landingScale =
    showLandingRing && localFrame >= 6
      ? interpolate(localFrame, [6, 26], [0.65, 1.65], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <group position={targetPosition} rotation={targetRotation}>
      {ghost && isBefore && (
        <mesh>
          <octahedronGeometry args={[ghostRadius, 1]} />
          <meshBasicMaterial
            color={ghostColor}
            wireframe
            transparent
            opacity={ghostOpacity}
          />
        </mesh>
      )}

      {!isBefore && (
        <group
          position={[dx, dy, dz]}
          scale={[scaleVal, scaleVal, scaleVal]}
        >
          {children}
        </group>
      )}

      {landingAlpha > 0.01 && (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.02, 0]}
          scale={[landingScale, landingScale, 1]}
        >
          <ringGeometry args={[0.32, 0.4, 36]} />
          <meshBasicMaterial
            color={ghostColor}
            transparent
            opacity={landingAlpha}
          />
        </mesh>
      )}
    </group>
  );
};
