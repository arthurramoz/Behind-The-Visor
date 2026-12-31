import { useId } from 'react';
import { useTheme } from 'styled-components';
import { revealConfig } from '@/components/RevealHero/config';
import type { Settings } from '@/types/settings';
import { PreviewFrame } from './styles';

const PHOTO = { width: 160, height: 90 };
const HEAD = { x: 88, y: 36 };
/** Pontos bastantes para a borda do rastro desenhado ficar lisa. */
const TRAIL_POINTS = 32;
/** Comprimento do rastro desenhado, em relação à altura da foto. */
const trailLength = { short: 0.1, medium: 0.26, long: 0.48 };

/** Miniatura do efeito com as escolhas atuais. */
const EffectPreview = ({ palette, size, trail }: Settings) => {
  const theme = useTheme();
  const maskId = useId();
  const { sky, signal } = theme.palettes[palette];

  const points = Array.from({ length: TRAIL_POINTS }, (_, i) => {
    const along = i / (TRAIL_POINTS - 1);
    const distance = along * trailLength[trail] * PHOTO.height;
    return {
      id: `ponto-${i}`,
      cx: HEAD.x - distance * 0.86,
      cy: HEAD.y - distance * 0.5,
      r:
        revealConfig.radius[size] *
        PHOTO.height *
        (1 - (1 - revealConfig.tailScale) * along),
    };
  });

  return (
    <PreviewFrame data-rise aria-hidden="true">
      <svg viewBox="44 0 72 89" preserveAspectRatio="xMidYMin slice">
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
