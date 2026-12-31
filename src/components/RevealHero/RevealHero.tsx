'use client';

import { useTheme } from 'styled-components';
import { useSettings } from '@/hooks/useSettings';
import { photoLoader, photoSizes } from './photoSources';
import {
  Photo,
  PhotoFrame,
  RevealCanvas,
  SingleScreen,
  Stage,
  Title,
} from './styles';
import { useRevealEffect } from './useRevealEffect';

interface RevealHeroProps {
  title: [string, string, string];
  baseSrc: string;
  revealSrc: string;
  alt: string;
}

const RevealHero = ({ title, baseSrc, revealSrc, alt }: RevealHeroProps) => {
  const { palettes } = useTheme();
  const { settings } = useSettings();
  const { stageRef, frameRef, photoRef, wordsRef, canvasRef } = useRevealEffect(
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
        <PhotoFrame ref={frameRef}>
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
        </PhotoFrame>
        <RevealCanvas ref={canvasRef} aria-hidden="true" />
      </Stage>
    </>
  );
};

export default RevealHero;
