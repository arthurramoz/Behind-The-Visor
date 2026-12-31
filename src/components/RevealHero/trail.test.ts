import { describe, expect, it } from 'vitest';
import {
  advanceTrail,
  gatherTrail,
  toPhotoPoint,
  trailBounds,
  trailEase,
} from './trail';

const head = { x: 1, y: 0.5, radius: 0.2 };

describe('toPhotoPoint', () => {
  it('converte a posição do mouse mesmo com a foto cortada pela tela', () => {
    const box = { left: -200, top: 100, width: 1600, height: 900 };
    const point = toPhotoPoint(700, 550, box);

    expect(point.x).toBeCloseTo(1);
    expect(point.y).toBeCloseTo(0.5);
  });
});

describe('trailEase', () => {
  it('anda a mesma distância em telas de 60 e 120 Hz', () => {
    const slow = 1 - trailEase(20, 1000 / 60);
    const fast = 1 - trailEase(20, 1000 / 120);

    expect(fast * fast).toBeCloseTo(slow);
  });
});

describe('advanceTrail', () => {
  it('leva o rastro até o mouse, com a cauda atrasada', () => {
    const trail = new Float32Array(9);
    advanceTrail(trail, head, 0.5, 0.3);

    expect(trail[0]).toBeCloseTo(1);
    expect(trail[3]).toBeGreaterThan(trail[6]);

    for (let i = 0; i < 60; i += 1) advanceTrail(trail, head, 0.5, 0.3);
    expect(trail[6]).toBeCloseTo(1);
  });

  it('diminui os pontos até o tamanho da cauda', () => {
    const trail = new Float32Array(9);
    advanceTrail(trail, head, 0.5, 0.3);

    expect(trail[2]).toBeCloseTo(0.2);
    expect(trail[8]).toBeCloseTo(0.06);
  });
});

describe('trailBounds', () => {
  it('cobre a mancha inteira, sem cortar a borda', () => {
    const trail = new Float32Array([1, 0.5, 0.2, 0.4, 0.6, 0.1]);
    const bounds = trailBounds(trail, 0.05);

    expect(bounds.left).toBeCloseTo(0.25);
    expect(bounds.right).toBeCloseTo(1.25);
    expect(bounds.top).toBeCloseTo(0.25);
    expect(bounds.bottom).toBeCloseTo(0.75);
  });
});

describe('gatherTrail', () => {
  it('começa no mouse, sem riscar a tela a partir da posição antiga', () => {
    const trail = new Float32Array(9);
    gatherTrail(trail, head);

    expect([trail[0], trail[3], trail[6]]).toEqual([1, 1, 1]);
  });
});
