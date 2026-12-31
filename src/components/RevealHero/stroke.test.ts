import { describe, expect, it } from 'vitest';
import { calmWobble, shapeStroke } from './stroke';

const RADIUS = 0.2;
const shape = (points: number[][]) => {
  const stroke = new Float32Array(25 * 3);
  const trail = Float32Array.from(points.flatMap(([x, y]) => [x, y, 0]));
  const length = shapeStroke(trail, RADIUS, stroke);
  const joints = Array.from({ length: 25 }, (_, i) => ({
    x: stroke[i * 3],
    y: stroke[i * 3 + 1],
    radius: stroke[i * 3 + 2],
  }));
  return { joints, length };
};

describe('traço da bola', () => {
  it('sai do mouse com o tamanho cheio e afina até a ponta', () => {
    const { joints } = shape([
      [1.6, 0.4],
      [1.2, 0.4],
      [0.6, 0.45],
      [0.2, 0.5],
    ]);

    expect(joints[0].x).toBeCloseTo(1.6);
    expect(joints[0].radius).toBeCloseTo(RADIUS);
    joints.slice(1).forEach(({ radius }, i) => {
      expect(radius).toBeLessThan(joints[i].radius);
    });
    expect(joints[24].radius).toBeLessThan(RADIUS * 0.1);
    expect(joints[24].x).toBeCloseTo(0.2, 1);
  });

  it('faz a curva sem quina quando o mouse muda de direção', () => {
    const { joints } = shape([
      [0.5, 0.5],
      [1, 0.5],
      [1, 1],
      [0.5, 1],
    ]);
    const angles = joints
      .slice(1)
      .map(({ x, y }, i) => Math.atan2(y - joints[i].y, x - joints[i].x));
    const turns = angles.slice(1).map((angle, i) => {
      const turn = Math.abs(angle - angles[i]);
      return Math.min(turn, Math.PI * 2 - turn);
    });

    expect(Math.max(...turns)).toBeLessThan(Math.PI / 4);
  });

  it('tem cabeça redonda e corpo fino, como uma gota', () => {
    const { joints, length } = shape([
      [1.7, 0.4],
      [1.2, 0.4],
      [0.7, 0.4],
      [0.2, 0.4],
    ]);
    const near = joints.find(({ x }) => x < 1.7 - RADIUS / 2);
    const middle = joints.find(({ x }) => x < 1.7 - length / 2);

    expect(near?.radius).toBeGreaterThan(RADIUS * 0.75);
    expect(middle?.radius).toBeLessThan(RADIUS * 0.35);
  });

  it('não dobra a ponta quando o fim do rastro ainda está parado', () => {
    const { joints } = shape([
      [1.6, 0.4],
      [1, 0.4],
      [0.3, 0.41],
      [0.201, 0.4],
      [0.2, 0.401],
      [0.2, 0.4],
    ]);
    joints.slice(1).forEach(({ x }, i) => {
      expect(x).toBeLessThan(joints[i].x);
    });
  });

  it('não abre a ponta quando o mouse vai e volta na mesma linha', () => {
    const { joints } = shape([
      [1.6, 0.4],
      [1, 0.4],
      [0.3, 0.4],
      [0.2, 0.4],
      [0.4, 0.4],
      [0.8, 0.4],
    ]);
    const turn = joints.reduce((a, b) => (b.x < a.x ? b : a));

    expect(Math.abs(turn.y - 0.4)).toBeLessThan(0.02);
  });

  it('continua uma bola inteira quando o mouse está parado', () => {
    const { joints, length } = shape([
      [1, 0.5],
      [1, 0.5],
      [1, 0.5],
    ]);

    expect(length).toBe(0);
    joints.forEach(({ radius }) => expect(radius).toBeCloseTo(RADIUS));
  });

  it('ondula menos quanto mais o traço estica', () => {
    expect(calmWobble(0.09, 0, RADIUS)).toBe(0.09);
    expect(calmWobble(0.09, 1.5, RADIUS)).toBeLessThan(0.02);
  });
});
