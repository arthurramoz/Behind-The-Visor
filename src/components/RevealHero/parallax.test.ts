import { describe, expect, it } from 'vitest';
import {
  applyMatrix,
  invertMatrix,
  parallaxConfig,
  tiltMatrix,
} from './parallax';

const ASPECT = 16 / 9;
const corners = [-1, 0, 1].flatMap(x => [-1, 0, 1].map(y => ({ x, y })));

describe('parallax do piloto', () => {
  it('move o piloto para o lado contrário do mouse e volta ao centro', () => {
    const right = applyMatrix(tiltMatrix({ x: 1, y: 0 }), 0, 0);
    const left = applyMatrix(tiltMatrix({ x: -1, y: 0 }), 0, 0);
    const center = applyMatrix(tiltMatrix({ x: 0, y: 0 }), 0, 0);

    expect(right.x).toBeLessThan(0);
    expect(left.x).toBeGreaterThan(0);
    expect(center).toEqual({ x: 0, y: 0 });
  });

  it('nunca mostra o corte da foto embaixo', () => {
    const bottom = 1 - parallaxConfig.pivotY;

    corners.forEach(gaze => {
      [-ASPECT / 4, 0, ASPECT / 4].forEach(x => {
        const { y } = applyMatrix(tiltMatrix(gaze), x, bottom);
        expect(y).toBeGreaterThan(bottom);
      });
    });
  });

  it('desfaz o movimento para o capacete ficar preso ao rosto', () => {
    corners.forEach(gaze => {
      const tilt = tiltMatrix(gaze);
      const moved = applyMatrix(tilt, 0.12, -0.2);
      const restored = applyMatrix(invertMatrix(tilt), moved.x, moved.y);

      expect(restored.x).toBeCloseTo(0.12);
      expect(restored.y).toBeCloseTo(-0.2);
    });
  });
});
