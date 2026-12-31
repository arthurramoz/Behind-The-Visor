import Image from 'next/image';
import styled, { createGlobalStyle } from 'styled-components';

/** A página cabe em uma tela: nada rola, e a sobra embaixo continua a cor do uniforme. */
export const SingleScreen = createGlobalStyle`
  html {
    overscroll-behavior: none;
  }

  body {
    background: ${({ theme }) => theme.colors.navy};
  }
`;

export const Stage = styled.section<{ $background: string }>`
  /* Largura da foto: cobre a tela e, no celular, mostra os ombros sem cortar o capacete. */
  --photo-width: max(100vw, min(177.78svh, 230vw));
  --photo-height: calc(var(--photo-width) * 0.5625);
  --gutter: clamp(1rem, 2.6vw, 3rem);

  position: relative;
  height: 100svh;
  overflow: clip;
  background: ${({ $background }) => $background};
  transition: background-color 0.4s ease-out;
  /* O dedo move a mancha em qualquer direção; a pinça ainda amplia a tela. */
  touch-action: pinch-zoom;
  user-select: none;
`;

/* O nome fica atrás da foto: uma palavra de cada lado e a do meio escondida pela cabeça. */
export const Title = styled.h1`
  position: absolute;
  top: calc(
    max(0px, 100svh - var(--photo-height)) + var(--photo-height) * 0.32
  );
  right: var(--gutter);
  left: var(--gutter);
  display: flex;
  justify-content: space-between;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.navy};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: calc(
    (100vw - var(--photo-width) * 0.19 - var(--gutter) * 2) / 4.9
  );
  font-weight: 900;
  line-height: 0.8;
  white-space: nowrap;

  span:nth-child(2) {
    position: absolute;
    left: 50%;
    font-size: 0.5em;
    transform: translateX(-50%);
  }

  /* Tela em pé: não há espaço ao lado da cabeça, então o nome sobe para cima dela. */
  @media (max-aspect-ratio: 61/100) {
    top: auto;
    bottom: calc(var(--photo-height) * 0.93);
    display: block;
    transform: none;
    font-size: min(
      22.5vw,
      (100svh - var(--photo-height) * 0.93 - 4.5rem) / 1.75
    );

    span,
    span:nth-child(2) {
      position: static;
      display: inline-block;
      font-size: inherit;
      transform: none;
    }

    span:first-child {
      margin-right: 0.2em;
    }

    span:last-child {
      display: table;
    }
  }
`;

export const Photo = styled(Image)`
  position: absolute;
  top: max(0px, calc(100svh - var(--photo-height)));
  left: 50%;
  display: block;
  width: var(--photo-width);
  height: var(--photo-height);
  max-width: none;
  transform: translateX(-50%);
`;

export const RevealCanvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;
