import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import {
  COLORS,
  MATERIAL_PRESETS,
  getCarbonTexture,
} from "../practice-57-evolution-stage3d";
import { ARM_LENGTH, MOTOR_MOUNTS } from "./constants";

/**
 * Woven carbon-fiber true X-frame with beveled central plates,
 * anodized aluminum standoffs, and arm-end LED orientation bars.
 */
export const CarbonXFrame3D: React.FC = () => {
  const carbonMap = getCarbonTexture();

  const centerPlateGeo = useMemo(() => {
    const s = new THREE.Shape();
    const w = 0.56;
    const h = 0.86;
    const c = 0.16;
    s.moveTo(-w + c, -h);
    s.lineTo(w - c, -h);
    s.lineTo(w, -h + c);
    s.lineTo(w, h - c);
    s.lineTo(w - c, h);
    s.lineTo(-w + c, h);
    s.lineTo(-w, h - c);
    s.lineTo(-w, -h + c);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, -0.038, 0);
    return geo;
  }, []);

  // Open-frame upper carbon plate so the glowing flight controller stays visible inside
  const topPlateGeo = useMemo(() => {
    const s = new THREE.Shape();
    const w = 0.5;
    const h = 0.74;
    const c = 0.14;
    s.moveTo(-w + c, -h);
    s.lineTo(w - c, -h);
    s.lineTo(w, -h + c);
    s.lineTo(w, h - c);
    s.lineTo(w - c, h);
    s.lineTo(-w + c, h);
    s.lineTo(-w, h - c);
    s.lineTo(-w, -h + c);
    s.closePath();

    const hole = new THREE.Path();
    const hw = 0.3;
    const hh = 0.36;
    hole.moveTo(-hw, -hh);
    hole.lineTo(hw, -hh);
    hole.lineTo(hw, hh);
    hole.lineTo(-hw, hh);
    hole.closePath();
    s.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, -0.028, 0);
    return geo;
  }, []);

  return (
    <group>
      {/* Lower base carbon plate */}
      <mesh geometry={centerPlateGeo} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          {...MATERIAL_PRESETS.carbon}
          map={carbonMap ?? undefined}
        />
      </mesh>

      {/* Upper open-frame carbon plate revealing the flight controller stack */}
      <mesh geometry={topPlateGeo} position={[0, 0.38, 0]}>
        <meshPhysicalMaterial
          {...MATERIAL_PRESETS.carbon}
          map={carbonMap ?? undefined}
        />
      </mesh>

      {/* 4 anodized vertical standoffs linking lower and upper plates */}
      {([
        [-0.38, -0.58],
        [0.38, -0.58],
        [-0.38, 0.58],
        [0.38, 0.58],
      ] as const).map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.18, z]}>
          <cylinderGeometry args={[0.048, 0.048, 0.36, 12]} />
          <meshPhysicalMaterial
            {...(idx < 2
              ? MATERIAL_PRESETS.anodizedBlue
              : MATERIAL_PRESETS.anodizedRed)}
          />
        </mesh>
      ))}

      {/* 4 diagonal carbon arms + circular motor pads + orientation LEDs */}
      {MOTOR_MOUNTS.map((mount) => {
        const isFront = mount.position[2] < 0;
        const ledColor = isFront ? COLORS.sky : COLORS.coral;
        const armAngle = Math.atan2(mount.position[0], mount.position[2]);
        const midX = mount.position[0] * 0.52;
        const midZ = mount.position[2] * 0.52;

        return (
          <group key={mount.id}>
            <mesh
              position={[midX, 0.02, midZ]}
              rotation={[0, armAngle, 0]}
            >
              <boxGeometry args={[0.21, 0.078, ARM_LENGTH * 0.92]} />
              <meshPhysicalMaterial
                {...MATERIAL_PRESETS.carbon}
                map={carbonMap ?? undefined}
              />
            </mesh>
            {/* Subtle recessed aluminum spine rib on top of arm */}
            <mesh
              position={[midX, 0.065, midZ]}
              rotation={[0, armAngle, 0]}
            >
              <boxGeometry args={[0.055, 0.014, ARM_LENGTH * 0.62]} />
              <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
            </mesh>
            {/* Circular motor-mount base pad */}
            <mesh position={[mount.position[0], 0.03, mount.position[2]]}>
              <cylinderGeometry args={[0.37, 0.39, 0.095, 28]} />
              <meshPhysicalMaterial
                {...MATERIAL_PRESETS.carbon}
                map={carbonMap ?? undefined}
              />
            </mesh>
            {/* Arm-tip LED orientation bar */}
            <mesh
              position={[
                mount.position[0] * 0.86,
                -0.028,
                mount.position[2] * 0.86,
              ]}
              rotation={[0, armAngle, 0]}
            >
              <boxGeometry args={[0.14, 0.024, 0.24]} />
              <meshStandardMaterial
                color={ledColor}
                emissive={ledColor}
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/**
 * Chamfered 4S LiPo battery belly pack + 4-in-1 ESC PCB with glowing power traces.
 */
export const PowerStack3D: React.FC<{ powerActive?: boolean }> = ({
  powerActive = true,
}) => {
  const frame = useCurrentFrame();
  const pulse = powerActive ? 0.85 + Math.sin(frame * 0.22) * 0.45 : 0.25;

  return (
    <group>
      {/* 4-in-1 ESC board nestled just inside lower plate */}
      <group position={[0, 0.085, 0]}>
        <mesh>
          <boxGeometry args={[0.78, 0.048, 0.78]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.pcb} />
        </mesh>
        {/* 4 MOSFET power banks */}
        {([
          [-0.24, -0.24],
          [0.24, -0.24],
          [-0.24, 0.24],
          [0.24, 0.24],
        ] as const).map(([x, z], i) => (
          <group key={i}>
            <mesh position={[x, 0.032, z]}>
              <boxGeometry args={[0.16, 0.024, 0.16]} />
              <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
            </mesh>
            {/* Glowing power trace strip to corner arm */}
            <mesh
              position={[x * 1.4, 0.028, z * 1.4]}
              rotation={[0, Math.atan2(x, z), 0]}
            >
              <boxGeometry args={[0.028, 0.014, 0.28]} />
              <meshStandardMaterial
                color={COLORS.sky}
                emissive={COLORS.sky}
                emissiveIntensity={pulse}
              />
            </mesh>
          </group>
        ))}
        {/* Electrolytic filter capacitor at rear */}
        <mesh position={[0, 0.055, 0.48]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.068, 0.068, 0.18, 16]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.anodizedBlue} />
        </mesh>
      </group>

      {/* LiPo battery pack suspended underneath center plate */}
      <group position={[0, -0.24, 0.04]}>
        <mesh>
          <boxGeometry args={[0.72, 0.34, 1.18]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.batteryWrap} />
        </mesh>
        {/* High-contrast amber retention strap */}
        <mesh position={[0, 0.002, 0]}>
          <boxGeometry args={[0.75, 0.36, 0.2]} />
          <meshStandardMaterial
            color={COLORS.amber}
            roughness={0.55}
            metalness={0.12}
          />
        </mesh>
        {/* Side voltage badge bar */}
        <mesh position={[0.366, 0.02, 0.26]}>
          <boxGeometry args={[0.014, 0.12, 0.42]} />
          <meshStandardMaterial
            color={COLORS.sky}
            emissive={COLORS.sky}
            emissiveIntensity={pulse * 0.65}
          />
        </mesh>
        <mesh position={[-0.366, 0.02, 0.26]}>
          <boxGeometry args={[0.014, 0.12, 0.42]} />
          <meshStandardMaterial
            color={COLORS.sky}
            emissive={COLORS.sky}
            emissiveIntensity={pulse * 0.65}
          />
        </mesh>
        {/* XT60 yellow connector block at rear */}
        <mesh position={[0.14, 0.05, 0.68]}>
          <boxGeometry args={[0.16, 0.12, 0.22]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.gold} />
        </mesh>
        {/* Red / dark power leads looping toward ESC */}
        <mesh position={[0.18, 0.18, 0.56]} rotation={[0.55, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.34, 10]} />
          <meshStandardMaterial color="#EF4444" roughness={0.5} />
        </mesh>
        <mesh position={[0.08, 0.18, 0.56]} rotation={[0.55, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.34, 10]} />
          <meshStandardMaterial color="#111827" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Flight controller PCB ("the gyro brain") with corner rubber vibration grommets,
 * gold pads, central IMU processor, USB-C port, and pulsing stabilization halo.
 */
export const FlightController3D: React.FC<{ stabilized?: boolean }> = ({
  stabilized = true,
}) => {
  const frame = useCurrentFrame();
  const haloAlpha = stabilized ? 0.58 + Math.sin(frame * 0.18) * 0.22 : 0.2;

  return (
    <group position={[0, 0.22, 0]}>
      {/* Main matte PCB */}
      <mesh>
        <boxGeometry args={[0.68, 0.048, 0.68]} />
        <meshPhysicalMaterial {...MATERIAL_PRESETS.pcbDark} />
      </mesh>
      {/* 4 soft rubber vibration grommets */}
      {([
        [-0.27, -0.27],
        [0.27, -0.27],
        [-0.27, 0.27],
        [0.27, 0.27],
      ] as const).map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0, z]}>
          <cylinderGeometry args={[0.068, 0.068, 0.072, 16]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.rubber} />
        </mesh>
      ))}
      {/* Central MCU + IMU Gyro package */}
      <mesh position={[0, 0.048, 0]}>
        <boxGeometry args={[0.26, 0.052, 0.26]} />
        <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
      </mesh>
      <mesh position={[0, 0.078, 0]}>
        <boxGeometry args={[0.14, 0.012, 0.14]} />
        <meshStandardMaterial
          color={COLORS.emerald}
          emissive={COLORS.emerald}
          emissiveIntensity={1.5}
        />
      </mesh>
      {/* Subtle stabilization glow halo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.085, 0]}>
        <ringGeometry args={[0.16, 0.22, 32]} />
        <meshBasicMaterial
          color={COLORS.emerald}
          transparent
          opacity={haloAlpha}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Gold solder pad rows */}
      {[-0.22, -0.11, 0, 0.11, 0.22].map((offset) => (
        <React.Fragment key={offset}>
          <mesh position={[offset, 0.028, -0.3]}>
            <boxGeometry args={[0.055, 0.01, 0.055]} />
            <meshPhysicalMaterial {...MATERIAL_PRESETS.gold} />
          </mesh>
          <mesh position={[offset, 0.028, 0.3]}>
            <boxGeometry args={[0.055, 0.01, 0.055]} />
            <meshPhysicalMaterial {...MATERIAL_PRESETS.gold} />
          </mesh>
        </React.Fragment>
      ))}
      {/* Side USB-C port */}
      <mesh position={[0.35, 0.036, 0]}>
        <boxGeometry args={[0.08, 0.05, 0.14]} />
        <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
      </mesh>
    </group>
  );
};

/**
 * Rear folding GPS ceramic puck mast + front 2-axis gimbal optical camera.
 */
export const GpsAndGimbal3D: React.FC = () => {
  const frame = useCurrentFrame();
  const lockRing = 0.55 + Math.sin(frame * 0.14) * 0.25;

  return (
    <group>
      {/* Rear GPS mast + puck */}
      <group position={[0, 0.38, 0.44]}>
        <mesh position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.036, 0.044, 0.54, 14]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
        </mesh>
        {/* Base folding bracket */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.09, 0.11, 0.08, 16]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
        {/* GPS ceramic puck */}
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.25, 0.23, 0.09, 32]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
        </mesh>
        <mesh position={[0, 0.602, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.02, 32]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
        {/* Pulsing satellite-lock ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.625, 0]}>
          <ringGeometry args={[0.21, 0.27, 36]} />
          <meshBasicMaterial
            color={COLORS.emerald}
            transparent
            opacity={lockRing}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Front stabilized camera gimbal */}
      <group position={[0, -0.02, -0.82]}>
        {/* Mounting yoke */}
        <mesh position={[0, 0.06, 0.14]}>
          <boxGeometry args={[0.48, 0.08, 0.2]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
        </mesh>
        <mesh position={[-0.22, -0.06, 0.05]}>
          <boxGeometry args={[0.06, 0.24, 0.08]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
        <mesh position={[0.22, -0.06, 0.05]}>
          <boxGeometry args={[0.06, 0.24, 0.08]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.aluminum} />
        </mesh>
        {/* Camera body */}
        <mesh position={[0, -0.08, -0.02]}>
          <boxGeometry args={[0.38, 0.28, 0.34]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.darkMetal} />
        </mesh>
        {/* Anodized lens barrel */}
        <mesh position={[0, -0.08, -0.22]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.118, 0.128, 0.14, 28]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.anodizedBlue} />
        </mesh>
        {/* Optical coated glass lens */}
        <mesh position={[0, -0.08, -0.285]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.095, 0.095, 0.025, 28]} />
          <meshPhysicalMaterial {...MATERIAL_PRESETS.glassLens} />
        </mesh>
        {/* Tiny recording tally LED */}
        <mesh position={[0.13, 0.01, -0.195]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshStandardMaterial
            color={COLORS.coral}
            emissive={COLORS.coral}
            emissiveIntensity={1.6}
          />
        </mesh>
      </group>
    </group>
  );
};
