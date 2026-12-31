'use client';

import { useTheme } from 'styled-components';
import { useSettings } from '@/hooks/useSettings';
import { photoLoader, photoSizes } from './photoSources';
import { Photo, RevealCanvas, SingleScreen, Stage, Title } from './styles';
import { useRevealEffect } from './useRevealEffect';

interface RevealHeroProps {
  /** Nome atrás do piloto: esquerda, meio (escondido pela cabeça) e direita. */
  title: [string, string, string];
  /** Foto que aparece primeiro, sem a largura e a extensão: /images/rosto. */
  baseSrc: string;
  /** Foto revelada pela mancha. Precisa ter o mesmo enquadramento da primeira. */
  revealSrc: string;
  alt: string;
}

const RevealHero = ({ title, baseSrc, revealSrc, alt }: RevealHeroProps) => {
  const { palettes } = useTheme();
  const { settings } = useSettings();
  const { stageRef, photoRef, wordsRef, canvasRef } = useRevealEffect(
    revealSrc,
    settings,
  );

  return (
    <>
      <SingleScreen />
      <Stage ref={stageRef} $background={palettes[settings.palette].sky}>
        <Title ref={wordsRef} aria-label={title.join(' ')}>
          {title.map(word => (
            <span key={word}>{word}</span>
          ))}
        </Title>
        <Photo
          ref={photoRef}
          src={baseSrc}
          alt={alt}
          width={3840}
          height={2160}
          loader={photoLoader}
          sizes={photoSizes}
          draggable={false}
          priority
        />
        <RevealCanvas ref={canvasRef} aria-hidden="true" />
      </Stage>
    </>
  );
};

export default RevealHero;
