type Point = [number, number];
type Curve = [Point, Point, Point, Point];

const STEPS = 10;
const BOUNDS = { left: 6, top: 19, width: 52, height: 27 };

const outline: Curve[] = [
  [
    [6.5, 23],
    [14, 20],
    [23, 19],
    [32, 19],
  ],
  [
    [32, 19],
    [41, 19],
    [50, 20],
    [57.5, 23],
  ],
  [
    [57.5, 23],
    [58.5, 30],
    [57.3, 37],
    [54, 42.5],
  ],
  [
    [54, 42.5],
    [47.5, 45],
    [40, 46],
    [32, 46],
  ],
  [
    [32, 46],
    [24, 46],
    [16.5, 45],
    [10, 42.5],
  ],
  [
    [10, 42.5],
    [6.7, 37],
    [5.5, 30],
    [6.5, 23],
  ],
];

const along = ([a, b, c, d]: Curve, t: number, axis: 0 | 1) =>
  (1 - t) ** 3 * a[axis] +
  3 * (1 - t) ** 2 * t * b[axis] +
  3 * (1 - t) * t ** 2 * c[axis] +
  t ** 3 * d[axis];

const percent = (value: number, start: number, length: number) =>
  `${(((value - start) / length) * 100).toFixed(2)}%`;

const points = outline.flatMap(curve =>
  Array.from({ length: STEPS }, (_, i) => {
    const t = i / STEPS;
    const x = percent(along(curve, t, 0), BOUNDS.left, BOUNDS.width);
    const y = percent(along(curve, t, 1), BOUNDS.top, BOUNDS.height);
    return `${x} ${y}`;
  }),
);

export const visorShape = `polygon(${points.join(', ')})`;
