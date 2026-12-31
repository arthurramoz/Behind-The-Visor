'use client';

import { photoLoader, photoSizes } from './photoSources';
import { Photo, RevealCanvas, Stage } from './styles';
import { useRevealEffect } from './useRevealEffect';

interface RevealHeroProps {
  /** Foto que aparece primeiro, sem a largura e a extensão: /images/rosto. */
  baseSrc: string;
  /** Foto revelada pela mancha. Precisa ter o mesmo enquadramento da primeira. */
  revealSrc: string;
  alt: string;
}

const RevealHero = ({ baseSrc, revealSrc, alt }: RevealHeroProps) => {
  const { stageRef, canvasRef } = useRevealEffect(revealSrc);

  return (
    <Stage ref={stageRef}>
      <Photo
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
  );
};

export default RevealHero;
