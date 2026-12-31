import { headGrowthConfig } from './config';

export const headGrowth = (
  place: { x: number; y: number },
  photoAspect: number,
) => {
  const { center, near, far, scale } = headGrowthConfig;
  const distance = Math.hypot(
    place.x - center.x * photoAspect,
    place.y - center.y,
  );
  const closeness = Math.min(1, Math.max(0, (far - distance) / (far - near)));
  return 1 + (scale - 1) * closeness * closeness * (3 - 2 * closeness);
};
