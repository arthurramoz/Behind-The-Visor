import type { RaceMoment } from './raceMoment';
import type { Segment } from './trackView';

interface RaceFrame extends RaceMoment {
  segments: Segment[];
  color: string;
  lineWidth: number;
}

const FADE_STEPS = 40;
export const TRAIL_STRENGTH = 1.9;

export const drawRace = (
  context: CanvasRenderingContext2D,
  { segments, head, tail, color, lineWidth }: RaceFrame,
) => {
  if (head <= tail) return;
  const fades = Array.from({ length: FADE_STEPS }, () => new Path2D());

  segments.forEach(({ at, fromX, fromY, toX, toY }) => {
    if (at < tail || at > head) return;
    const freshness = (at - tail) / (head - tail);
    const fade =
      fades[Math.min(FADE_STEPS - 1, Math.floor(freshness * FADE_STEPS))];
    fade.moveTo(fromX, fromY);
    fade.lineTo(toX, toY);
  });

  context.strokeStyle = color;
  context.lineWidth = lineWidth;
  context.lineCap = 'round';
  fades.forEach((fade, i) => {
    context.globalAlpha = Math.min(1, ((i + 1) / FADE_STEPS) * TRAIL_STRENGTH);
    context.stroke(fade);
  });
  context.globalAlpha = 1;
};
