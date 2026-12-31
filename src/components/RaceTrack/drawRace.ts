import { raceConfig } from './config';
import { lapPosition } from './lapTimes';
import type { Segment } from './trackView';

interface RaceFrame {
  segments: Segment[];
  times: number[];
  color: string;
  laps: number;
  lineWidth: number;
}

const FADE_STEPS = 40;

export const drawRace = (
  context: CanvasRenderingContext2D,
  { segments, times, color, laps, lineWidth }: RaceFrame,
) => {
  const head = lapPosition(times, laps);
  const tail = lapPosition(times, Math.max(0, laps - raceConfig.tailLaps));
  const lap = Math.floor(head);
  const fades = Array.from({ length: FADE_STEPS }, () => new Path2D());

  segments.forEach(({ at, fromX, fromY, toX, toY }) => {
    const passed = lap + at > head ? lap - 1 + at : lap + at;
    if (passed < tail) return;
    const freshness = (passed - tail) / (head - tail);
    const fade =
      fades[Math.min(FADE_STEPS - 1, Math.floor(freshness * FADE_STEPS))];
    fade.moveTo(fromX, fromY);
    fade.lineTo(toX, toY);
  });

  context.strokeStyle = color;
  context.lineWidth = lineWidth;
  context.lineCap = 'round';
  fades.forEach((fade, i) => {
    context.globalAlpha = Math.min(1, ((i + 1) / FADE_STEPS) * 1.9);
    context.stroke(fade);
  });
  context.globalAlpha = 1;
};
