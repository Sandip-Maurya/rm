export const DRONE_ASSEMBLY_WIDTH = 1080;
export const DRONE_ASSEMBLY_HEIGHT = 1920;
export const DRONE_ASSEMBLY_FPS = 30;
export const DRONE_ASSEMBLY_FRAMES = 270;

export const ARM_LENGTH = 1.68;

export const MOTOR_MOUNTS: ReadonlyArray<{
  id: string;
  position: [number, number, number];
  direction: 1 | -1;
  accent: "blue" | "red";
  angle: number;
}> = [
  {
    id: "fl",
    position: [-ARM_LENGTH * Math.SQRT1_2, 0.08, -ARM_LENGTH * Math.SQRT1_2],
    direction: 1,
    accent: "blue",
    angle: (-Math.PI * 3) / 4,
  },
  {
    id: "fr",
    position: [ARM_LENGTH * Math.SQRT1_2, 0.08, -ARM_LENGTH * Math.SQRT1_2],
    direction: -1,
    accent: "red",
    angle: -Math.PI / 4,
  },
  {
    id: "rl",
    position: [-ARM_LENGTH * Math.SQRT1_2, 0.08, ARM_LENGTH * Math.SQRT1_2],
    direction: -1,
    accent: "red",
    angle: (Math.PI * 3) / 4,
  },
  {
    id: "rr",
    position: [ARM_LENGTH * Math.SQRT1_2, 0.08, ARM_LENGTH * Math.SQRT1_2],
    direction: 1,
    accent: "blue",
    angle: Math.PI / 4,
  },
];
