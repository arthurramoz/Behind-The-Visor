const POINTS = 40;

export const FULL_BLOB = 1.35;

export interface Blob {
  x: number;
  y: number;
  radius: number;
}

export const blobShape = ({ x, y, radius }: Blob, time: number) => {
  const points = Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * Math.PI * 2;
    const reach =
      radius *
      (1 +
        0.13 * Math.sin(angle * 3 + time * 4) +
        0.08 * Math.sin(angle * 5 - time * 5.5));
    const left = x + Math.cos(angle) * reach;
    const top = y + Math.sin(angle) * reach;
    return `${left.toFixed(1)}px ${top.toFixed(1)}px`;
  });
  return `polygon(${points.join(', ')})`;
};
