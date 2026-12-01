export interface ChartPoint {
  x: number;
  y: number;
  value: number;
  label: string;
}

export interface ChartGeometry {
  linePath: string;
  areaPath: string;
  points: ChartPoint[];
}

export const buildSmoothChart = (
  values: number[],
  labels: string[] | undefined,
  width = 860,
  height = 380,
  padX = 64,
  padTop = 48,
  padBottom = 56
): ChartGeometry => {
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = Math.max(1, maxVal - minVal);
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const points: ChartPoint[] = values.map((v, idx) => {
    const x =
      values.length === 1
        ? padX + plotW / 2
        : padX + (idx / (values.length - 1)) * plotW;
    const norm = (v - minVal) / span;
    const y = padTop + plotH * (1 - (0.12 + norm * 0.78));
    const label = labels?.[idx] ?? `P${idx + 1}`;
    return { x, y, value: v, label };
  });

  if (points.length === 0) {
    return { linePath: "", areaPath: "", points: [] };
  }

  const first = points[0]!;
  let linePath = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]!;
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p3 = points[Math.min(points.length - 1, i + 2)]!;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    linePath += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  const last = points[points.length - 1]!;
  const bottomY = height - padBottom + 14;
  const areaPath = `${linePath} L ${last.x.toFixed(1)} ${bottomY} L ${first.x.toFixed(1)} ${bottomY} Z`;

  return { linePath, areaPath, points };
};
