import type { AccentTone } from "./constants";

export interface EvolutionStage3DDemoProps {
  title?: string;
  stageLabel?: string;
  statusLabel?: string;
  statusTone?: AccentTone;
  totalSteps?: number;
  activeStep?: number;
  showSafeZone?: boolean;
}

export interface CameraKeyframe {
  frame: number;
  position: [number, number, number];
  target: [number, number, number];
}
