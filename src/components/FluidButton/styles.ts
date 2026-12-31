import styled from 'styled-components';

export interface FluidColors {
  base: string;
  ink: string;
  edge: string;
  glyph: string;
  fill: string;
  fillInk: string;
}

export const FluidRoot = styled.span`
  --ring: transparent;
  --radius: 6rem;
  position: relative;
  display: block;
  touch-action: manipulation;
  user-select: none;
`;

export const Body = styled.span`
  position: relative;
  display: block;
  padding: 2px;
  will-change: transform;
`;

const Layer = styled.span`
  position: absolute;
  inset: 0;
  overflow: clip;
  border-radius: var(--radius);
`;

export const Ring = styled(Layer)`
  inset: -0.35rem;
  border-radius: calc(var(--radius) + 0.35rem);
  background: var(--ring);
`;

export const Edge = styled(Layer)<{ $color: string }>`
  background: ${({ $color }) => $color};
`;

export const Face = styled.span<{ $colors: FluidColors }>`
  --glyph: ${({ $colors }) => $colors.glyph};
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-width: var(--button-height, 3.5rem);
  min-height: var(--button-height, 3.5rem);
  border-radius: calc(var(--radius) - 2px);
  background: ${({ $colors }) => $colors.base};
  color: ${({ $colors }) => $colors.ink};
  transition: background-color 0.35s ease-out;
`;

export const FillClip = styled(Layer)``;

export const Fill = styled.span<{ $colors: FluidColors }>`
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
