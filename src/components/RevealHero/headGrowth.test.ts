import { describe, expect, it } from 'vitest';
import { headGrowthConfig } from './config';
import { headGrowth } from './headGrowth';

const ASPECT = 16 / 9;
const face = {
  x: headGrowthConfig.center.x * ASPECT,
  y: headGrowthConfig.center.y,
};

describe('headGrowth', () => {
  it('deixa a bola maior em cima da cabeça', () => {
    expect(headGrowth(face, ASPECT)).toBeCloseTo(headGrowthConfig.scale);
  });

  it('mantém o tamanho escolhido longe da cabeça', () => {
    expect(headGrowth({ x: 0.1, y: 0.8 }, ASPECT)).toBe(1);
  });

  it('cresce aos poucos conforme chega perto', () => {
    const sizes = [0.7, 0.5, 0.4, 0.3, 0.1].map(distance =>
      headGrowth({ x: face.x - distance, y: face.y }, ASPECT),
    );

    expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
    expect(sizes[1]).toBeGreaterThan(1);
    expect(sizes[1]).toBeLessThan(headGrowthConfig.scale);
  });
});
