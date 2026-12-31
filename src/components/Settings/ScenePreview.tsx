import { useId } from 'react';
import { useTheme } from 'styled-components';
import { revealConfig } from '@/components/RevealHero/config';
import { strokeWidth } from '@/components/RevealHero/stroke';
import type { Settings } from '@/types/settings';
import { Figure } from './sceneStyles';

const PHOTO = { width: 160, height: 90 };
const BACKDROP = { x: -160, y: -90, width: 480, height: 270 };
const TRAIL_POINTS = 48;
const trailLength = { short: 0.1, medium: 0.32, long: 0.6 };

export interface Point {
  x: number;
  y: number;
}

interface ScenePreviewProps extends Settings {
  head: Point;
}

const ScenePreview = ({ palette, size, trail, head }: ScenePreviewProps) => {
  const theme = useTheme();
  const maskId = useId();

  const radius = revealConfig.radius[size];
  const length = trailLength[trail];
  const points = Array.from({ length: TRAIL_POINTS }, (_, i) => {
    const left = 1 - i / (TRAIL_POINTS - 1);
    const distance = (1 - left ** 1.5) * length;
    return {
      id: `ponto-${i}`,
      cx: head.x - distance * PHOTO.height * 0.86,
      cy: head.y - distance * PHOTO.height * 0.5,
      r: radius * PHOTO.height * strokeWidth(distance, length, radius),
      style: { transitionDelay: `${i * 5}ms` },
    };
  });

  return (
    <Figure
      data-figure
      viewBox={`0 0 ${PHOTO.width} ${PHOTO.height}`}
      aria-hidden="true"
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" {...BACKDROP}>
        {points.map(({ id, ...circle }) => (
          <circle key={id} fill={theme.colors.white} {...circle} />
        ))}
      </mask>
      <image href="/images/rosto-1440.webp" {...PHOTO} />
      <g mask={`url(#${maskId})`}>
        <rect {...BACKDROP} fill={theme.palettes[palette].signal} />
        <image href="/images/capacete-1440.webp" {...PHOTO} />
      </g>
    </Figure>
  );
};

export default ScenePreview;
