import styled, { css, keyframes } from 'styled-components';
import type { Settings } from '@/types/settings';

const spring = 'cubic-bezier(0.3, 1.35, 0.4, 1)';
const bounce = '0.6s cubic-bezier(0.3, 2.4, 0.4, 1)';
const blobSize = { small: 1.35, medium: 2.2, large: 3.2 };

const short = css`(max-height: ${({ theme }) => theme.breakpoints.short})`;

const tall = css`(max-aspect-ratio: ${({ theme }) => theme.breakpoints.tall})`;

const morph = keyframes`
  50% {
    border-radius: 42% 58% 55% 45% / 57% 42% 58% 43%;
    rotate: 180deg;
  }
  100% { rotate: 360deg; }
`;

export const DockRail = styled.div<{ $position: number }>`
  --step: calc(${({ $position }) => $position} * (var(--narrow) + var(--gap)));
  position: absolute;
  top: var(--inset);
  bottom: var(--inset);
  left: var(--inset);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: calc(100% - 2 * var(--inset) - var(--taken));
  padding: clamp(0.6rem, 1.6vw, 1.5rem);
  pointer-events: none;
  transform: translateX(var(--step));
  transition: transform 0.85s ${spring};

  @media ${tall} {
    bottom: auto;
    width: calc(100% - 2 * var(--inset));
    height: calc(100% - 2 * var(--inset) - var(--taken));
    transform: translateY(var(--step));
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const DockBar = styled.div<{ $color: string }>`
  --chosen: ${({ $color }) => $color};
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem clamp(1rem, 3vw, 3rem);
  padding: 0.6rem clamp(1rem, 2.4vw, 2.25rem);
  border-radius: 2.75rem;
  background: ${({ theme }) => theme.colors.navy};
  pointer-events: auto;

  @media ${tall} {
    border-radius: 1.75rem;
  }

  @media ${short} {
    flex-wrap: nowrap;
    gap: 0.75rem;
    padding: 0 1rem;
  }
`;

export const Group = styled.fieldset`
  display: flex;
  align-items: center;
  gap: clamp(0.5rem, 1.2vw, 1.25rem);
  min-width: 0;
  border: 0;
`;

export const Legend = styled.legend`
  float: left;
  font-family: ${({ theme }) => theme.fonts.modern};
  font-size: 1.1875rem;
  font-weight: 600;
  line-height: 1;
  color: ${({ theme }) => theme.colors.white};

  @media ${tall} {
    width: 4.75rem;
  }
`;

export const Shapes = styled.div`
  display: flex;
  align-items: center;
`;

export const Blob = styled.span<{ $size: Settings['size'] }>`
  display: block;
  width: ${({ $size }) => blobSize[$size]}rem;
  aspect-ratio: 1;
  border-radius: 58% 42% 47% 53% / 45% 57% 43% 55%;
  background: currentColor;
  animation: ${morph} 9s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Comet = styled.svg<{ $width: number }>`
  display: block;
  width: ${({ $width }) => $width}rem;
  height: 1.75rem;
  fill: currentColor;
`;

export const Shape = styled.label`
  position: relative;
  display: grid;
  place-items: center;
  min-width: 3rem;
  height: 3.75rem;
  padding: 0 0.45rem;

  @media ${short} {
    min-width: 2.75rem;
    height: 3.25rem;
    padding: 0 0.2rem;
  }

  border-radius: 1.5rem;
  color: ${({ theme }) => theme.colors.navyLight};
  cursor: pointer;
  transition: color 0.3s ease-out;
  -webkit-tap-highlight-color: transparent;

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  @media ${short} {
    ${Blob}, ${Comet} {
      zoom: 0.8;
    }
  }

  ${Blob}, ${Comet} {
    transition: scale ${bounce}, translate ${bounce};
  }

  &:has(input:checked) {
    color: var(--chosen);
  }

  &:has(input:focus-visible) {
    box-shadow: inset 0 0 0 0.2rem ${({ theme }) => theme.colors.white};
  }

  @media (hover: hover) {
    &:hover {
      color: ${({ theme }) => theme.colors.white};
    }

    &:hover ${Blob} {
      scale: 1.3;
    }

    &:hover ${Comet} {
      translate: 0.5rem 0;
      scale: 1.12;
    }
  }

  &:active ${Blob}, &:active ${Comet} {
    scale: 0.7;
  }

  @media (prefers-reduced-motion: reduce) {
    ${Blob}, ${Comet} {
      transition: none;
    }
  }
`;
