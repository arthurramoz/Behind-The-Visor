import { describe, expect, it } from 'vitest';
import { lapColor } from './drawTrackMap';

describe('mapa da pista', () => {
  it('trata a largada e a chegada como o mesmo lugar', () => {
    expect(lapColor(1)).toBe(lapColor(0));
  });

  it('separa a largada do meio da volta', () => {
    expect(lapColor(0.5)).not.toBe(lapColor(0));
    expect(lapColor(0.25)).not.toBe(lapColor(0.75));
  });
});
