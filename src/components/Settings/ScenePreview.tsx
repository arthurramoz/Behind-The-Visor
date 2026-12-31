import { useId } from 'react';
import { useTheme } from 'styled-components';
import type { Settings } from '@/types/settings';
import { Figure } from './sceneStyles';
import { useWanderingBlob } from './useWanderingBlob';
import { PHOTO, wanderConfig } from './wander';

const BACKDROP = { x: -160, y: -90, width: 480, height: 270 };
const circles = Array.from(
  { length: wanderConfig.points },
  (_, i) => `ponto-${i}`,
);

interface ScenePreviewProps extends Settings {
  startSeconds: number;
}

const ScenePreview = ({
  palette,
  size,
  trail,
  startSeconds,
}: ScenePreviewProps) => {
  const theme = useTheme();
  const maskId = useId();
  const blobRef = useWanderingBlob({ size, trail }, startSeconds);

  return (
    <Figure viewBox={`0 0 ${PHOTO.width} ${PHOTO.height}`} aria-hidden="true">
      <mask id={maskId} maskUnits="userSpaceOnUse" {...BACKDROP}>
        <g ref={blobRef} fill={theme.colors.white}>
          {circles.map(id => (
            <circle key={id} />
          ))}
        </g>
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
