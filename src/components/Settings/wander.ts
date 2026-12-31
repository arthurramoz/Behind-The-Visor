import { revealConfig } from '@/components/RevealHero/config';
import { strokeWidth } from '@/components/RevealHero/stroke';
import type { Settings } from '@/types/settings';

export const PHOTO = { width: 160, height: 90 };

export const wanderConfig = {
  lapSeconds: 4.4,
  center: { x: 80, y: 37 },
  reach: { x: 31, y: 13 },
  trailSeconds: { short: 0.2, medium: 0.7 },
  points: 48,
};

export interface WanderShape {
  radius: number;
  trailSeconds: number;
}

export const wanderShape = ({
  size,
  trail,
}: Pick<Settings, 'size' | 'trail'>): WanderShape => ({
  radius: revealConfig.radius[size],
  trailSeconds: wanderConfig.trailSeconds[trail],
});

export const wanderPoint = (seconds: number) => {
  const { lapSeconds, center, reach } = wanderConfig;
  const turn = (seconds / lapSeconds) * Math.PI * 2;
  return {
    x: center.x + reach.x * Math.sin(turn),
    y: center.y + reach.y * Math.sin(turn * 2),
  };
};

export const wanderStroke = (
  seconds: number,
  { radius, trailSeconds }: WanderShape,
) => {
  const last = wanderConfig.points - 1;
  const path = Array.from({ length: wanderConfig.points }, (_, i) =>
    wanderPoint(seconds - (i / last) * trailSeconds),
  );
  let walked = 0;
  const distances = path.map(({ x, y }, i) => {
    const before = path[Math.max(0, i - 1)];
    walked += Math.hypot(x - before.x, y - before.y) / PHOTO.height;
    return walked;
  });
  return path.map((point, i) => ({
    ...point,
    r: radius * PHOTO.height * strokeWidth(distances[i], walked, radius),
  }));
};
