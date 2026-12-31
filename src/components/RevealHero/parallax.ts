export interface Gaze {
  x: number;
  y: number;
}

export type Matrix3 = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export const parallaxConfig = {
  pivotY: 0.34,
  zoom: 1.075,
  slide: { x: -0.026, y: 0.018 },
  turn: { x: 0.12, y: 0.07 },
  distance: 1.6,
  wordsSlide: { x: 0.012, y: -0.008 },
  trackSlide: { x: 0.024, y: -0.016 },
  followSpeed: 5,
};

export const tiltMatrix = ({ x, y }: Gaze): Matrix3 => {
  const { zoom, slide, turn, distance } = parallaxConfig;
  const aroundY = x * turn.x;
  const aroundX = -y * turn.y;
  const [sinY, cosY] = [Math.sin(aroundY), Math.cos(aroundY)];
  const [sinX, cosX] = [Math.sin(aroundX), Math.cos(aroundX)];

  return [
    zoom * cosY,
    0,
    x * slide.x,
    zoom * sinX * sinY,
    zoom * cosX,
    y * slide.y,
    (zoom * cosX * sinY) / distance,
    (-zoom * sinX) / distance,
    1,
  ];
};

export const applyMatrix = (m: Matrix3, x: number, y: number) => {
  const depth = m[6] * x + m[7] * y + m[8];
  return {
    x: (m[0] * x + m[1] * y + m[2]) / depth,
    y: (m[3] * x + m[4] * y + m[5]) / depth,
  };
};

export const invertMatrix = (m: Matrix3): Matrix3 => {
  const [a, b, c, d, e, f, g, h, i] = m;
  const size = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  return [
    (e * i - f * h) / size,
    (c * h - b * i) / size,
    (b * f - c * e) / size,
    (f * g - d * i) / size,
    (a * i - c * g) / size,
    (c * d - a * f) / size,
    (d * h - e * g) / size,
    (b * g - a * h) / size,
    (a * e - b * d) / size,
  ];
};

export const toCssMatrix = (m: Matrix3, height: number) =>
  `matrix3d(${[
    m[0],
    m[3],
    0,
    m[6] / height,
    m[1],
    m[4],
    0,
    m[7] / height,
    0,
    0,
    1,
    0,
    m[2] * height,
    m[5] * height,
    0,
    m[8],
  ].join(',')})`;
