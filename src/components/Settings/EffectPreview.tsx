import { PointerEvent, useId, useState } from 'react';
import { useTheme } from 'styled-components';
import { revealConfig } from '@/components/RevealHero/config';
import type { Settings } from '@/types/settings';
import { PreviewFrame } from './styles';

const PHOTO = { width: 160, height: 90 };
const VIEW = { x: 44, y: 0, width: 72, height: 89 };
const HEAD = { x: 88, y: 36 };
const TRAIL_POINTS = 32;
const trailLength = { short: 0.1, medium: 0.26, long: 0.48 };

const toPhoto = ({ clientX, clientY, currentTarget }: PointerEvent) => {
  const box = currentTarget.getBoundingClientRect();
  const scale = Math.max(box.width / VIEW.width, box.height / VIEW.height);
  return {
    x: VIEW.x + VIEW.width / 2 + (clientX - box.left - box.width / 2) / scale,
    y: VIEW.y + (clientY - box.top) / scale,
  };
};

const EffectPreview = ({ palette, size, trail }: Settings) => {
  const theme = useTheme();
  const maskId = useId();
  const [head, setHead] = useState(HEAD);
  const { sky, signal } = theme.palettes[palette];

  const points = Array.from({ length: TRAIL_POINTS }, (_, i) => {
    const along = i / (TRAIL_POINTS - 1);
    const distance = along * trailLength[trail] * PHOTO.height;
    return {
      id: `ponto-${i}`,
      cx: head.x - distance * 0.86,
      cy: head.y - distance * 0.5,
      r:
        revealConfig.radius[size] *
        PHOTO.height *
        (1 - (1 - revealConfig.tailScale) * along),
      style: { transitionDelay: `${i * 7}ms` },
    };
  });

  return (
    <PreviewFrame
      data-swing
      aria-hidden="true"
      onPointerMove={event => setHead(toPhoto(event))}
      onPointerLeave={() => setHead(HEAD)}
    >
      <svg
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
        preserveAspectRatio="xMidYMin slice"
      >
        <mask id={maskId}>
          {points.map(({ id, ...circle }) => (
            <circle key={id} fill={theme.colors.white} {...circle} />
          ))}
        </mask>
        <rect {...PHOTO} fill={sky} />
        <image href="/images/rosto-960.webp" {...PHOTO} />
        <g mask={`url(#${maskId})`}>
          <rect {...PHOTO} fill={signal} />
          <image href="/images/capacete-960.webp" {...PHOTO} />
        </g>
      </svg>
    </PreviewFrame>
  );
};

export default EffectPreview;
