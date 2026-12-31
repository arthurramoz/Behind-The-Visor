import { describe, expect, it } from 'vitest';
import interlagos from '@/data/interlagos.json';
import { raceConfig } from './config';
import { buildLapTimes } from './lapTimes';
import { loopSeconds, raceMoment } from './raceMoment';

const { lapSeconds } = raceConfig;
const times = buildLapTimes(interlagos.line, interlagos.lapLength);
const visible = (seconds: number) => {
  const { head, tail } = raceMoment(times, seconds);
  return head - tail;
};

describe('volta na pista', () => {
  it('completa a volta no tempo combinado', () => {
    expect(raceMoment(times, 0).head).toBe(0);
    expect(raceMoment(times, lapSeconds * 0.98).head).toBeLessThan(1);
    expect(raceMoment(times, lapSeconds).head).toBeCloseTo(1);
  });

  it('apaga o rastro até o fim depois da chegada', () => {
    const early = visible(lapSeconds);
    const late = visible(loopSeconds - 0.1);
    expect(late).toBeGreaterThan(0);
    expect(late).toBeLessThan(early);
    expect(visible(loopSeconds - 0.001)).toBeCloseTo(0);
  });

  it('recomeça sem pausa assim que o rastro some', () => {
    let empty = 0;
    for (let ms = 5; ms < loopSeconds * 1000; ms += 10) {
      if (visible(ms / 1000) < 0.0001) empty += 0.01;
    }
    expect(empty).toBeLessThan(0.05);
    expect(visible(loopSeconds + 0.3)).toBeCloseTo(visible(0.3));
  });
});
