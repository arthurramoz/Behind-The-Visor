import { raceConfig } from './config';

type Point = number[];

const turnRadius = (before: Point, here: Point, after: Point) => {
  const a = Math.hypot(here[0] - before[0], here[1] - before[1]);
  const b = Math.hypot(after[0] - here[0], after[1] - here[1]);
  const c = Math.hypot(after[0] - before[0], after[1] - before[1]);
  const area = Math.abs(
    (here[0] - before[0]) * (after[1] - before[1]) -
      (here[1] - before[1]) * (after[0] - before[0]),
  );
  return area < 0.001 ? Infinity : (a * b * c) / (2 * area);
};

const limitPaces = (paces: number[], metersPerPoint: number) => {
  const { brakingDistance, accelerationDistance } = raceConfig;
  const { length } = paces;
  const gain = metersPerPoint / accelerationDistance;
  const loss = metersPerPoint / brakingDistance;

  for (let i = 1; i < length * 2; i += 1) {
    const here = i % length;
    paces[here] = Math.min(paces[here], paces[(i - 1) % length] + gain);
  }
  for (let i = length * 2 - 1; i > 0; i -= 1) {
    const before = (i - 1) % length;
    paces[before] = Math.min(paces[before], paces[i % length] + loss);
  }
};

export const buildLapTimes = (line: Point[], lapLength: number) => {
  const { slowestPace, fullSpeedRadius } = raceConfig;
  const { length } = line;
  const around = (i: number) => (i + length) % length;

  const paces = line.map((here, i) => {
    const radius = turnRadius(line[around(i - 2)], here, line[around(i + 2)]);
    return Math.max(
      slowestPace,
      Math.min(1, Math.sqrt(radius / fullSpeedRadius)),
    );
  });
  limitPaces(paces, lapLength / length);

  const times = [0];
  paces.forEach((pace, i) => times.push(times[i] + 1 / pace));
  return times.map(time => time / times[length]);
};

export const lapPosition = (times: number[], laps: number) => {
  const lap = Math.floor(laps);
  const time = laps - lap;
  let low = 0;
  let high = times.length - 1;
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2);
    if (times[middle] <= time) low = middle;
    else high = middle;
  }
  const between = (time - times[low]) / (times[high] - times[low]);
  return lap + (low + between) / (times.length - 1);
};
