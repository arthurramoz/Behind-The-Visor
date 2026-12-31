import { revealConfig } from '@/components/RevealHero/config';
import { strokeWidth } from '@/components/RevealHero/stroke';
import type { Settings } from '@/types/settings';

export const PHOTO = { width: 160, height: 90 };

export const wanderConfig = {
  lapSeconds: 5.5,
  center: { x: 80, y: 37 },
  reach: { x: 31, y: 13 },
  trailReach: { short: 1.2, medium: 3.2 },
  points: 48,
};

export interface WanderShape {
  radius: number;
  trailLength: number;
}

const PATH_STEPS = 360;

const buildPath = () => {
  const { center, reach } = wanderConfig;
  let walked = 0;
  let before = { ...center };
  return Array.from({ length: PATH_STEPS + 1 }, (_, i) => {
    const turn = (i / PATH_STEPS) * Math.PI * 2;
    const x = center.x + reach.x * Math.sin(turn);
    const y = center.y + reach.y * Math.sin(turn * 2);
    walked += Math.hypot(x - before.x, y - before.y);
    before = { x, y };
    return { x, y, walked };
  });
};

const path = buildPath();
const lapLength = path[PATH_STEPS].walked;

export const wanderShape = ({
  size,
  trail,
}: Pick<Settings, 'size' | 'trail'>): WanderShape => {
  const radius = revealConfig.radius[size] * PHOTO.height;
  return { radius, trailLength: radius * wanderConfig.trailReach[trail] };
};

const wanderPoint = (distance: number) => {
  const place = ((distance % lapLength) + lapLength) % lapLength;
  const next = path.findIndex(({ walked }) => walked > place);
  const to = path[next];
  const from = path[next - 1];
  const part = (place - from.walked) / (to.walked - from.walked);
  return {
    x: from.x + (to.x - from.x) * part,
    y: from.y + (to.y - from.y) * part,
  };
};

export const wanderStroke = (
  seconds: number,
  { radius, trailLength }: WanderShape,
) => {
  const head = (seconds / wanderConfig.lapSeconds) * lapLength;
  const last = wanderConfig.points - 1;
  return Array.from({ length: wanderConfig.points }, (_, i) => {
    const behind = (i / last) * trailLength;
    return {
      ...wanderPoint(head - behind),
      r: radius * strokeWidth(behind, trailLength, radius),
    };
  });
};
