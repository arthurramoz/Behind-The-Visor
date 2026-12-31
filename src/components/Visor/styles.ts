import styled from 'styled-components';
import { visorShape } from './visorShape';

export interface VisorColors {
  base: string;
  ink: string;
  edge: string;
  glyph: string;
  fill: string;
  fillInk: string;
}

export const VisorRoot = styled.span`
  --ring: transparent;
  position: relative;
  display: block;
  touch-action: manipulation;
  user-select: none;
`;

export const Body = styled.span`
  position: relative;
  display: block;
  padding: 0.22rem;
  will-change: transform;
`;

const Layer = styled.span`
  position: absolute;
  inset: 0;
  clip-path: ${visorShape};
`;

export const Ring = styled(Layer)`
  inset: -0.4rem -0.55rem;
  background: var(--ring);
`;

export const Edge = styled(Layer)<{ $color: string }>`
  background: ${({ $color }) => $color};
`;

export const Face = styled.span<{ $colors: VisorColors }>`
  --glyph: ${({ $colors }) => $colors.glyph};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-width: 4.25rem;
  min-height: var(--visor-height, 3.5rem);
  clip-path: ${visorShape};
  background: ${({ $colors }) => $colors.base};
  color: ${({ $colors }) => $colors.ink};
  transition: background-color 0.35s ease-out;
`;

export const FillClip = styled(Layer)``;

export const Fill = styled.span<{ $colors: VisorColors }>`
  --glyph: ${({ $colors }) => $colors.fillInk};
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  clip-path: circle(0);
  background: ${({ $colors }) => $colors.fill};
  color: ${({ $colors }) => $colors.fillInk};
`;
