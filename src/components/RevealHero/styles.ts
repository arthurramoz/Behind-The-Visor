import Image from 'next/image';
import styled, { createGlobalStyle } from 'styled-components';
import { parallaxConfig } from './parallax';

export const SingleScreen = createGlobalStyle`
  html {
    overscroll-behavior: none;
  }

  body {
    background: ${({ theme }) => theme.colors.navy};
  }
`;

export const Stage = styled.section<{ $background: string }>`
  --photo-width: max(100vw, min(177.78svh, 230vw));
  --photo-height: calc(var(--photo-width) * 0.5625);
  --gutter: clamp(1rem, 2.6vw, 3rem);

  position: relative;
  height: 100svh;
  overflow: clip;
  background: ${({ $background }) => $background};
  transition: background-color 0.4s ease-out;
  touch-action: pinch-zoom;
  user-select: none;
`;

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

  @media (max-aspect-ratio: 61/100) {
    top: auto;
    bottom: calc(var(--photo-height) * 0.955);
    display: block;
    transform: none;
    font-size: min(
      22.5vw,
      (100svh - var(--photo-height) * 0.955 - 4.5rem) / 1.75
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

export const PhotoFrame = styled.div`
  position: absolute;
  top: max(0px, calc(100svh - var(--photo-height)));
  left: 50%;
  width: var(--photo-width);
  height: var(--photo-height);
  transform: translateX(-50%);
`;

export const Photo = styled(Image)`
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  transform: scale(${parallaxConfig.zoom});
  transform-origin: 50% ${parallaxConfig.pivotY * 100}%;
  will-change: transform;
`;

export const RevealCanvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;
