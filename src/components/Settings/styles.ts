import styled, { css } from 'styled-components';
import { FluidRoot } from '@/components/FluidButton/styles';

export const PageClip = styled.div`
  position: relative;
  overflow: clip;
`;

export const CornerButton = styled.button<{ $ring: string }>`
  position: absolute;
  z-index: 2;
  top: clamp(1rem, 2.2vw, 1.75rem);
  right: clamp(1rem, 2.6vw, 3rem);
  border: 0;
  outline: none;
  background: none;

  @media (max-height: ${({ theme }) => theme.breakpoints.short}) {
    top: 0.9rem;
    right: 0.9rem;

    ${FluidRoot} {
      --button-height: 2.75rem;
    }
  }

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
  inset: 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  scroll-behavior: auto;
`;

export const HiddenTitle = styled.h2`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;
