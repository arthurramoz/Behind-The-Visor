'use client';

import { Photo, RevealCanvas, Stage } from './styles';
import { useRevealEffect } from './useRevealEffect';

interface RevealHeroProps {
  /** Foto que aparece primeiro. */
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
        width={1344}
        height={756}
        draggable={false}
        priority
        unoptimized
      />
      <RevealCanvas ref={canvasRef} aria-hidden="true" />
    </Stage>
  );
};

export default RevealHero;
