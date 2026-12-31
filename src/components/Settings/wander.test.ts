import { describe, expect, it } from 'vitest';
import { PHOTO, wanderConfig, wanderShape, wanderStroke } from './wander';

const moments = Array.from({ length: 60 }, (_, i) => i * 0.1);
const shape = wanderShape({ size: 'small', trail: 'medium' });

describe('wander', () => {
  it('fecha a volta no mesmo ponto em que começou', () => {
    const [start] = wanderStroke(1, shape);
    const [end] = wanderStroke(1 + wanderConfig.lapSeconds, shape);

    expect(end.x).toBeCloseTo(start.x);
    expect(end.y).toBeCloseTo(start.y);
  });

  it('anda sempre dentro da foto', () => {
    moments.forEach(seconds => {
      const [{ x, y }] = wanderStroke(seconds, shape);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(PHOTO.width);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(PHOTO.height);
    });
  });

  it('anda sempre na mesma velocidade', () => {
    const steps = moments.map(seconds => {
      const [from] = wanderStroke(seconds, shape);
      const [to] = wanderStroke(seconds + 0.05, shape);
      return Math.hypot(to.x - from.x, to.y - from.y);
    });

    expect(Math.min(...steps) / Math.max(...steps)).toBeGreaterThan(0.95);
  });

  it('deixa o rastro 2 mais longo que o rastro 1', () => {
    const tailLength = (trail: 'short' | 'medium') =>
      wanderStroke(0, wanderShape({ size: 'medium', trail })).reduce(
        (length, { x, y }, i, stroke) => {
          const before = stroke[Math.max(0, i - 1)];
          return length + Math.hypot(x - before.x, y - before.y);
        },
        0,
      );

    expect(tailLength('medium')).toBeGreaterThan(tailLength('short') * 2);
  });

  it('mantém o rastro sem buracos durante a volta inteira', () => {
    moments.forEach(seconds => {
      const stroke = wanderStroke(seconds, shape);
      stroke.slice(1).forEach(({ x, y, r }, i) => {
        const before = stroke[i];
        expect(Math.hypot(x - before.x, y - before.y)).toBeLessThan(
          before.r + r,
        );
      });
    });
  });
});
