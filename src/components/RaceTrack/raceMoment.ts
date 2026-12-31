import { raceConfig } from './config';
import { lapPosition } from './lapTimes';

export interface RaceMoment {
  head: number;
  tail: number;
}

const { lapSeconds, tailLaps } = raceConfig;

export const raceMoment = (times: number[], seconds: number): RaceMoment => {
  const laps = seconds / lapSeconds;
  const lap = Math.floor(laps);
  return {
    head: lapPosition(times, laps) - lap,
    tail: lapPosition(times, Math.max(0, laps - tailLaps)) - lap,
  };
};

export const trailFreshness = (at: number, { head, tail }: RaceMoment) => {
  const passed = at > head ? at - 1 : at;
  return head > tail && passed >= tail ? (passed - tail) / (head - tail) : 0;
};
