import { describe, expect, it } from 'vitest';
import {
  PHOTO,
  wanderConfig,
  wanderPoint,
  wanderShape,
  wanderStroke,
} from './wander';

const moments = Array.from({ length: 60 }, (_, i) => i * 0.1);

describe('wander', () => {
  it('fecha a volta no mesmo ponto em que começou', () => {
    const start = wanderPoint(1);
    const end = wanderPoint(1 + wanderConfig.lapSeconds);

    expect(end.x).toBeCloseTo(start.x);
    expect(end.y).toBeCloseTo(start.y);
  });

  it('anda sempre dentro da foto', () => {
    moments.map(wanderPoint).forEach(({ x, y }) => {
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(PHOTO.width);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(PHOTO.height);
    });
  });

  it('deixa o rastro 2 mais longo que o rastro 1', () => {
    const tailDistance = (trail: 'short' | 'medium') => {
      const stroke = wanderStroke(0, wanderShape({ size: 'medium', trail }));
      const [head] = stroke;
      const tail = stroke[stroke.length - 1];
      return Math.hypot(head.x - tail.x, head.y - tail.y);
    };

    expect(tailDistance('medium')).toBeGreaterThan(tailDistance('short') * 2);
  });

  it('mantém o rastro sem buracos durante a volta inteira', () => {
    const shape = wanderShape({ size: 'small', trail: 'medium' });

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
