import styled, { css } from 'styled-components';
import { Face, Fill, FluidRoot } from '@/components/FluidButton/styles';

export const PageClip = styled.div`
  overflow: clip;
`;

export const CornerButton = styled.button<{ $ring: string }>`
  position: absolute;
  z-index: 2;
  top: clamp(0.75rem, 2.2vw, 1.75rem);
  right: clamp(1rem, 2.6vw, 3rem);
  border: 0;
  outline: none;
  background: none;

  svg {
    width: 1.75rem;
    height: 1.75rem;
    transition: transform 0.7s cubic-bezier(0.3, 2.2, 0.4, 1);
  }

  @media (hover: hover) {
    &:hover svg {
      transform: rotate(180deg) scale(1.25);
    }
  }

  &:focus-visible ${FluidRoot} {
    --ring: ${({ $ring }) => $ring};
  }
`;

const layer = css`
  position: fixed;
  inset: 0;
  overflow: clip;
  visibility: hidden;
`;

export const Curtain = styled.div<{ $color: string }>`
  ${layer}
  z-index: 10;
  background: ${({ $color }) => $color};
`;

export const Panel = styled.div`
  ${layer}
  z-index: 11;
  background: ${({ theme }) => theme.colors.navy};
  color: ${({ theme }) => theme.colors.white};
`;

export const ScrollArea = styled.div`
  position: absolute;
  inset: 5rem 0 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  scroll-behavior: auto;
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: center;
  gap: clamp(1.5rem, 6vw, 7rem);
  max-width: 82rem;
  min-height: 100%;
  margin: 0 auto;
  padding: 1rem clamp(1rem, 2.6vw, 3rem) 2.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.phone}) {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 1.5rem;
  }
`;

export const PreviewFrame = styled.div`
  aspect-ratio: 4 / 5;
  max-height: calc(100svh - 8.5rem);
  overflow: clip;
  border-radius: 50% 50% 24% 24% / 40% 40% 16% 16%;

  @media (max-height: 640px) {
    position: sticky;
    top: 1rem;
    align-self: start;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  circle {
    transition: r 0.35s ease-out, cx 0.35s ease-out, cy 0.35s ease-out;
  }

  rect {
    transition: fill 0.35s ease-out;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.phone}) {
    aspect-ratio: auto;
    height: 28svh;
  }

  @media (prefers-reduced-motion: reduce) {
    circle,
    rect {
      transition: none;
    }
  }
`;

export const Form = styled.div`
  display: grid;
  gap: clamp(1rem, 2.8svh, 1.9rem);
`;

export const Heading = styled.h2`
  font-family: ${({ theme }) => theme.fonts.modern};
  font-size: clamp(2.5rem, 6.7vw, 6.5rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.15;
  white-space: nowrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.phone}) {
    font-size: 13.4vw;
  }
`;

export const Letter = styled.span`
  display: inline-block;
  cursor: default;

  span {
    display: inline-block;
  }
`;

export const Group = styled.fieldset`
  min-width: 0;
  border: 0;
`;

export const Legend = styled.legend<{ $color: string }>`
  margin-bottom: 0.6rem;
  font-family: ${({ theme }) => theme.fonts.modern};
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.2;
  color: ${({ $color }) => $color};
  transition: color 0.35s ease-out;
`;

export const Choices = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 0.9rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-wrap: nowrap;
    gap: 0.5rem;
  }
`;

export const Choice = styled.label`
  position: relative;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.modern};
  font-size: clamp(1.25rem, 1.65vw, 1.5rem);
  font-weight: 600;
  line-height: 1;

  input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  ${FluidRoot} {
    --button-height: clamp(3.25rem, 7.4svh, 4.5rem);
  }

  ${Face}, ${Fill} {
    padding: 0 clamp(1.25rem, 2.2vw, 2.25rem);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex: 1 1 auto;
    font-size: 1.1875rem;

    ${FluidRoot} {
      --button-height: 4.5rem;
      --radius: 1.75rem;
    }

    ${Face}, ${Fill} {
      flex-direction: column;
      gap: 0.1rem;
      padding: 0 0.75rem;
    }
  }

  input:focus-visible + ${FluidRoot} {
    --ring: ${({ theme }) => theme.colors.white};
  }
`;

export const Glyph = styled.svg<{ $width: number }>`
  flex: none;
  width: ${({ $width }) => $width}rem;
  height: 1.5rem;
  fill: var(--glyph);
`;

export const Note = styled.p`
  font-family: ${({ theme }) => theme.fonts.modern};
  font-size: 1.0625rem;
  font-weight: 500;
`;
