import { raceConfig } from './config';
import { lapPosition } from './lapTimes';

export interface RaceMoment {
  head: number;
  tail: number;
}

const { lapSeconds, tailLaps } = raceConfig;

export const loopSeconds = lapSeconds * (1 + tailLaps);

const onTrack = (laps: number) => Math.min(1, Math.max(0, laps));

export const raceMoment = (times: number[], seconds: number): RaceMoment => {
  const laps = (seconds % loopSeconds) / lapSeconds;
  return {
    head: lapPosition(times, onTrack(laps)),
    tail: lapPosition(times, onTrack(laps - tailLaps)),
  };
};
