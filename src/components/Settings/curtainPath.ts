const POINTS = 48;

export const curtainEdge = (
  progress: number,
  across: number,
  height: number,
  phase: number,
) => {
  const swing = Math.sin(progress * Math.PI) * height;
  const belly = 0.2 * Math.sin(across * Math.PI);
  const waves =
    0.06 * Math.sin(across * Math.PI * 3 + progress * 7 + phase) +
    0.035 * Math.sin(across * Math.PI * 7 - progress * 9 + phase * 2);
  return progress * height + swing * (belly + waves);
};

export const curtainPath = (
  progress: number,
  width: number,
  height: number,
  phase: number,
) => {
  const edge = Array.from({ length: POINTS + 1 }, (_, i) => {
    const across = 1 - i / POINTS;
    const y = curtainEdge(progress, across, height, phase);
    return `L${(across * width).toFixed(1)} ${y.toFixed(1)}`;
  });
  return `path("M0 0H${width}${edge.join('')}Z")`;
};
