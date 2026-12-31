import { describe, expect, it } from 'vitest';
import { curtainEdge } from './curtainPath';

const HEIGHT = 800;
const positions = [0, 0.25, 0.5, 0.75, 1];

describe('curtainEdge', () => {
  it('não mostra nada fechada e cobre a tela inteira aberta', () => {
    positions.forEach(across => {
      expect(curtainEdge(0, across, HEIGHT, 1)).toBeCloseTo(0);
      expect(curtainEdge(1, across, HEIGHT, 1)).toBeCloseTo(HEIGHT);
    });
  });

  it('desce com o meio na frente das pontas', () => {
    const middle = curtainEdge(0.5, 0.5, HEIGHT, 0);

    expect(middle).toBeGreaterThan(curtainEdge(0.5, 0, HEIGHT, 0));
    expect(middle).toBeGreaterThan(curtainEdge(0.5, 1, HEIGHT, 0));
  });
});
