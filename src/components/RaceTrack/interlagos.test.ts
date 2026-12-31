import { describe, expect, it } from 'vitest';
import interlagos from '@/data/interlagos.json';
import { buildLapTimes, lapPosition } from './lapTimes';
import { buildSegments } from './trackView';

const OFFICIAL_LAP_METERS = 4309;
const times = buildLapTimes(interlagos.line, interlagos.lapLength);

describe('pista de Interlagos', () => {
  it('tem o comprimento da volta oficial', () => {
    const difference = Math.abs(interlagos.lapLength - OFFICIAL_LAP_METERS);
    expect(difference / OFFICIAL_LAP_METERS).toBeLessThan(0.01);
  });

  it.each([
    { name: 'computador', width: 1440, height: 810 },
    { name: 'celular', width: 390, height: 844 },
    { name: 'celular deitado', width: 844, height: 390 },
  ])('preenche a tela sem cortar no $name', ({ width, height }) => {
    const segments = buildSegments(interlagos, { width, height });
    segments.forEach(({ toX, toY }) => {
      expect(toX).toBeGreaterThan(0);
      expect(toX).toBeLessThan(width);
      expect(toY).toBeGreaterThan(0);
      expect(toY).toBeLessThan(height);
    });

    const xs = segments.map(({ toX }) => toX);
    const ys = segments.map(({ toY }) => toY);
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(width * 0.75);
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(height * 0.75);
  });

  it('é bem mais lenta na curva mais fechada do que na reta', () => {
    const paces = times.slice(1).map((time, i) => time - times[i]);
    expect(Math.max(...paces)).toBeGreaterThan(Math.min(...paces) * 2.5);
  });

  it('segue sempre em frente e emenda uma volta na outra', () => {
    let previous = -1;
    for (let laps = 0; laps < 2.5; laps += 0.01) {
      const position = lapPosition(times, laps);
      expect(position).toBeGreaterThan(previous);
      previous = position;
    }
    expect(lapPosition(times, 1)).toBeCloseTo(1);
  });
});
