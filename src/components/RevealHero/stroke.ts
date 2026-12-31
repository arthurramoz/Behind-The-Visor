import { revealConfig } from './config';

const DENSE_POINTS = 67;
const ROUNDING_PASSES = 4;
const TURN_REACH = 4;

const curve = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 *
  (2 * b +
    (c - a) * t +
    (2 * a - 5 * b + 4 * c - d) * t * t +
    (3 * b - a - 3 * c + d) * t * t * t);

export const strokeWidth = (
  distance: number,
  length: number,
  radius: number,
) => {
  if (!length || !radius) return 1;
  const { neck, reach, taper, tip } = revealConfig.drop;
  const stretch = Math.min(1, Math.max(0, length / radius - 1) / 3);
  const slimmest = 1 - (1 - neck) * stretch;
  const head = Math.exp(-((distance / (radius * reach)) ** 2));
  const left = Math.max(0, 1 - distance / length);
  const narrowed = left ** taper * (slimmest + (1 - slimmest) * head);
  return tip + (1 - tip) * narrowed;
};

const followTrail = (trail: Float32Array, stroke: Float32Array) => {
  const lastTrail = trail.length / 3 - 1;
  const lastStroke = stroke.length / 3 - 1;
  const at = (i: number, axis: number) =>
    trail[Math.min(lastTrail, Math.max(0, i)) * 3 + axis];

  for (let i = 0; i <= lastStroke; i += 1) {
    const place = (i / lastStroke) * lastTrail;
    const from = Math.min(lastTrail - 1, Math.floor(place));
    for (let axis = 0; axis < 2; axis += 1) {
      stroke[i * 3 + axis] = curve(
        at(from - 1, axis),
        at(from, axis),
        at(from + 1, axis),
        at(from + 2, axis),
        place - from,
      );
    }
  }
};

const measure = (stroke: Float32Array) => {
  const distances = [0];
  for (let i = 3; i < stroke.length; i += 3) {
    distances.push(
      distances[i / 3 - 1] +
        Math.hypot(stroke[i] - stroke[i - 3], stroke[i + 1] - stroke[i - 2]),
    );
  }
  return distances;
};

const spreadEvenly = (
  dense: Float32Array,
  distances: number[],
  stroke: Float32Array,
) => {
  const last = stroke.length / 3 - 1;
  const length = distances[distances.length - 1];
  let from = 0;

  for (let i = 0; i <= last; i += 1) {
    const target = (i / last) * length;
    while (from < distances.length - 2 && distances[from + 1] < target) {
      from += 1;
    }
    const gap = distances[from + 1] - distances[from];
    const part = gap > 0 ? (target - distances[from]) / gap : 0;
    for (let axis = 0; axis < 2; axis += 1) {
      const start = dense[from * 3 + axis];
      stroke[i * 3 + axis] =
        start + (dense[from * 3 + 3 + axis] - start) * part;
    }
  }
};

const roundTurns = (stroke: Float32Array) => {
  for (let pass = 0; pass < ROUNDING_PASSES; pass += 1) {
    const path = stroke.slice();
    for (let i = 3; i < stroke.length - 3; i += 1) {
      if (i % 3 !== 2) {
        stroke[i] = (path[i - 3] + 2 * path[i] + path[i + 3]) / 4;
      }
    }
  }
};

const straightness = (path: Float32Array, distances: number[], i: number) => {
  const from = Math.max(0, i - TURN_REACH);
  const to = Math.min(distances.length - 1, i + TURN_REACH);
  const walked = distances[to] - distances[from];
  if (walked === 0) return 0;
  const advanced = Math.hypot(
    path[to * 3] - path[from * 3],
    path[to * 3 + 1] - path[from * 3 + 1],
  );
  return (advanced / walked) ** 2;
};

const swayStroke = (
  stroke: Float32Array,
  distances: number[],
  time: number,
) => {
  const { height, waves, speed } = revealConfig.sway;
  const last = distances.length - 1;
  const length = distances[last];
  const path = stroke.slice();

  for (let i = 1; i <= last; i += 1) {
    const before = (i - 1) * 3;
    const after = Math.min(last, i + 1) * 3;
    const across = path[after] - path[before];
    const down = path[after + 1] - path[before + 1];
    const size = Math.hypot(across, down);
    if (size > 0) {
      const along = distances[i] / length;
      const strength =
        height *
        Math.min(1, length) *
        along *
        (1.4 - along) *
        straightness(path, distances, i);
      const push =
        (Math.sin(distances[i] * waves - time * speed) * strength) / size;
      stroke[i * 3] -= down * push;
      stroke[i * 3 + 1] += across * push;
    }
  }
};

export const shapeStroke = (
  trail: Float32Array,
  radius: number,
  stroke: Float32Array,
  time = 0,
) => {
  const dense = new Float32Array(DENSE_POINTS * 3);
  followTrail(trail, dense);
  spreadEvenly(dense, measure(dense), stroke);
  roundTurns(stroke);

  const distances = measure(stroke);
  const length = distances[distances.length - 1];
  swayStroke(stroke, distances, time);
  distances.forEach((distance, i) => {
    stroke[i * 3 + 2] = radius * strokeWidth(distance, length, radius);
  });
  return length;
};

export const calmWobble = (wobble: number, length: number, radius: number) =>
  radius > 0 ? wobble / (1 + (length / radius) * revealConfig.calming) : wobble;
