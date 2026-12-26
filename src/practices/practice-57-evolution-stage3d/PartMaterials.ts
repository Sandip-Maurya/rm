import * as THREE from "three";
import { COLORS } from "./constants";

/**
 * Generates a subtle procedural woven carbon-fiber canvas texture so flat
 * mechanical plates read as machined composite hardware under studio rim light.
 */
let cachedCarbonTexture: THREE.CanvasTexture | null = null;

export function getCarbonTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") {
    return null;
  }
  if (cachedCarbonTexture) {
    return cachedCarbonTexture;
  }

  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return null;
  }

  ctx.fillStyle = "#161E2B";
  ctx.fillRect(0, 0, size, size);

  const cell = 16;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const even = ((x / cell) + (y / cell)) % 2 === 0;
      const grad = ctx.createLinearGradient(x, y, x + cell, y + cell);
      if (even) {
        grad.addColorStop(0, "#1D283A");
        grad.addColorStop(0.5, "#2C3B52");
        grad.addColorStop(1, "#182130");
      } else {
        grad.addColorStop(0, "#131A26");
        grad.addColorStop(0.5, "#222F44");
        grad.addColorStop(1, "#111824");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, cell - 1, cell - 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  cachedCarbonTexture = texture;
  return texture;
}

export const MATERIAL_PRESETS = {
  carbon: {
    color: "#3A4B63",
    metalness: 0.48,
    roughness: 0.36,
    clearcoat: 0.58,
    clearcoatRoughness: 0.22,
  },
  aluminum: {
    color: "#B4C2D4",
    metalness: 0.88,
    roughness: 0.24,
  },
  anodizedBlue: {
    color: "#1E5C8A",
    metalness: 0.78,
    roughness: 0.26,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18,
  },
  anodizedRed: {
    color: "#9F233A",
    metalness: 0.76,
    roughness: 0.28,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  },
  darkMetal: {
    color: "#3A475C",
    metalness: 0.78,
    roughness: 0.3,
  },
  copper: {
    color: "#E07B39",
    metalness: 0.9,
    roughness: 0.22,
  },
  gold: {
    color: "#F0B941",
    metalness: 0.92,
    roughness: 0.2,
  },
  pcb: {
    color: "#0C2D27",
    metalness: 0.25,
    roughness: 0.48,
    clearcoat: 0.4,
    clearcoatRoughness: 0.3,
  },
  pcbDark: {
    color: "#0F1E33",
    metalness: 0.3,
    roughness: 0.44,
    clearcoat: 0.45,
    clearcoatRoughness: 0.28,
  },
  batteryWrap: {
    color: "#1B2638",
    metalness: 0.18,
    roughness: 0.42,
    clearcoat: 0.35,
    clearcoatRoughness: 0.38,
  },
  rubber: {
    color: "#171B22",
    metalness: 0.05,
    roughness: 0.82,
  },
  glassLens: {
    color: "#164E63",
    metalness: 0.25,
    roughness: 0.06,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
  },
} as const;
