import { describe, expect, it } from 'vitest';
import interlagos from '@/data/interlagos.json';
import { raceConfig } from './config';
import { buildLapTimes } from './lapTimes';
import { raceMoment, trailFreshness } from './raceMoment';

const { lapSeconds } = raceConfig;
const times = buildLapTimes(interlagos.line, interlagos.lapLength);
const moment = (laps: number) => raceMoment(times, laps * lapSeconds);

describe('volta na pista', () => {
  it('começa a primeira volta sem rastro atrás', () => {
    const { head, tail } = moment(0.2);
    expect(tail).toBe(0);
    expect(trailFreshness(0.99, { head, tail })).toBe(0);
  });

  it('emenda uma volta na outra sem parar', () => {
    let previous = moment(1.5).head;
    for (let laps = 1.51; laps < 4; laps += 0.01) {
      const { head } = moment(laps);
      const advance = head < previous ? head + 1 - previous : head - previous;
      expect(advance).toBeGreaterThan(0);
      expect(advance).toBeLessThan(0.05);
      previous = head;
    }
  });

  it('mantém o rastro da volta anterior ao cruzar a chegada', () => {
    const { head, tail } = moment(2.02);
    const beforeFinish = trailFreshness(0.99, { head, tail });
    expect(beforeFinish).toBeGreaterThan(0.8);
    expect(trailFreshness(head, { head, tail })).toBeCloseTo(1);
    expect(trailFreshness(0.6, { head, tail })).toBeLessThan(beforeFinish);
  });

  it('apaga a pista logo à frente do carro', () => {
    const { head, tail } = moment(2.5);
    expect(trailFreshness(head + 0.01, { head, tail })).toBe(0);
  });
});
